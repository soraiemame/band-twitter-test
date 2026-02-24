import { useEffect, useState } from "react"
import { getUserById, getPerformancesByUser, type User, type Performance } from "@/lib/api"
import { useAuth } from "@/contexts/AuthContext"
import { UserAvatar } from "@/components/user-avatar"
import { Badge } from "@/components/ui/badge"
import { Guitar, Calendar, Music2, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MyPageProfile() {
  const { session } = useAuth()
  const [profile, setProfile] = useState<User | null>(null)
  const [performances, setPerformances] = useState<Performance[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (session?.user.id) {
        const [userData, perfData] = await Promise.all([
          getUserById(session.user.id),
          getPerformancesByUser(session.user.id)
        ])
        setProfile(userData)
        setPerformances(perfData)
      }
      setLoading(false)
    }
    load()
  }, [session?.user.id])

  if (loading) return <p className="text-muted-foreground">読み込み中...</p>
  if (!profile) return <p className="text-red-500">プロフィール情報の取得に失敗しました</p>

  const uniqueBands = new Set(performances.map((p) => p.bandName))

  return (
    <div className="mb-8 rounded-xl border border-border bg-card p-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <UserAvatar name={profile.nickname} size="lg" className="h-20 w-20 text-2xl" />

        <div className="flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-foreground">
              {profile.nickname}
            </h1>
            <span className="text-sm text-muted-foreground">
              ({profile.name})
            </span>
          </div>

          <p className="mb-3 text-sm text-muted-foreground">{profile.bio || "自己紹介が未設定です"}</p>

          <div className="mb-4 flex flex-wrap gap-2">
            {profile.instruments.length > 0 ? (
              profile.instruments.map((inst) => (
                <Badge
                  key={inst}
                  variant="secondary"
                  className="bg-primary/10 text-primary"
                >
                  <Guitar className="mr-1 h-3 w-3" />
                  {inst}
                </Badge>
              ))
            ) : (
              <Badge variant="outline" className="text-muted-foreground">担当楽器 未設定</Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {profile.joinedYear}年入部
            </span>
            <span className="flex items-center gap-1.5">
              <Music2 className="h-4 w-4" />
              {performances.length}回出演
            </span>
            <span className="flex items-center gap-1.5">
              {uniqueBands.size}バンド経験
            </span>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="gap-2 border-border text-muted-foreground hover:text-foreground"
        >
          <Settings className="h-4 w-4" />
          編集
        </Button>
      </div>
    </div>
  )
}
