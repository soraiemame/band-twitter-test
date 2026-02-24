import { useParams, Routes, Route } from "react-router-dom"
import { useEffect, useState } from "react"
import { PerformancesList } from "@/components/performances-list"
import { PerformanceDetail } from "@/components/performance-detail"
import { getLiveEventById, getPerformancesByLiveEvent, getPerformanceById, getCommentsByPerformance, type LiveEvent, type Performance, type Comment } from "@/lib/api"
import { CalendarDays, MapPin, Music2, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "@/components/ui/link"

// Sub-component for the performance detail route
function PerformanceSubPage({ liveEvent }: { liveEvent: LiveEvent }) {
    const { performanceId } = useParams<{ performanceId: string }>()
    const [performance, setPerformance] = useState<Performance | null>(null)
    const [comments, setComments] = useState<Comment[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function load() {
            if (performanceId) {
                const [perfData, commentsData] = await Promise.all([
                    getPerformanceById(performanceId),
                    getCommentsByPerformance(performanceId)
                ])
                setPerformance(perfData)
                setComments(commentsData)
            }
            setLoading(false)
        }
        load()
    }, [performanceId])

    if (loading) return <div className="p-8 text-center text-muted-foreground">読み込み中...</div>
    if (!performance) return <div className="p-8 text-center text-red-500">Performance not found</div>

    return (
        <div>
            <Link
                href={`/lives/${liveEvent.id}`}
                className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft className="h-4 w-4" />
                ライブ詳細に戻る
            </Link>
            <PerformanceDetail performance={performance} event={liveEvent} comments={comments} />
        </div>
    )
}

// Main component for the live detail and sub-routes
export default function LiveDetailPage() {
    const { liveId } = useParams<{ liveId: string }>()
    const [event, setEvent] = useState<LiveEvent | null>(null)
    const [performances, setPerformances] = useState<Performance[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function load() {
            if (liveId) {
                const [eventData, perfData] = await Promise.all([
                    getLiveEventById(liveId),
                    getPerformancesByLiveEvent(liveId)
                ])
                setEvent(eventData)
                setPerformances(perfData)
            }
            setLoading(false)
        }
        load()
    }, [liveId])

    if (!liveId) {
        return <div className="p-8 text-center text-red-500">Live ID is missing</div>
    }

    if (loading) {
        return <div className="p-8 text-center text-muted-foreground">読み込み中...</div>
    }

    if (!event) {
        return <div className="p-8 text-center text-red-500">Live event not found</div>
    }

    const days = [...new Set(performances.map((p) => p.day))].sort()

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <Routes>
                <Route path="/" element={
                    <>
                        <Link
                            href="/lives"
                            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            ライブ一覧に戻る
                        </Link>

                        <div className="mb-8 rounded-xl border border-border bg-card p-6">
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                                <Badge variant="secondary" className="bg-primary/10 text-primary">
                                    {event.totalBands}バンド
                                </Badge>
                                {event.totalDays > 1 && (
                                    <Badge variant="secondary" className="bg-accent/10 text-accent">
                                        {event.totalDays}日間
                                    </Badge>
                                )}
                            </div>
                            <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
                                {event.title}
                            </h1>
                            <p className="mb-4 text-muted-foreground">{event.description}</p>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <CalendarDays className="h-4 w-4" />
                                    {new Date(event.date).toLocaleDateString("ja-JP", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <MapPin className="h-4 w-4" />
                                    {event.venue}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Music2 className="h-4 w-4" />
                                    {performances.length}バンド出演
                                </span>
                            </div>
                        </div>

                        {days.length === 0 ? (
                            <div className="text-muted-foreground">このライブのバンドはまだ登録されていません。</div>
                        ) : (
                            days.map((day) => {
                                const dayPerformances = performances
                                    .filter((p) => p.day === day)
                                    .sort((a, b) => a.order - b.order)

                                return (
                                    <div key={day} className="mb-8">
                                        <div className="mb-4 flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                                                {day}
                                            </div>
                                            <h2 className="text-lg font-semibold text-foreground">
                                                {day}日目
                                            </h2>
                                            <span className="text-sm text-muted-foreground">
                                                {dayPerformances.length}バンド
                                            </span>
                                        </div>
                                        <PerformancesList
                                            performances={dayPerformances}
                                            liveEventId={liveId}
                                        />
                                    </div>
                                )
                            })
                        )}
                    </>
                } />
                <Route path="performances/:performanceId" element={<PerformanceSubPage liveEvent={event} />} />
            </Routes>
        </div>
    )
}
