import { MyPageProfile } from "@/components/mypage-profile"
import { MyPagePerformances } from "@/components/mypage-performances"
import { useAuth } from "@/contexts/AuthContext"

export default function MyPage() {
    const { session } = useAuth()

    if (!session) {
        return (
            <div className="mx-auto max-w-4xl px-4 py-8 text-center mt-20">
                <h1 className="text-2xl font-bold mb-4">マイページ</h1>
                <p className="text-muted-foreground">ログインしてください。</p>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-8">
            <MyPageProfile />
            <MyPagePerformances />
        </div>
    )
}
