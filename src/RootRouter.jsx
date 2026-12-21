import { lazy, Suspense, useEffect, useState } from 'react'
import App from './App.jsx'

const EmailDashboard = lazy(() => import('./admin/EmailDashboard.jsx'))

function isAdminEmailsPath(pathname) {
  return pathname === '/admin/emails' || pathname.startsWith('/admin/emails/')
}

function DashboardLoadingFallback() {
  return (
    <div className="sc-shell" style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', padding: '24px' }}>
        <p className="sc-kicker sc-kicker--blue">AWS StudentClub GO // Admin</p>
        <p className="sc-mono-muted" style={{ marginTop: '8px' }}>
          Carregando painel de disparos...
        </p>
      </div>
    </div>
  )
}

export default function RootRouter() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  if (isAdminEmailsPath(pathname)) {
    return (
      <Suspense fallback={<DashboardLoadingFallback />}>
        <EmailDashboard />
      </Suspense>
    )
  }

  return <App />
}
