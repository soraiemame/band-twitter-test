import { useEffect, useState } from "react"
import Link from "@/components/ui/link"
import { getPerformancesByUser, type Performance } from "@/lib/api"
import { useAuth } from "@/contexts/AuthContext"
import { UserAvatar } from "@/components/user-avatar"
import { Badge } from "@/components/ui/badge"
import {
  Play,
  CalendarDays,
  MessageCircle,
  ListMusic,
  Youtube,
} from "lucide-react"

export function MyPagePerformances() {
  const { session } = useAuth()
  const [performances, setPerformances] = useState<Performance[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (session?.user.id) {
        const data = await getPerformancesByUser(session.user.id)
        setPerformances(data)
      }
      setLoading(false)
    }
    load()
  }, [session?.user.id])

  if (loading) return <p className="text-muted-foreground mt-4">読み込み中...</p>
  if (!session) return null

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 mt-8">
        <Play className="h-4 w-4 text-primary" />
        <h2 className="text-xl font-bold text-foreground">出演した演奏</h2>
        <span className="text-sm text-muted-foreground">
          ({performances.length})
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {performances.length === 0 ? (
          <p className="text-muted-foreground">まだ出演記録がありません。</p>
        ) : (
          performances.map((perf) => {
            const myRole = perf.members.find((m) => m.userId === session.user.id)?.role

            return (
              <Link
                key={perf.id}
                href={`/lives/${perf.liveEventId}/performances/${perf.id}`}
                className="group rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                    ライブ{perf.liveEventId.substring(0, 4)}...
                  </Badge>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-xs">
                    {perf.day}日目 #{perf.order}
                  </Badge>
                  {myRole && (
                    <Badge variant="secondary" className="bg-accent/10 text-accent text-xs">
                      {myRole}
                    </Badge>
                  )}
                </div>

                <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {perf.bandName}
                </h3>

                <div className="mb-3 flex items-center gap-1.5">
                  <div className="flex -space-x-1.5">
                    {perf.members.map((m) => {
                      return m.user ? (
                        <UserAvatar key={m.userId} name={m.user.nickname} size="sm" />
                      ) : null
                    })}
                  </div>
                  <span className="ml-1 text-xs text-muted-foreground">
                    {perf.members.length}人
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <ListMusic className="h-3.5 w-3.5" />
                    {perf.setlist.length}曲
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-3.5 w-3.5" />
                    コメント
                  </span>
                  {perf.youtubeUrl && (
                    <span className="flex items-center gap-1 text-destructive">
                      <Youtube className="h-3.5 w-3.5" />
                      動画あり
                    </span>
                  )}
                </div>
              </Link>
            )
          })
        )}
      </div>
    </div>
  )
}
