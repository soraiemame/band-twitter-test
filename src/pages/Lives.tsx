import { LiveEventsList } from "@/components/live-events-list"

export default function LivesPage() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">ライブ一覧</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    サークルで開催された全てのライブイベント
                </p>
            </div>
            <LiveEventsList />
        </div>
    )
}
