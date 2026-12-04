"use client"

import { useMemo, useState } from "react"
import { ProjectCard } from "./project-card"
import { useLanguage } from "@/contexts/language-context"
import { generateProjectStructuredData } from "@/lib/structured-data"

const standardPlatforms = ["web", "mobile", "desktop"]

export function Projects() {
  const { t, projects } = useLanguage()
  const [activePlatform, setActivePlatform] = useState("all")
  const platforms = useMemo(() => {
    const found = new Set(projects.flatMap((project) => project.platforms ?? []))
    return [
      ...standardPlatforms.filter((platform) => found.has(platform)),
      ...Array.from(found).filter((platform) => !standardPlatforms.includes(platform)).sort(),
    ]
  }, [projects])
  const filteredProjects = activePlatform === "all"
    ? projects
    : projects.filter((project) => project.platforms?.includes(activePlatform))
  const isIndonesian = t.projectsTitle === "Proyek"

  return (
    <section className="py-20 px-4" id="projects">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground animate-fade-in">
          {t.projectsTitle}
        </h2>
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label={isIndonesian ? "Filter proyek berdasarkan platform" : "Filter projects by platform"}>
          <button
            type="button"
            aria-pressed={activePlatform === "all"}
            onClick={() => setActivePlatform("all")}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${activePlatform === "all" ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground"}`}
          >
            {isIndonesian ? "Semua" : "All"}
          </button>
          {platforms.map((platform) => (
            <button
              key={platform}
              type="button"
              aria-pressed={activePlatform === platform}
              onClick={() => setActivePlatform(platform)}
              className={`rounded-full border px-4 py-2 text-sm font-medium capitalize transition-colors ${activePlatform === platform ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground"}`}
            >
              {platform}
            </button>
          ))}
        </div>
        <div className={`projects-grid ${filteredProjects.length % 2 === 0 ? "equal-heights" : ""}`}>
          {filteredProjects.map((project, index) => (
            <div key={project.title} className="animate-slide-up" style={{ animationDelay: `${index * 150}ms` }}>
              <ProjectCard project={project} />
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(generateProjectStructuredData(project)),
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
