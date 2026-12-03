import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <Link className="wordmark" href="#top"><span className="wordmark-mark" aria-hidden="true">WB</span><span>Web<span className="wordmark-light">studio</span></span></Link>
      <p>Independent by nature Better together.</p>
      <a href="#top">Back to top <ArrowUpRight aria-hidden="true" size={14} /></a>
      <span className="copyright">© {new Date().getFullYear()} WebStudio</span>
    </footer>
  )
}
