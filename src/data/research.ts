export interface Research {
  title: string
  period: string
  description: string
  github?: string
  paper?: string
  image?: string
}

export const research: Research[] = [
  {
    title: 'Parameterized Synthetic Text Generation with SimpleStories',
    period: '2025 – Present',
    description:
      'Contributed to a synthetic dataset of grammatically correct, syntactically and semantically diverse short stories — accepted at NeurIPS dataset track 2025. Ran evaluations on hundreds of thousands of stories measuring lexical text diversity via compression ratio, Self-BLEU, and n-gram diversity.',
    paper: undefined,
    github: undefined,
  },
  {
    title: 'EVO-LRP: Evolutionary Optimization of Layerwise Relevance Propagation',
    period: '2024 – Present',
    description:
      'Original paradigm applying Evolutionary Algorithms to tune LRP hyperparameters, improving interpretability of image classification. Ran experiments on ImageNet 2012 to improve quantitative XAI metric evaluations while enhancing qualitative attribution heatmap visualizations.',
    paper: undefined,
    github: undefined,
  },
  {
    title: 'Explainable Schizophrenia Classification from rs-fMRI using SwiFT and TransLRP',
    period: '2023 – 2024',
    description:
      'Proposed a novel optimization algorithm for Transformer-Layerwise Relevance Propagation using particle swarm, beating state-of-the-art XAI metrics. Pre-processed hundreds of brain-slice fMRI scans and modified a 4-D fMRI Transformer to produce interpretable schizophrenia diagnoses.',
    paper: undefined,
    github: undefined,
  },
  {
    title: 'UT Austin Autonomous Robotics Lab — Semantic Mapping System',
    period: '2023',
    description:
      'Constructed a semantic mapping system producing correctly segmented images from phrase queries associating different objects. Leveraged and enhanced CLIP transformers and Meta SAM to produce image segments, then fine-tuned the system on hundreds of real-time samples.',
    paper: undefined,
    github: undefined,
  },
]
