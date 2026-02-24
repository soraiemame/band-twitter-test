import { supabase } from '../supabaseClient'

// --- 型定義 (UI用) ---
export type User = {
    id: string
    name: string
    nickname: string
    avatarUrl: string
    instruments: string[]
    joinedYear: number
    bio: string
}

export type LiveEvent = {
    id: string
    title: string
    date: string
    venue: string
    description: string
    coverImage: string
    totalDays: number
    totalBands: number
}

export type Performance = {
    id: string
    liveEventId: string
    day: number
    order: number
    bandName: string
    youtubeUrl: string
    members: { userId: string; role: string; user?: User }[] // Join用にuser追加
    setlist: string[]
    thumbnailUrl: string
}

export type Comment = {
    id: string
    performanceId: string
    authorId: string
    content: string
    createdAt: string
    author?: User // Join用
}

// --- API関数 ---

/** 全てのライブイベントを取得します */
export async function getLiveEvents(): Promise<LiveEvent[]> {
    const { data: lives, error } = await supabase
        .from('lives')
        .select('id, name, date')
        .order('date', { ascending: false });

    if (error) {
        console.error('getLiveEvents error:', error);
        return [];
    }

    // N+1問題を避けるため、バンドの件数を一括取得するか、とりあえずは1と置く等検討
    // 今回はモックAPIの仕様に合わせて一件ずつバンド数を取得する
    // ※実運用では View か count() query を使うことをお勧めします

    const formattedLives = await Promise.all((lives || []).map(async (live) => {
        const { count } = await supabase
            .from('bands')
            .select('*', { count: 'exact', head: true })
            .eq('live_id', live.id);

        return {
            id: live.id,
            title: live.name,
            date: live.date,
            venue: "未設定", // DBに無いのでデフォルト値
            description: "サークルライブ（詳細未登録）",
            coverImage: "",
            totalDays: 1,
            totalBands: count || 0,
        };
    }));

    return formattedLives;
}

/** ユーザー情報を取得します */
export async function getUserById(id: string): Promise<User | null> {
    const { data, error } = await supabase
        .from('users')
        .select('id, name, ki')
        .eq('id', id)
        .single();

    if (error || !data) return null;

    return {
        id: data.id,
        name: data.name,
        nickname: data.name, // nicknameがないのでnameで代用
        avatarUrl: "",
        instruments: [], // DBに無いので空配列
        joinedYear: data.ki ? 2000 + data.ki : 2024, // kiを無理やり西暦に（例：20期 -> 2020）※適当
        bio: "",
    }
}

/** 単一のライブイベントを取得します */
export async function getLiveEventById(id: string): Promise<LiveEvent | null> {
    const { data: live, error } = await supabase
        .from('lives')
        .select('id, name, date')
        .eq('id', id)
        .single();

    if (error || !live) return null;

    const { count } = await supabase
        .from('bands')
        .select('*', { count: 'exact', head: true })
        .eq('live_id', live.id);

    return {
        id: live.id,
        title: live.name,
        date: live.date,
        venue: "未設定",
        description: "サークルライブ（詳細未登録）",
        coverImage: "",
        totalDays: 1,
        totalBands: count || 0,
    };
}

/** ライブイベントに関連するパフォーマンス(バンド)一覧を取得します */
export async function getPerformancesByLiveEvent(liveId: string): Promise<Performance[]> {
    // バンド情報と、そのメンバー情報（関連するユーザー名）を取得
    const { data: bands, error } = await supabase
        .from('bands')
        .select(`
      id, 
      live_id, 
      program_number, 
      band_name, 
      media_url, 
      songs,
      band_members (
        user_id,
        part,
        users (id, name, ki)
      )
    `)
        .eq('live_id', liveId)
        .order('program_number', { ascending: true });

    if (error) {
        console.error('getPerformancesByLiveEvent error:', error);
        return [];
    }

    return (bands || []).map((band) => ({
        id: band.id,
        liveEventId: band.live_id,
        day: 1, // 日付が分かれていない前提
        order: band.program_number || 0,
        bandName: band.band_name,
        youtubeUrl: band.media_url || "",
        members: (band.band_members || []).map((m: any) => ({
            userId: m.user_id,
            role: m.part,
            user: m.users ? {
                id: m.users.id,
                name: m.users.name,
                nickname: m.users.name,
                avatarUrl: "",
                instruments: [],
                joinedYear: m.users.ki ? 2000 + m.users.ki : 2024,
                bio: ""
            } : undefined
        })),
        setlist: band.songs ? band.songs.split(',').map((s: string) => s.trim()) : [],
        thumbnailUrl: ""
    }));
}

/** ユーザーが参加したパフォーマンス(バンド)一覧を取得します */
export async function getPerformancesByUser(userId: string): Promise<Performance[]> {
    const { data: memberRecords, error } = await supabase
        .from('band_members')
        .select(`
      band_id,
      bands (
        id, 
        live_id, 
        program_number, 
        band_name, 
        media_url, 
        songs,
        band_members (
          user_id,
          part,
          users (id, name, ki)
        )
      )
    `)
        .eq('user_id', userId);

    if (error) {
        console.error('getPerformancesByUser error:', error);
        return [];
    }

    return (memberRecords || [])
        .filter(record => record.bands !== null)
        .map((record) => {
            const band = record.bands as any;
            return {
                id: band.id,
                liveEventId: band.live_id,
                day: 1,
                order: band.program_number || 0,
                bandName: band.band_name,
                youtubeUrl: band.media_url || "",
                members: (band.band_members || []).map((m: any) => ({
                    userId: m.user_id,
                    role: m.part,
                    user: m.users ? {
                        id: m.users.id,
                        name: m.users.name,
                        nickname: m.users.name,
                        avatarUrl: "",
                        instruments: [],
                        joinedYear: m.users.ki ? 2000 + m.users.ki : 2024,
                        bio: ""
                    } : undefined
                })),
                setlist: band.songs ? band.songs.split(',').map((s: string) => s.trim()) : [],
                thumbnailUrl: ""
            }
        });
}

/** 単一のパフォーマンス（バンド）を取得します */
export async function getPerformanceById(id: string): Promise<Performance | null> {
    const { data: band, error } = await supabase
        .from('bands')
        .select(`
      id, 
      live_id, 
      program_number, 
      band_name, 
      media_url, 
      songs,
      band_members (
        user_id,
        part,
        users (id, name, ki)
      )
    `)
        .eq('id', id)
        .single();

    if (error || !band) return null;

    return {
        id: band.id,
        liveEventId: band.live_id,
        day: 1,
        order: band.program_number || 0,
        bandName: band.band_name,
        youtubeUrl: band.media_url || "",
        members: (band.band_members || []).map((m: any) => ({
            userId: m.user_id,
            role: m.part,
            user: m.users ? {
                id: m.users.id,
                name: m.users.name,
                nickname: m.users.name,
                avatarUrl: "",
                instruments: [],
                joinedYear: m.users.ki ? 2000 + m.users.ki : 2024,
                bio: ""
            } : undefined
        })),
        setlist: band.songs ? band.songs.split(',').map((s: string) => s.trim()) : [],
        thumbnailUrl: ""
    };
}

/** パフォーマンス（バンド）へのコメントを取得します */
export async function getCommentsByPerformance(performanceId: string): Promise<Comment[]> {
    const { data: comments, error } = await supabase
        .from('comments')
        .select(`
      id,
      band_id,
      user_id,
      content,
      created_at,
      users (id, name, ki)
    `)
        .eq('band_id', performanceId)
        .order('created_at', { ascending: true });

    if (error) {
        console.error('getCommentsByPerformance error:', error);
        return [];
    }

    return (comments || []).map(c => ({
        id: c.id,
        performanceId: c.band_id,
        authorId: c.user_id,
        content: c.content,
        createdAt: c.created_at,
        author: c.users ? {
            id: (c.users as any).id,
            name: (c.users as any).name,
            nickname: (c.users as any).name,
            avatarUrl: "",
            instruments: [],
            joinedYear: (c.users as any).ki ? 2000 + (c.users as any).ki : 2024,
            bio: ""
        } : undefined
    }));
}

/** コメントを投稿します */
export async function postComment(performanceId: string, userId: string, content: string): Promise<boolean> {
    const { error } = await supabase
        .from('comments')
        .insert([
            {
                band_id: performanceId,
                user_id: userId,
                content: content,
            }
        ]);

    if (error) {
        console.error('postComment error:', error);
        return false;
    }

    return true;
}
