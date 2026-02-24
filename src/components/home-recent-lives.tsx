import { useEffect, useState } from "react"
import Link from "@/components/ui/link"
import { getLiveEvents, type LiveEvent } from "@/lib/api"
import { CalendarDays, MapPin, Music2, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function HomeRecentLives() {
  const [recent, setRecent] = useState<LiveEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const lives = await getLiveEvents()
      setRecent(lives.slice(0, 3))
      setLoading(false)
    }
    load()
  }, [])

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">最近のライブ</h2>
          <p className="mt-1 text-sm text-muted-foreground">直近のライブイベント</p>
        </div>
        <Link
          href="/lives"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          すべて見る
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {loading ? (
          <p className="text-muted-foreground">読み込み中...</p>
        ) : recent.length === 0 ? (
          <p className="text-muted-foreground">ライブ情報がありません。（サークル員としてログインしてください）</p>
        ) : (
          recent.map((event) => (
            <Link
              key={event.id}
              href={`/lives/${event.id}`}
              className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:bg-card/80"
            >
              <div className="mb-3 flex items-center gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {event.totalDays > 1 ? `${event.totalDays}日間` : "1Day"}
                </Badge>
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                  {event.totalBands}バンド
                </Badge>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {event.title}
              </h3>
              <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(event.date).toLocaleDateString("ja-JP", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" />
                  {event.venue}
                </span>
                <span className="flex items-center gap-2">
                  <Music2 className="h-3.5 w-3.5" />
                  {event.totalBands}バンド出演
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  )
}
