import { useEffect, useState } from "react"
import Link from "@/components/ui/link"
import { getLiveEvents, getPerformancesByLiveEvent, type Performance, type LiveEvent } from "@/lib/api"
import { Play, Users } from "lucide-react"
import { UserAvatar } from "@/components/user-avatar"

type PerfWithLive = Performance & { live?: LiveEvent }

export function HomeRecentPerformances() {
  const [recent, setRecent] = useState<PerfWithLive[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      // 最近のライブを1〜2件取得して、その中のパフォーマンスを引っ張ってくる擬似ピックアップ
      const lives = await getLiveEvents()
      let perfs: PerfWithLive[] = []

      for (const live of lives.slice(0, 2)) {
        const livePerfs = await getPerformancesByLiveEvent(live.id)
        perfs = perfs.concat(livePerfs.map(p => ({ ...p, live })))
      }

      setRecent(perfs.slice(0, 4))
      setLoading(false)
    }
    load()
  }, [])

  return (
    <section className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">ピックアップ演奏</h2>
          <p className="mt-1 text-sm text-muted-foreground">最近の演奏をチェック</p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {loading ? (
            <p className="text-muted-foreground">読み込み中...</p>
          ) : recent.length === 0 ? (
            <p className="text-muted-foreground">ピックアップ情報がありません。</p>
          ) : (
            recent.map((perf) => {
              const event = perf.live
              return (
                <div
                  key={perf.id}
                  className="group flex gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Play className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h3 className="truncate font-semibold text-foreground group-hover:text-primary transition-colors">
                      {perf.bandName}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {event?.title} - {perf.day}{"日目 #"}{perf.order}
                    </p>
                    <div className="mt-2 flex items-center gap-1">
                      <Users className="mr-1 h-3.5 w-3.5 text-muted-foreground" />
                      <div className="flex -space-x-1.5">
                        {perf.members.slice(0, 4).map((m) => {
                          return m.user ? (
                            <UserAvatar key={m.userId} name={m.user.nickname} size="sm" />
                          ) : null
                        })}
                      </div>
                      <span className="ml-1 text-xs text-muted-foreground">
                        {perf.members.length}人
                      </span>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </section>
  )
}
