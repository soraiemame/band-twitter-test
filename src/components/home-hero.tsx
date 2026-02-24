import Link from "@/components/ui/link"
import { Button } from "@/components/ui/button"
import { CalendarDays, Users, Music2, ArrowRight } from "lucide-react"

const stats = [
  { icon: CalendarDays, label: "ライブ開催数", value: "5" },
  { icon: Users, label: "サークルメンバー", value: "6" },
  { icon: Music2, label: "演奏数", value: "7" },
]

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Music2 className="h-3.5 w-3.5" />
            軽音サークル管理アプリ
          </div>
          <h1 className="mb-4 max-w-2xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {"ステージの記録を、"}
            <br />
            <span className="text-primary">{"みんなの思い出に。"}</span>
          </h1>
          <p className="mb-8 max-w-lg text-pretty text-base text-muted-foreground md:text-lg">
            {"ライブの演奏記録を管理して、メンバーと感想を共有しよう。過去のセットリストや動画もまとめて保存。"}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/auth/register">
              <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                はじめる
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/lives">
              <Button size="lg" variant="outline" className="gap-2 border-border text-foreground hover:bg-secondary">
                ライブ一覧を見る
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 md:p-6"
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</span>
                <span className="text-xs text-muted-foreground md:text-sm">{stat.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
