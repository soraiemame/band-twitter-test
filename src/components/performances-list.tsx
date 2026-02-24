import Link from "@/components/ui/link"
import { type Performance } from "@/lib/api"
import { Play, Youtube, ListMusic, ChevronRight } from "lucide-react"
import { UserAvatar } from "@/components/user-avatar"

export function PerformancesList({
  performances,
  liveEventId,
}: {
  performances: Performance[]
  liveEventId: string
}) {
  return (
    <div className="flex flex-col gap-3">
      {performances.map((perf) => (
        <Link
          key={perf.id}
          href={liveEventId ? `/lives/${liveEventId}/performances/${perf.id}` : '#'}
          className="group rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
              #{perf.order}
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="mb-1 flex items-center gap-2">
                <h3 className="truncate text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {perf.bandName}
                </h3>
                {perf.youtubeUrl && (
                  <Youtube className="h-4 w-4 shrink-0 text-destructive" />
                )}
              </div>

              <div className="mb-2 flex items-center gap-1.5">
                <div className="flex -space-x-1.5">
                  {perf.members.slice(0, 5).map((m) => {
                    return m.user ? (
                      <UserAvatar key={m.userId} name={m.user.nickname} size="sm" />
                    ) : null
                  })}
                </div>
                <span className="text-xs text-muted-foreground">
                  {perf.members.length}人
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ListMusic className="h-3.5 w-3.5" />
                <span className="truncate">
                  {perf.setlist.length > 0
                    ? `${perf.setlist.slice(0, 2).join(", ")}${perf.setlist.length > 2 ? ` +${perf.setlist.length - 2}曲` : ''}`
                    : "曲目未登録"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Play className="h-3.5 w-3.5" />
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
