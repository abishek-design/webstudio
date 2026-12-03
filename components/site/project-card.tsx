"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowDownRight } from "lucide-react"

type Project = {
  title: string
  category: string
  image: string
  alt: string
  description: string
}

export function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const descriptionId = `project-description-${project.title.toLowerCase()}`

  return (
    <article className={`project-card${expanded ? " is-expanded" : ""}`}>
      <div className="project-image-wrap">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
          className="project-image"
        />
        <div className="project-hover-info" aria-hidden="true">
          <span>{project.category}</span>
          <p>{project.description}</p>
        </div>
        <button
          className="project-toggle"
          type="button"
          aria-label={`${expanded ? "Hide" : "Show"} ${project.title} project details`}
          aria-expanded={expanded}
          aria-controls={descriptionId}
          onClick={() => setExpanded((current) => !current)}
        >
          <ArrowDownRight aria-hidden="true" size={19} />
        </button>
      </div>
      <div className="project-meta">
        <h3>{project.title}</h3>
        <p>{project.category}</p>
      </div>
      <div className="project-description" id={descriptionId} hidden={!expanded}>
        <p>{project.description}</p>
        <span>Selected project</span>
      </div>
    </article>
  )
}
