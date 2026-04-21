import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

const experience = [
  {
    company: 'VIAM',
    location: 'New York City, NY',
    roles: [
      {
        title: 'Software Engineering Intern — Data',
        period: 'Jun – Aug 2025',
        bullets: [
          'Shipped an enterprise customer-requested end-to-end feature for arbitrary data capture and scheduled execution of user-defined device commands',
          'Productionized an AI agent that helps customers write and debug SQL/MQL queries from natural language with schema awareness',
          'Enabled customers to target higher storage tiers for scheduled queries; built a scheduled job to detect expired data policies and reduce storage costs',
        ],
      },
      {
        title: 'Robotics Software Engineering Intern — Computer Vision',
        period: 'May – Aug 2024',
        bullets: [
          'Delivered an edge-compute-optimized SVM model with feature extraction to assess pizza quality, powering the first revenue-generating client project',
          'Reduced hours of video data to minutes using XGBoost object detection for open water while maintaining 90% recall',
          'Created production-ready packaged modules and contributed to GitHub CI pipelines for the computer vision team',
        ],
      },
    ],
  },
  {
    company: 'Findhelp',
    location: 'Austin, TX',
    roles: [
      {
        title: 'Contract Software Engineer',
        period: 'Aug – Dec 2023',
        bullets: [
          'Spearheaded development of a full-stack microservice to create, edit, and manage trusted networks for thousands of client organizations (SQL, Python, FastAPI, TypeScript, MUI)',
          'Streamlined network data workflow with an in-house migration tool, eliminating 100% redundancy in data migration',
        ],
      },
      {
        title: 'Software Engineering Intern',
        period: 'Jun – Aug 2023',
        bullets: [
          'Built and deployed an inbound referrals microservice improving case management for 150,000+ community-based organization workers',
          'Utilized React, TypeScript, and MUI to create a seamless interface and contributed to the company component library',
          'Optimized backend performance with efficient caching solutions, reducing execution time by over 50%',
        ],
      },
    ],
  },
]

const education = {
  school: 'The University of Texas at Austin',
  degree: 'B.S. Computer Science (Turing Scholars Honors), B.S. Mathematics, Minor in Robotics',
  graduation: 'May 2026',
  coursework: 'Honors Computer Architecture, OS, AI, ML, Concurrency, DSA · Autonomous Robots · Neural Engineering · Distributed Systems',
}

const skillGroups = [
  { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'C++', 'Go', 'Rust', 'SQL', 'CUDA', 'MATLAB'] },
  { label: 'Web & Frameworks', items: ['React', 'HTML/CSS', 'FastAPI', 'gRPC', 'REST API', 'Tanstack Query'] },
  { label: 'Tools & Infra', items: ['Git', 'Docker', 'GCP', 'AWS', 'Azure', 'Firebase', 'MongoDB', 'Vercel', 'Figma'] },
  { label: 'ML / AI', items: ['PyTorch', 'TensorFlow', 'LangChain', 'OpenAI APIs', 'OpenCV', 'ROS'] },
]

export default function About() {
  return (
    <main className="max-w-5xl mx-auto px-6 pt-28 pb-24">
      {/* Hero */}
      <motion.section
        className="mb-20"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.p variants={fadeUp} custom={0} className="text-sm text-[#999] mb-3 lowercase tracking-widest">
          hi, i'm
        </motion.p>
        <motion.h1 variants={fadeUp} custom={1} className="text-5xl sm:text-6xl font-bold text-[#111] leading-tight mb-6">
          emerald zhang<span className="text-accent">.</span>
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-lg text-[#444] leading-relaxed max-w-2xl">
          CS + Math student at UT Austin (Turing Scholars Honors), graduating May 2026.
          I'm interested in machine learning, computer vision, explainability, and building things that work well.
          Previously @ <span className="text-[#111] font-medium">VIAM</span> and <span className="text-[#111] font-medium">Findhelp</span>.
        </motion.p>
      </motion.section>

      {/* Education */}
      <motion.section
        className="mb-16"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <h2 className="text-xs uppercase tracking-widest text-[#999] mb-5">Education</h2>
        <div className="border-l-2 border-[#E5E7EB] pl-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
            <span className="font-semibold text-[#111]">{education.school}</span>
            <span className="text-sm text-[#999]">{education.graduation}</span>
          </div>
          <p className="text-sm text-[#555] mb-1">{education.degree}</p>
          <p className="text-xs text-[#888]">{education.coursework}</p>
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section
        className="mb-16"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <h2 className="text-xs uppercase tracking-widest text-[#999] mb-5">Experience</h2>
        <div className="space-y-10">
          {experience.map((exp) => (
            <div key={exp.company}>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-bold text-[#111] text-lg">{exp.company}</h3>
                <span className="text-sm text-[#999]">{exp.location}</span>
              </div>
              <div className="space-y-6 border-l-2 border-[#E5E7EB] pl-5">
                {exp.roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-2">
                      <span className="font-medium text-[#222] text-sm">{role.title}</span>
                      <span className="text-xs text-[#999]">{role.period}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {role.bullets.map((b, i) => (
                        <li key={i} className="text-sm text-[#555] leading-relaxed flex gap-2">
                          <span className="text-accent shrink-0 mt-0.5">›</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <h2 className="text-xs uppercase tracking-widest text-[#999] mb-5">Skills</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">{group.label}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="text-xs px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[#444]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </main>
  )
}
