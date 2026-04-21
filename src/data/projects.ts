export interface Project {
  title: string
  description: string
  tech: string[]
  github?: string
  live?: string
}

export const projects: Project[] = [
  {
    title: 'Motor Imagery BCI Rehabilitation Exoskeleton Decoder',
    description:
      'End-to-end EEG decoding pipeline for brain-computer interface control of a robotic exoskeleton. Recorded and preprocessed original brain data, extracted features for SVM and quadratic classifiers, and used evidence accumulation to differentiate arm reach vs. rest motor imagery tasks.',
    tech: ['MATLAB', 'Signal Processing', 'SVM', 'EEG', 'BCI'],
    github: 'https://github.com/Emerald-Z/BCI-MI-RehabRobot',
  },
  {
    title: 'LUCCA: LLMs under Conversational Cognitive Architectures',
    description:
      'Conversational LLM-centric cognitive system capable of remembering personal conversations, retrieving specific facts, and reasoning about ideas in memory. Enhanced robotic interaction with hundreds of UT Austin students and faculty by over 80%.',
    tech: ['Python', 'LangChain', 'LLMs', 'Prompt Engineering', 'CoT'],
    github: 'https://github.com/Emerald-Z/LUCCA',
  },
  {
    title: 'FPGA-based Robot',
    description:
      'Mini robot with vision and motor capabilities to identify colored objects and navigate toward them. Designed the full framework, built the frame and wiring from scratch, and used servos to drive the wheels.',
    tech: ['Verilog', 'Python', 'OpenCV', 'FPGA', 'Robotics'],
    github: 'https://github.com/Emerald-Z/fpga-robot',
  },
  {
    title: 'Housing Buddy — UT Housing Review Website',
    description:
      'Full-stack dynamic ratings website for UT Austin housing aggregating dozens of data and metrics categories, with authentication and maps. Conducted 20 user interviews and shipped a full product with a cross-disciplinary team of product, design, and engineering.',
    tech: ['React', 'TypeScript', 'SQL', 'Authentication', 'Maps API'],
    github: 'https://github.com/Emerald-Z/housing-buddy-project',
    live: 'https://housing-buddy.vercel.app/',
  },
]
