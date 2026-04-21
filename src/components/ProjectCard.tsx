import { ExternalLink, Github } from 'lucide-react'
import { type Project } from '../data/projects'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  const href = project.github ?? project.live

  const CardContent = () => (
    <div className="group flex flex-col h-full bg-white border border-[#E5E7EB] rounded-xl p-6 transition-all duration-200 hover:border-accent/40 hover:shadow-[0_4px_20px_rgba(37,99,235,0.08)]">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-[#111] text-base leading-snug">{project.title}</h3>
        {href && (
          <span className="shrink-0 mt-0.5 text-[#aaa] group-hover:text-accent transition-colors duration-200">
            {project.github ? <Github size={16} /> : <ExternalLink size={16} />}
          </span>
        )}
      </div>
      <p className="text-sm text-[#555] leading-relaxed flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-2 mt-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-accent font-medium"
          >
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
