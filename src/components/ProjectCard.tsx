import { ExternalLink, Github } from 'lucide-react'
import { type Project } from '../data/projects'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  const github = project.github !== 'TODO' ? project.github : undefined
  const live = project.live !== 'TODO' ? project.live : undefined
  const href = github ?? live

  const CardContent = () => (
    <div className="group flex flex-col h-full bg-card border border-border rounded-xl p-6 transition-all duration-200 hover:border-accent/40 hover:shadow-[0_4px_20px_rgba(30,58,95,0.08)]">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-navy text-base leading-snug">{project.title}</h3>
        {href && (
          <span className="shrink-0 mt-0.5 text-subtle group-hover:text-accent transition-colors duration-200">
            {github ? <Github size={16} /> : <ExternalLink size={16} />}
          </span>
        )}
      </div>
      <p className="text-sm text-muted leading-relaxed flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-2 mt-5">
        {project.tech.map((t) => (
          <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-tag text-accent font-semibold">
            {t}
          </span>
        ))}
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full cursor-pointer">
        <CardContent />
      </a>
    )
  }

  return (
    <div className="h-full">
      <CardContent />
    </div>
  )
}
