"use client"

import { type Comment, postComment } from "@/lib/api"
import { UserAvatar } from "@/components/user-avatar"
import { MessageCircle, Send, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { useAuth } from "@/contexts/AuthContext"

export function CommentSection({
  comments,
  isPerformer,
  performanceId,
}: {
  comments: Comment[]
  isPerformer: boolean
  performanceId: string
}) {
  const { session } = useAuth()
  const [newComment, setNewComment] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!newComment.trim() || !session?.user.id || isSubmitting) return
    setIsSubmitting(true)

    const success = await postComment(performanceId, session.user.id, newComment)
    if (success) {
      setSubmitted(true)
      setNewComment("")
      setTimeout(() => setSubmitted(false), 3000)
    } else {
      alert("コメントの送信に失敗しました")
    }

    setIsSubmitting(false)
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center gap-2">
        <MessageCircle className="h-4 w-4 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">
          コメント
        </h2>
        <span className="text-sm text-muted-foreground">
          ({comments.length})
        </span>
      </div>

      {isPerformer ? (
        <>
          {/* Performer sees comments */}
          {comments.length > 0 ? (
            <div className="flex flex-col gap-3">
              {comments.map((comment) => {
                const author = comment.author
                if (!author) return null
                return (
                  <div
                    key={comment.id}
                    className="rounded-lg bg-secondary/50 p-3"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <UserAvatar name={author.nickname} size="sm" />
                      <span className="text-sm font-medium text-foreground">
                        {author.nickname}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(comment.createdAt).toLocaleDateString("ja-JP", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="rounded-lg bg-secondary/30 py-8 text-center">
              <MessageCircle className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                まだコメントはありません
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Non-performer sees comment form */}
          <div className="mb-4 flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5 text-primary" />
            コメントは演奏者のみが閲覧できます
          </div>

          {submitted ? (
            <div className="rounded-lg bg-accent/10 p-4 text-center">
              <p className="text-sm font-medium text-accent">
                コメントを送信しました！演奏者に届きます。
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="演奏への感想を書いてみよう..."
                className="min-h-[100px] resize-none border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                disabled={isSubmitting}
              />
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={!newComment.trim() || isSubmitting}
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "送信中..." : "送信"}
                </Button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  )
}

