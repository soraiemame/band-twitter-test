import { Routes, Route } from 'react-router-dom'
import { SiteHeader } from '@/components/site-header'
import Home from './pages/Home'
import Lives from './pages/Lives'
import LiveDetail from './pages/LiveDetail'
import MyPage from './pages/MyPage'
import AuthPage from './pages/Auth'
import { useAuth } from './contexts/AuthContext'

function App() {
  const { isAuthChecking, session } = useAuth()

  if (isAuthChecking) {
    return (
      <div className="flex h-screen items-center justify-center font-sans bg-background text-foreground">
        <h2 className="text-xl font-bold">Discordの参加状況を確認中... 🚪</h2>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lives" element={<Lives />} />
          <Route path="/lives/:liveId/*" element={<LiveDetail />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/auth/login" element={<AuthPage />} />
          <Route path="/auth/register" element={<AuthPage />} />
        </Routes>
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
          StageLive - 軽音サークル管理アプリ
        </div>
      </footer>
    </div>
  )
}

export default App