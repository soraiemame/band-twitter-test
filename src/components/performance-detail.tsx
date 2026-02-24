import { useAuth } from "@/contexts/AuthContext"
import { type Performance, type LiveEvent, type Comment } from "@/lib/api"
import { UserAvatar } from "@/components/user-avatar"
import { CommentSection } from "@/components/comment-section"
import { ExternalLink, ListMusic, Users, CalendarDays, Youtube } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "@/components/ui/link"

export function PerformanceDetail({
  performance,
  event,
  comments,
}: {
  performance: Performance
  event: LiveEvent
  comments: Comment[]
}) {
  const { session } = useAuth()
  const currentUserId = session?.user?.id
  const isPerformer = currentUserId ? performance.members.some((m) => m.userId === currentUserId) : false

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {performance.day}日目
          </Badge>
          <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
            #{performance.order}
          </Badge>
          {isPerformer && (
            <Badge className="bg-accent text-accent-foreground">
              出演者
            </Badge>
          )}
        </div>

        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
          {performance.bandName}
        </h1>

        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" />
            {event.title}
          </span>
          <span>
            {new Date(event.date).toLocaleDateString("ja-JP", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        {performance.youtubeUrl ? (
          <a
            href={performance.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button className="gap-2 bg-destructive text-primary-foreground hover:bg-destructive/90">
              <Youtube className="h-4 w-4" />
              YouTubeで見る
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
        ) : (
          <Button disabled className="gap-2 bg-muted text-muted-foreground">
            <Youtube className="h-4 w-4" />
            動画未公開
          </Button>
        )}
      </div>

      {/* YouTube Embed */}
      {performance.youtubeUrl && (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="aspect-video w-full bg-secondary">
            <div className="flex h-full flex-col items-center justify-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Youtube className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                YouTube動画プレビュー
              </p>
              <a
                href={performance.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                {"動画を視聴する"}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Members */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">メンバー</h2>
          </div>
          <div className="flex flex-col gap-3">
            {performance.members.map((member) => {
              const user = member.user
              if (!user) return null
              return (
                <div
                  key={member.userId}
                  className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary"
                >
                  <UserAvatar name={user.nickname} size="md" />
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-sm font-medium text-foreground">
                      {user.nickname}
                    </p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                  {user.id === currentUserId && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                      あなた
                    </Badge>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Setlist */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <ListMusic className="h-4 w-4 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">セットリスト</h2>
          </div>
          <ol className="flex flex-col gap-2">
            {performance.setlist.length > 0 ? (
              performance.setlist.map((song, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-foreground">{song}</span>
                </li>
              ))
            ) : (
              <li className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                <span className="text-sm text-muted-foreground">未登録</span>
              </li>
            )}
          </ol>
        </div>
      </div>

      {/* Comments */}
      <CommentSection
        comments={comments}
        isPerformer={isPerformer}
        performanceId={performance.id}
      />
    </div>
  )
}

