import { motion } from 'framer-motion'
import FitText from '../components/FitText'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: 'easeOut' },
  }),
}

const experience = [
  {
    company: 'VIAM',
    location: 'New York City, NY',
    roles: [
      { title: 'Software Engineering Intern — Data', period: 'Jun – Aug 2025' },
      { title: 'Robotics Software Engineering Intern — Computer Vision', period: 'May – Aug 2024' },
    ],
  },
  {
    company: 'Findhelp',
    location: 'Austin, TX',
    roles: [
      { title: 'Contract Software Engineer', period: 'Aug – Dec 2023' },
      { title: 'Software Engineering Intern', period: 'Jun – Aug 2023' },
    ],
  },
]

const education = {
  school: 'The University of Texas at Austin',
  degree: 'B.S. Computer Science (Turing Scholars Honors), B.S. Mathematics, Minor in Robotics',
  graduation: 'May 2026',
}

export default function About() {
  return (
    <main className="max-w-5xl mx-auto px-6 pb-24">
      {/* Hero — full viewport height, two column */}
      <section className="min-h-[calc(100vh-3.5rem)] pt-24 flex flex-col sm:flex-row items-start justify-between gap-6">
        {/* Left: stacked greeting + bio */}
        <motion.div
          className="flex-1 flex flex-col justify-center pt-8"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} custom={0}>
            <FitText className="font-semibold text-subtle">你好,</FitText>
          </motion.div>
          <motion.div variants={fadeUp} custom={1}>
            <FitText className="font-semibold text-subtle">my name is</FitText>
          </motion.div>
          <motion.div variants={fadeUp} custom={2} className="mb-10">
            <FitText className="font-semibold text-accent">emerald :o</FitText>
          </motion.div>

          {/* Bio — half width, flush right */}
          <motion.div variants={fadeUp} custom={3} className="flex justify-end">
            <div className="w-1/2 text-right">
              <p className="text-sm text-muted leading-relaxed">
                i'm a software engineer! interested in backend and infra
              </p>
              <p className="text-sm text-muted leading-relaxed mt-3">
                but i've dabbled in machine learning, computer vision, and explainability.
                currently searching @{' '}
                <span className="text-navy font-semibold">notion</span>.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: large illustration */}
        <motion.div
          className="shrink-0 w-64 sm:w-80 lg:w-96 self-center sm:self-end pb-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
        >
          <img src="/duck.png" alt="duck" className="w-full" />
        </motion.div>
      </section>

      {/* Education */}
      <motion.section
        className="mb-14 mt-24"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <h2 className="text-xs uppercase tracking-widest text-subtle mb-5">Education</h2>
        <div className="border-l-2 border-border pl-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
            <span className="font-semibold text-navy">{education.school}</span>
            <span className="text-sm text-muted">{education.graduation}</span>
          </div>
          <p className="text-sm text-muted">{education.degree}</p>
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <h2 className="text-xs uppercase tracking-widest text-subtle mb-5">Experience</h2>
        <div className="space-y-8">
          {experience.map((exp) => (
            <div key={exp.company}>
              <div className="mb-3">
                <h3 className="font-semibold text-navy text-base">{exp.company}</h3>
              </div>
              <div className="space-y-3 border-l-2 border-border pl-5">
                {exp.roles.map((role) => (
                  <div key={role.title} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                    <span className="text-sm text-muted">{role.title}</span>
                    <span className="text-xs text-subtle">{role.period}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </main>
  )
}
