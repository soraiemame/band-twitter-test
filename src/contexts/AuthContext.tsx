import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import type { Session } from '@supabase/supabase-js'

const CIRCLE_SERVER_ID = '1299262731479678976';

interface AuthContextType {
    session: Session | null;
    isAuthChecking: boolean;
    loginWithDiscord: () => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    session: null,
    isAuthChecking: true,
    loginWithDiscord: async () => { },
    logout: async () => { }
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [session, setSession] = useState<Session | null>(null)
    const [isAuthChecking, setIsAuthChecking] = useState(true)

    useEffect(() => {
        const verifyAndSetSession = async (currentSession: Session | null) => {
            if (!currentSession) {
                setSession(null);
                setIsAuthChecking(false);
                return;
            }

            if (currentSession.provider_token) {
                try {
                    const response = await fetch('https://discord.com/api/users/@me/guilds', {
                        headers: { Authorization: `Bearer ${currentSession.provider_token}` },
                    });

                    if (response.ok) {
                        const guilds = await response.json();
                        const isMember = guilds.some((guild: any) => guild.id === CIRCLE_SERVER_ID);

                        if (!isMember) {
                            alert('アクセス拒否：このアプリはサークルのDiscordサーバー参加者専用です。');
                            await supabase.auth.signOut();
                            setSession(null);
                            setIsAuthChecking(false);
                            return;
                        }

                        const { error: upsertError } = await supabase.from('users').upsert({
                            id: currentSession.user.id,
                            discord_id: currentSession.user.user_metadata.sub || '',
                            name: currentSession.user.user_metadata.full_name || '名称未設定',
                            is_circle_member: true
                        });

                        if (upsertError) {
                            console.error('ユーザー登録エラー:', upsertError);
                        }
                    }
                } catch (error) {
                    console.error('サーバー判定エラー:', error);
                }
            }

            setSession(currentSession);
            setIsAuthChecking(false);
        };

        supabase.auth.getSession().then(({ data: { session } }) => {
            verifyAndSetSession(session);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN') {
                setIsAuthChecking(true);
                verifyAndSetSession(session);
            } else if (event === 'SIGNED_OUT') {
                setSession(null);
                setIsAuthChecking(false);
            }
        });

        return () => subscription.unsubscribe()
    }, [])

    const loginWithDiscord = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'discord',
            options: { scopes: 'identify guilds' }
        })
    }

    const logout = async () => {
        await supabase.auth.signOut()
    }

    return (
        <AuthContext.Provider value={{ session, isAuthChecking, loginWithDiscord, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
