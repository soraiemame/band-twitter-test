import { HomeHero } from "@/components/home-hero"
import { HomeRecentLives } from "@/components/home-recent-lives"
import { HomeRecentPerformances } from "@/components/home-recent-performances"

export default function HomePage() {
    return (
        <main>
            <HomeHero />
            <HomeRecentLives />
            <HomeRecentPerformances />
        </main>
    )
}
