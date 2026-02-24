import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { LogIn, LogOut } from "lucide-react"

export default function AuthPage() {
    const { session, loginWithDiscord, logout } = useAuth()

    return (
        <div className="mx-auto max-w-md px-4 py-16 text-center">
            <h1 className="text-3xl font-bold mb-4">認証</h1>

            {!session ? (
                <>
                    <p className="text-muted-foreground mb-8">
                        StageLiveの機能を利用するには、サークルのDiscordアカウントでのログインが必要です。
                    </p>
                    <Button
                        onClick={loginWithDiscord}
                        size="lg"
                        className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white flex items-center gap-2"
                    >
                        <LogIn className="w-5 h-5" />
                        Discordでログイン
                    </Button>
                </>
            ) : (
                <>
                    <p className="text-muted-foreground mb-8">
                        現在ログインしています。（{session.user.user_metadata.full_name}さん）
                    </p>
                    <Button
                        onClick={logout}
                        variant="outline"
                        size="lg"
                        className="w-full flex items-center gap-2"
                    >
                        <LogOut className="w-5 h-5" />
                        ログアウト
                    </Button>
                </>
            )}
        </div>
    )
}
