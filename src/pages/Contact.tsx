import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram, Mail } from 'lucide-react'

const links = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/emerald-zhang/',
    icon: Linkedin,
    description: 'emerald-zhang',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/ejzhang',
    icon: Github,
    description: 'ejzhang',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: Instagram,
    description: '@yourhandle',
  },
  {
    label: 'Email',
    href: 'mailto:emerald.zhang@utexas.edu',
    icon: Mail,
    description: 'emerald.zhang@utexas.edu',
  },
]

export default function Contact() {
  return (
    <main className="max-w-5xl mx-auto px-6 pt-28 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-14"
      >
        <h1 className="text-4xl font-bold text-[#111] mb-3">
          let's connect<span className="text-accent">.</span>
        </h1>
        <p className="text-[#666] text-sm max-w-md">
          Whether it's a collaboration, opportunity, or just to say hi — I'd love to hear from you.
        </p>
      </motion.div>

      <motion.div
        className="grid sm:grid-cols-2 gap-4 max-w-2xl"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        {links.map(({ label, href, icon: Icon, description }) => (
          <motion.a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            className="group flex items-center gap-4 bg-white border border-[#E5E7EB] rounded-xl p-5 transition-all duration-200 hover:border-accent/40 hover:shadow-[0_4px_20px_rgba(37,99,235,0.08)]"
          >
            <div className="shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
              <Icon size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111]">{label}</p>
              <p className="text-xs text-[#888] mt-0.5">{description}</p>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </main>
  )
}
