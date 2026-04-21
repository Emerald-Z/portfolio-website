import { ExternalLink, Github } from 'lucide-react'
import { type Research } from '../data/research'

interface Props {
  item: Research
}

export default function ResearchCard({ item }: Props) {
  return (
    <div className="flex flex-col bg-white border border-[#E5E7EB] rounded-xl overflow-hidden transition-all duration-200 hover:border-accent/40 hover:shadow-[0_4px_20px_rgba(37,99,235,0.08)]">
      {item.image && (
        <div className="w-full h-44 bg-[#F3F4F6] overflow-hidden">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h3 className="font-semibold text-[#111] text-base leading-snug">{item.title}</h3>
          <span className="shrink-0 text-xs text-[#999] whitespace-nowrap mt-0.5">{item.period}</span>
        </div>
        <p className="text-sm text-[#555] leading-relaxed mt-2 flex-1">{item.description}</p>
        {(item.paper || item.github) && (
          <div className="flex items-center gap-4 mt-5">
            {item.paper && (
              <a
                href={item.paper}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-accent hover:underline font-medium"
              >
                <ExternalLink size={13} />
                paper
              </a>
            )}
            {item.github && (
              <a
                href={item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-accent hover:underline font-medium"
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
