export interface ProjectItem {
  id: string;
  title: string;
  org: string;
  year: string;
  category: 'manipulation' | 'perception' | 'systems';
  badge: string;
  featured: boolean;
  image?: string;
  imageContain?: boolean;
  summary: string;
  metrics: string[];
  tags: string[];
  links: { label: string; url: string }[];
}

export const SITE = {
  name: 'Yuhong Chen',
  handle: 'ForthgoerGa',
  url: 'https://yuhongchen-leo.github.io',
  title: 'Yuhong Chen (ForthgoerGa) — Embodied AI & Robotics',
  email: 'chenoae@outlook.com',
  github: 'https://github.com/ForthgoerGa',
  linkedin: 'https://www.linkedin.com/in/leoyuhong',
  location: 'Singapore',
};

export const BACKGROUND_TAGS = [
  { label: 'NTU Undergraduate', accent: true },
  { label: 'UIUC ECE', accent: false },
  { label: 'RoboScience', accent: false },
  { label: 'Embodied AI & Robotics', accent: false },
];

export const TRUST_HIGHLIGHTS = [
  {
    value: '280 GPUs · 250M+',
    label: 'Distributed grasp synthesis flywheel across 35 nodes',
  },
  {
    value: '12 Hands · 89%',
    label: 'Unified 200M cross-embodiment dexterous grasp policy on real robots',
  },
  {
    value: '80.8% · 50 Tasks',
    label: 'PrismLingBot (LingBot VLA 2 + PrismWAM) on RoboTwin 2 (92.4% clean)',
  },
  {
    value: '~97% · On-Device',
    label: 'ROS 2 + VLM inspection stack deployed on Jetson Orin (~70 field trials)',
  },
];

export const EXPERIENCE = [
  {
    org: 'RoboScience',
    role: 'Algorithm Intern · Manipulation Foundation Models',
    period: 'May 2026 – Present',
    summary:
      'Owned closed-loop training of a unified 200M cross-embodiment dexterous grasp model (12 hands, 89% real-world success) and built the 35-node / 280-GPU distributed PPO & kinematic data flywheel (250M+ grasps, including 10.6M+ tiny-object grasps down to 1 cm³).',
  },
  {
    org: 'Delta–NTU Corporate Lab',
    role: 'Robotics Intern · Perception & Mobile Autonomy',
    period: 'Jun 2025 – Jan 2026',
    summary:
      'Shipped a fully on-device ROS 2 + VLM inspection stack (OWLv2, RGB-D localization, Nav2, Gemma 3 VLM-as-a-judge) on Jetson Orin aboard a Ranger Mini patrol robot across ~70 indoor/outdoor field trials.',
  },
  {
    org: 'NTU Singapore · UIUC ECE',
    role: 'Undergraduate Researcher',
    period: '2023 – Present',
    summary:
      'Led RoboTwin 2 VLA–world-model integration (Embodio-NTU), published few-shot OOD rainforest canopy detection research (NTU URECA), and built embedded hardware + agentic imaging systems.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cross-embodiment-grasp',
    title: 'Unified Cross-Embodiment Dexterous Grasping & 280-GPU Data Flywheel',
    org: 'RoboScience',
    year: '2026',
    category: 'manipulation',
    badge: 'Foundation Model · Real Robot',
    featured: true,
    image: '/images/roboscience-hero.png',
    summary:
      'Unified 200M-parameter Graph Transformer Diffusion Policy covering 12 embodiments (11 dexterous hands + 1 gripper) at 89% mean real-world grasp success, powered by a 35-node / 280-GPU distributed PPO and cuRobo/Isaac Sim data generation flywheel.',
    metrics: ['12 Embodiments', '200M Unified Policy', '89% Real-World', '250M+ Grasps'],
    tags: ['Graph Diffusion', 'PPO', 'Isaac Sim', 'cuRobo', 'Distributed GPU'],
    links: [],
  },
  {
    id: 'prism-lingbot',
    title: 'PrismLingBot — LingBot VLA 2 + PrismWAM Integration',
    org: 'Embodio-NTU',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · RoboTwin 2',
    featured: true,
    image: '/images/lingbot-results.png',
    imageContain: true,
    summary:
      'Integrated LingBot VLA 2 visual-language prefixes into PrismWAM-Star’s three-stream world model via a gated rank-8 fusion adapter across 50 bimanual RoboTwin 2 tasks, with V6/V7 visual augmentation and PiGDM real-time chunking.',
    metrics: ['92.4% Clean (462/500)', '69.2% Randomized', '80.8% Overall · 50 Tasks'],
    tags: ['VLA', 'World Models', 'RoboTwin 2', 'FSDP2', 'PyTorch'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/Embodio-NTU/LingBot-VLA-2-challenge' },
    ],
  },
  {
    id: 'delta-inspection',
    title: 'On-Device VLM + ROS 2 Autonomous Field Inspection',
    org: 'Delta–NTU Corporate Lab',
    year: '2025 – 2026',
    category: 'perception',
    badge: 'Real-Robot Deployment',
    featured: true,
    image: '/images/delta-robot.jpg',
    summary:
      'End-to-end edge inspection stack (OWLv2 → RGB-D pinhole localization → Nav2 stand-off approach → multi-view Gemma 3 VLM-as-a-judge) running 100% locally on NVIDIA Jetson Orin aboard a Ranger Mini patrol robot.',
    metrics: ['~97% Detection', '~83% Approach', '~70 Field Trials', 'Jetson Orin'],
    tags: ['ROS 2', 'Nav2', 'Jetson Orin', 'OWLv2', 'Gemma 3', 'Gazebo'],
    links: [],
  },
  {
    id: 'recap-cosmos',
    title: 'ReCAP-Cosmos-Policy: Multimodal Visual & Latent Retrieval',
    org: 'Open-Source Extension',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · Retrieval Policy',
    featured: true,
    image: '/images/recap-architecture.png',
    imageContain: true,
    summary:
      'Extended ReCAP on PushT with process-isolated Qwen3-VL-Embedding-2B/8B dense & two-stage reranking, visual + RBF-state late fusion, and frozen Wan 2.1 VAE image/video latent retrieval with 30+ ablation configs and 8 automated test suites.',
    metrics: ['Qwen3-VL 2B/8B', 'Wan 2.1 VAE Latents', '30+ Ablation Configs'],
    tags: ['Retrieval Policy', 'Qwen3-VL', 'Wan VAE', 'Cosmos Policy', 'PyTorch'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/ReCAP-Cosmos-Policy' },
    ],
  },
  {
    id: 'ureca-ood',
    title: 'Few-Shot OOD Rainforest Species Detection (CLIP + ProtoNet)',
    org: 'NTU URECA',
    year: '2024 – 2025',
    category: 'perception',
    badge: 'Open Source · Research Paper',
    featured: true,
    image: '/images/ureca-pipeline.png',
    imageContain: true,
    summary:
      'CLIP ViT-B/32 + Prototypical Network pipeline for few-shot canopy classification and OOD detection on 8-band multispectral UAV imagery across Singapore rainforest sites, with sampled-mean and learned ensemble overlap reduction.',
    metrics: ['84% OOD Accuracy (+20%)', 'ROC AUC 0.9271', '8-Band UAV Imagery'],
    tags: ['CLIP ViT', 'Prototypical Networks', 'Few-Shot', 'OOD Detection', 'PyTorch'],
    links: [
      {
        label: 'GitHub Repository ↗',
        url: 'https://github.com/ForthgoerGa/Prototypical-Network-Based-Out-of-Distribution-Species-Detection-for-Rainforest',
      },
    ],
  },
  {
    id: 'portable-film-digitizer',
    title: 'Portable Multi-Format Film Digitization System',
    org: 'UIUC ECE · Hardware & Agentic CV',
    year: '2026',
    category: 'systems',
    badge: 'Open Source · 5 Stars',
    featured: true,
    image: '/images/film-digitizer-diagram.png',
    imageContain: true,
    summary:
      'Battery-powered portable film scanner (Raspberry Pi 4 + STM32 + Pi HQ Camera + NEMA 17 motion) supporting 35mm, 120, and Instax formats with Wi-Fi streaming and an agentic cloud post-processing workflow.',
    metrics: ['35mm / 120 / Instax', 'STM32 + Pi 4', 'Agentic Post-Processing'],
    tags: ['Embedded C', 'Hardware/PCB', 'Computer Vision', 'Agentic Workflow'],
    links: [{ label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/Portable-film-digitizer' }],
  },
  {
    id: 'coil20-sparse-view',
    title: 'Sparse-View Object Recognition on COIL-20',
    org: 'Computer Vision Study',
    year: '2026',
    category: 'perception',
    badge: 'Open Source · From Scratch',
    featured: false,
    image: '/images/coil20-protocol.png',
    imageContain: true,
    summary:
      'From-scratch NumPy/SciPy empirical study comparing PCA, Fisherface (PCA+LDA), and Eigenfeature Regularisation (ERE) across sparse object viewpoints.',
    metrics: ['From-Scratch NumPy/SciPy', '20 Random Splits', 'CV Dim Selection'],
    tags: ['PCA', 'Fisherface', 'Eigenfeature Regularisation', 'NumPy', 'SciPy'],
    links: [
      {
        label: 'GitHub Repository ↗',
        url: 'https://github.com/ForthgoerGa/COIL-20-sparse-view-object-classification-IE4476',
      },
    ],
  },
];

export const PUBLICATIONS = [
  {
    venue: 'NTU URECA Research Paper · 2025',
    title: 'Prototypical-Network-Based Out-of-Distribution Species Detection for Rainforest',
    authors: 'Yuhong Chen · supervised by Dr. Ji-Jon Sit',
    note: 'Few-shot OOD tree-species detection from 8-band multispectral UAV imagery using CLIP ViT-B/32, sampled-mean multi-view scoring, and learned ensemble overlap reduction (84% OOD accuracy, ROC AUC 0.9271).',
    code: 'https://github.com/ForthgoerGa/Prototypical-Network-Based-Out-of-Distribution-Species-Detection-for-Rainforest',
  },
];
