import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'

export default function AppLayout({ children }) {
  return (
    <div className="grid-bg flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
