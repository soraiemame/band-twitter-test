import { useEffect, useState } from "react"
import Link from "@/components/ui/link"
import { getLiveEvents, type LiveEvent } from "@/lib/api"
import { CalendarDays, MapPin, Music2, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function LiveEventsList() {
  const [events, setEvents] = useState<LiveEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const lives = await getLiveEvents()
      setEvents(lives)
      setLoading(false)
    }
    load()
  }, [])

  if (loading) {
    return <p className="text-muted-foreground">読み込み中...</p>
  }

  return (
    <div className="flex flex-col gap-3">
      {events.map((event) => (
        <Link
          key={event.id}
          href={`/lives/${event.id}`}
          className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 md:p-5"
        >
          <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10">
            <span className="text-xs font-medium text-primary">
              {new Date(event.date).toLocaleDateString("ja-JP", { month: "short" })}
            </span>
            <span className="text-lg font-bold leading-tight text-primary">
              {new Date(event.date).getDate()}
            </span>
          </div>

          <div className="flex-1 overflow-hidden">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h2 className="truncate text-base font-semibold text-foreground group-hover:text-primary transition-colors md:text-lg">
                {event.title}
              </h2>
              <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                {event.totalBands}バンド
              </Badge>
              {event.totalDays > 1 && (
                <Badge variant="secondary" className="bg-accent/10 text-accent text-xs">
                  {event.totalDays}日間
                </Badge>
              )}
            </div>
            <p className="mb-2 line-clamp-1 text-sm text-muted-foreground">
              {event.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {new Date(event.date).toLocaleDateString("ja-JP", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {event.venue}
              </span>
              <span className="flex items-center gap-1.5">
                <Music2 className="h-3.5 w-3.5" />
                {event.totalBands}バンド出演
              </span>
            </div>
          </div>

          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
        </Link>
      ))}
    </div>
  )
}
