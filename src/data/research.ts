export interface Research {
  title: string
  description: string
  github?: string
  paper?: string
  image?: string
}

export const research: Research[] = [
  {
    title: 'Parameterized Synthetic Text Generation with SimpleStories',
    description:
      'Contributed to a synthetic dataset of grammatically correct, syntactically and semantically diverse short stories — accepted at NeurIPS dataset track 2025. Ran evaluations on hundreds of thousands of stories measuring lexical text diversity via compression ratio, Self-BLEU, and n-gram diversity.',
    paper: 'https://arxiv.org/html/2504.09184v2',
    github: 'TODO',
  },
  {
    title: 'EVO-LRP: Evolutionary Optimization of Layerwise Relevance Propagation',
    description:
      'Original paradigm applying Evolutionary Algorithms to tune LRP hyperparameters, improving interpretability of image classification. Ran experiments on ImageNet 2012 to improve quantitative XAI metric evaluations while enhancing qualitative attribution heatmap visualizations.',
    paper: 'https://arxiv.org/abs/2509.23585',
    github: 'TODO',
  },
  {
    title: 'Explainable Schizophrenia Classification from rs-fMRI using SwiFT and TransLRP',
    description:
      'Proposed a novel optimization algorithm for Transformer-Layerwise Relevance Propagation using particle swarm, beating state-of-the-art XAI metrics. Pre-processed hundreds of brain-slice fMRI scans and modified a 4-D fMRI Transformer to produce interpretable schizophrenia diagnoses.',
    paper: 'https://www.mdpi.com/1999-4893/18/11/701',
    github: 'TODO',
  },
  {
    title: 'UT Austin Autonomous Robotics Lab — Semantic Mapping System',
    description:
      'Constructed a semantic mapping system producing correctly segmented images from phrase queries associating different objects. Leveraged and enhanced CLIP transformers and Meta SAM to produce image segments, then fine-tuned the system on hundreds of real-time samples.',
    github: 'TODO',
  },
]
