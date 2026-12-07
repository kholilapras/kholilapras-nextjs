import type { ProjectData } from "@/config/project-data"

export function generateProjectStructuredData(project: ProjectData) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    creator: {
      "@type": "Person",
      name: "Kholil Abdi Prasetiyo",
    },
    programmingLanguage: project.technologies,
    url: project.viewLiveUrl,
    codeRepository: project.viewCodeUrl,
    image: project.images[0],
  }
}
