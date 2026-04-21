import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <main className="max-w-5xl mx-auto px-6 pt-28 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold text-[#111] mb-3">
          projects<span className="text-accent">.</span>
        </h1>
        <p className="text-[#666] text-sm max-w-lg">
          A selection of things I've built — spanning robotics, AI, and full-stack web.
        </p>
      </motion.div>

      <motion.div
        className="grid sm:grid-cols-2 gap-5"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.title}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </main>
  )
}
