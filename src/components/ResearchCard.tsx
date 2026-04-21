import { ExternalLink, Github } from 'lucide-react'
import { type Research } from '../data/research'

interface Props {
  item: Research
}

export default function ResearchCard({ item }: Props) {
  return (
    <div className="flex flex-col bg-card border border-border rounded-xl overflow-hidden transition-all duration-200 hover:border-accent/40 hover:shadow-[0_4px_20px_rgba(30,58,95,0.08)]">
      {item.image && (
        <div className="w-full h-44 bg-tag overflow-hidden">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex flex-col flex-1 p-6">
        <div className="mb-1">
          <h3 className="font-semibold text-navy text-base leading-snug">{item.title}</h3>
        </div>
        <p className="text-sm text-muted leading-relaxed mt-2 flex-1">{item.description}</p>
        {(item.paper && item.paper !== 'TODO' || item.github && item.github !== 'TODO') && (
          <div className="flex items-center gap-4 mt-5">
            {item.paper && item.paper !== 'TODO' && (
              <a
                href={item.paper}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-accent hover:underline font-semibold"
              >
                <ExternalLink size={13} />
                paper
              </a>
            )}
            {item.github && item.github !== 'TODO' && (
              <a
                href={item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-accent hover:underline font-semibold"
              >
                <Github size={13} />
                code
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
