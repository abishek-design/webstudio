import { ArrowUpRight } from "lucide-react"
import { projects } from "@/data/site-content"
import { ProjectCard } from "@/components/site/project-card"

export function Portfolio() {
  return (
    <section className="section section-wrap work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A few good things</p>
          <h2 id="work-title">Selected <span>work</span></h2>
        </div>
        <a className="text-link work-link" href="#contact">Have a project in mind? <ArrowUpRight aria-hidden="true" size={16} /></a>
      </div>
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  )
}
