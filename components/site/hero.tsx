import { ArrowDown, ArrowUpRight } from "lucide-react"

export function Hero() {
  return (
    <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Independent digital design studio</p>
        <h1 id="hero-title">Good ideas<br />deserve <span>good design</span></h1>
        <p className="hero-description">We shape thoughtful brands and digital experiences for people building what&apos;s next.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore our work <ArrowUpRight aria-hidden="true" size={17} /></a>
          <a className="text-link" href="#services">What we do <ArrowDown aria-hidden="true" size={15} /></a>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract composition of a digital design interface" role="img">
        <div className="hero-art-top"><span>SELECTED WORK</span></div>
        <div className="hero-art-shape shape-one" />
        <div className="hero-art-shape shape-two" />
        <div className="hero-art-card">
          <span className="art-card-label">A little less ordinary</span>
          <span className="art-card-title">Make room<br />for better.</span>
          <span className="art-card-mark" aria-hidden="true">WB</span>
        </div>
        <span className="hero-art-caption">Ideas into impact, since 2019</span>
      </div>
      <div className="hero-bottom"><span>Based everywhere · Working worldwide</span></div>
    </section>
  )
}
