import { FOOTER_DISCLAIMER } from '../../utils/constants'

export default function SiteFooter() {
  return (
    <footer className="border-t border-cyber-border/30 py-4 text-center text-xs text-cyber-muted">
      {FOOTER_DISCLAIMER}
    </footer>
  )
}
