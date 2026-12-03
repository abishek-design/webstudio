import { services } from "@/data/site-content"

export function Services() {
  return (
    <section className="section section-wrap" id="services" aria-labelledby="services-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Thoughtful by design</p>
          <h2 id="services-title">Small team <span>Big picture</span></h2>
        </div>
      </div>
      <div className="service-grid">
        {services.map(({ icon: Icon, title, description }) => (
          <article className="service-item" key={title}>
            <div className="service-icon"><Icon aria-hidden="true" size={21} strokeWidth={1.6} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
