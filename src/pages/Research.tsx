import { motion } from 'framer-motion'
import ResearchCard from '../components/ResearchCard'
import { research } from '../data/research'

export default function Research() {
  return (
    <main className="max-w-5xl mx-auto px-6 pt-28 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold text-[#111] mb-3">
          research<span className="text-accent">.</span>
        </h1>
        <p className="text-[#666] text-sm max-w-lg">
          Work in explainable AI, neural engineering, NLP, and robotics.
        </p>
      </motion.div>

      <motion.div
        className="grid sm:grid-cols-2 gap-5"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        {research.map((item) => (
          <motion.div
            key={item.title}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
          >
            <ResearchCard item={item} />
          </motion.div>
        ))}
      </motion.div>
    </main>
  )
}
