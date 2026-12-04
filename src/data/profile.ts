export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  org: string;
  year: string;
  category: 'manipulation' | 'perception' | 'systems';
  badge: string;
  ctaLabel: string;
  videoCover?: string;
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

export interface SignalProjectRef {
  slug: string;
  org: string;
  outcome: string;
  metric: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface CoreSignalItem {
  id: string;
  icon: 'flywheel' | 'hand' | 'vla' | 'edge' | 'software';
  kicker: string;
  title: string;
  metric: string;
  desc: string;
  orgs: string[];
  filterCategory: 'manipulation' | 'perception' | 'systems';
  projects: SignalProjectRef[];
}

export const CORE_SIGNALS: CoreSignalItem[] = [
  {
    id: 'data-training',
    icon: 'flywheel',
    kicker: '01 · DATA & TRAINING INFRA',
    title: 'Data Flywheels & Distributed Training',
    metric: '280 GPUs · 250.2M+',
    desc: 'Closed-loop synthetic data engines, reward-shaped Isaac RL, analytical tactile pipelines, and multi-node GPU training infrastructure.',
    orgs: ['RoboScience', 'NTU PINE Lab'],
    filterCategory: 'manipulation',
    projects: [
      {
        slug: 'data-flywheel',
        org: 'RoboScience',
        metric: '250.2M+ · 280 GPUs',
        outcome: 'Upgraded Isaac PPO (3× faster) and built a 0-to-1 antipodal + cuRobo tiny-object engine (≥1 cm³) on a 35-node scheduler.',
      },
      {
        slug: 'sharpa-real2sim',
        org: 'NTU PINE Lab',
        metric: '612 CUDA Envs · 240 Hz',
        outcome: 'Built a Real2Sim USD workcell, 612-env CUDA analytical Tacmap perturbation pipeline, and dual-RL + cuRobo synthetic demo engine.',
      },
    ],
  },
  {
    id: 'dexterous-manipulation',
    icon: 'hand',
    kicker: '02 · MANIPULATION ALGORITHMS',
    title: 'Cross-Embodiment Dexterous Manipulation',
    metric: '12 Hands · 89% Real',
    desc: 'Unified SE(3) graph diffusion across diverse hand morphologies, training-free test-time conditioning, and sim-to-real contact control.',
    orgs: ['RoboScience', 'NTU PINE Lab'],
    filterCategory: 'manipulation',
    projects: [
      {
        slug: 'cross-embodiment-diffusion',
        org: 'RoboScience',
        metric: '200M · 89% Real',
        outcome: 'Scaled unified SE(3) graph diffusion across 12 hands with training-free DDIM palm-normal + yaw guidance and single-view alignment.',
      },
      {
        slug: 'sharpa-real2sim',
        org: 'NTU PINE Lab',
        metric: '22-DoF · 7/10 Rand',
        outcome: 'Modeled UR5e + 22-DoF SharpaWave contact dynamics and verified randomized test-tube pick-to-plug insertion in Isaac Lab.',
      },
    ],
  },
  {
    id: 'vla-world-models',
    icon: 'vla',
    kicker: '03 · FOUNDATION POLICIES',
    title: 'Vision-Language-Action & World Models',
    metric: '6B VLA · World Models',
    desc: 'Full 6B VLA fine-tuning on real hardware, depth-aware world-model fusion, FSDP2 training, and frozen video-model latent retrieval.',
    orgs: ['Embodio-NTU', 'Open Source'],
    filterCategory: 'manipulation',
    projects: [
      {
        slug: 'prism-lingbot',
        org: 'Embodio-NTU',
        metric: '+17 pp Rand · Real 6B',
        outcome: 'Fused LingBot VLA 2 with a depth-aware world model (80.8% overall) and fine-tuned 6B VLA policies on bimanual and SO-101 hardware.',
      },
      {
        slug: 'recap-cosmos',
        org: 'Open Source · Cosmos',
        metric: '37.6K-D VAE · 48 Tests',
        outcome: 'Built process-isolated Qwen3-VL and native Wan2.1 VAE latent retrieval upstream of frozen NVIDIA Cosmos-Predict2.5.',
      },
    ],
  },
  {
    id: 'edge-perception',
    icon: 'edge',
    kicker: '04 · ON-DEVICE ROBOTICS',
    title: 'Edge Deployment & Perception Systems',
    metric: '100% Edge · Jetson Orin',
    desc: 'Resource-budgeted on-device VLM + RGB-D + ROS 2 stacks on Jetson Orin, open-set multispectral OOD detection, and sparse-view perception.',
    orgs: ['Delta–NTU Lab', 'NTU Forest Recovery'],
    filterCategory: 'perception',
    projects: [
      {
        slug: 'delta-inspection',
        org: 'Delta–NTU Lab',
        metric: '~97% Det · 27.6% RAM',
        outcome: 'Shipped a 100% local OWLv2 + Orbbec RGB-D + Nav2 + Gemma 3 patrol stack on Jetson Orin validated across ~70 campus trials.',
      },
      {
        slug: 'ureca-ood',
        org: 'NTU Forest Recovery',
        metric: '84% OOD · 0.9271 AUC',
        outcome: 'Built a Wasserstein-regularized 9-stat CLIP + ProtoNet ensemble cutting ID/OOD overlap 20–25% on 8-band Singapore UAV imagery.',
      },
      {
        slug: 'coil20-sparse-view',
        org: 'Technical Study',
        metric: '95.43% @ 8 Views',
        outcome: 'Diagnosed 1,500× within-class eigenspectrum collapse and verified PCA-subspace ERE parity to 5×10⁻¹⁵ from scratch in NumPy/SciPy.',
      },
    ],
  },
  {
    id: 'software-agentic',
    icon: 'software',
    kicker: '05 · SOFTWARE & AGENTIC SYSTEMS',
    title: 'Full-Stack Software & Agentic Workflows',
    metric: 'Shipped Apps · VLM Agents',
    desc: 'Live web tools, LAN streaming FastAPI backends, agentic VLM routing pipelines, and cryptographically auditable evaluation frameworks.',
    orgs: ['UIUC ECE', 'NTU Community', 'Open Source'],
    filterCategory: 'systems',
    projects: [
      {
        slug: 'ntu-planner',
        org: 'Live Web App · NTU',
        metric: 'ntu-planner.com',
        outcome: 'Built and shipped a constraint-based NTU STARS timetable scheduler with live course-vacancy monitoring that skips full indexes.',
        externalUrl: 'https://ntu-planner.com/',
        externalLabel: 'Live app ↗',
      },
      {
        slug: 'portable-film-digitizer',
        org: 'UIUC ECE · Open Source',
        metric: 'FastAPI · 29 Agent Tests',
        outcome: 'Engineered a LAN streaming FastAPI + agentic VLM router backend paired with a 10-stage 12-bit Bayer RAW model and STM32/Pi hardware.',
      },
      {
        slug: 'recap-cosmos',
        org: 'Open Source',
        metric: 'SHA-256 · 38/38 Parity',
        outcome: 'Designed process-isolated JSON-lines VLM workers, SHA-256 index provenance, and 48 automated pytest checks.',
      },
    ],
  },
];

export interface CommunityProofItem {
  org: string;
  role: string;
  detail: string;
  proofLabel?: string;
  proofHref?: string;
}

export interface ExperienceItem {
  brand: 'roboscience' | 'delta' | 'ntu' | 'uiuc';
  org: string;
  role: string;
  dept: string;
  period: string;
  orgUrl: string;
  orgUrlLabel: string;
  bullets: string[];
  communityProofs?: CommunityProofItem[];
}

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    brand: 'roboscience',
    org: 'RoboScience',
    role: 'Algorithm Intern · Manipulation Foundation Models',
    dept: 'Foundation Intelligence Dept · Supervised by Prof. Lin Shao',
    period: 'May 2026 – Present',
    orgUrl: 'https://www.robosci.com/',
    orgUrlLabel: 'robosci.com ↗',
    bullets: [
      'Owned the closed loop from 280-GPU Isaac RL & 0-to-1 antipodal tiny-object synthesis (250.2M+ grasps, down to 1 cm³) to unified 200M cross-embodiment SE(3) graph diffusion training.',
      'Delivered an 89% mean real-world grasp success checkpoint across 12 embodiments and implemented training-free DDIM palm-normal & yaw conditioned inference for real-robot deployment.',
    ],
  },
  {
    brand: 'delta',
    org: "Delta Electronics Int'l (Singapore)",
    role: 'Robotics Intern · Delta–NTU Corporate Lab',
    dept: 'Machine Learning & Perception · Edge Robotics',
    period: 'Jun 2025 – Jan 2026',
    orgUrl: 'https://www.delta-singapore.com/en-SG/index',
    orgUrlLabel: 'delta-singapore.com ↗',
    bullets: [
      'Independently delivered a 100% on-device ROS 2 + OWLv2 + RGB-D + Nav2 + Gemma 3 inspection stack running locally on NVIDIA Jetson Orin.',
      'Validated across ~70 indoor/outdoor NTU campus patrol trials (~97% detection, ~83% approach) and built the Gazebo Ranger Mini sim-to-real testbed.',
    ],
  },
  {
    brand: 'ntu',
    org: 'Nanyang Technological University (NTU)',
    role: 'B.Eng. Electrical & Electronic Engineering',
    dept: 'Singapore · Robotics Research & Campus Tech Community',
    period: '2023 – 2027',
    orgUrl: 'https://www.ntu.edu.sg/',
    orgUrlLabel: 'ntu.edu.sg ↗',
    bullets: [
      'Undergraduate researcher across NTU robotics & perception groups (PINE Lab, URECA, Embodio-NTU) and active builder in student-led engineering communities.',
    ],
    communityProofs: [
      {
        org: 'MLDA@EEE',
        role: 'Academics Subcommittee',
        detail: 'Organized & taught LEARNOVA Workshop 4/7 — hands-on PyTorch & NLP for NTU students.',
        proofLabel: 'MLDA@EEE ↗',
        proofHref: 'https://github.com/MLDA-NTU',
      },
      {
        org: 'Garage@EEE',
        role: 'Committee Workshop',
        detail: 'Published hands-on Git & GitHub onboarding sandbox mentoring incoming EEE freshmen.',
        proofLabel: 'Workshop Repo ↗',
        proofHref: 'https://github.com/ForthgoerGa/skills-introduction-to-github',
      },
      {
        org: 'NTU Chinese Debate & 2025 Tea Exhibition',
        role: 'Official Debater · Fundraising Committee',
        detail:
          '2nd Prize at the 10th CDPA Debate Championship; raised ~S$16,000 (5× target) for the 2025 NTU Chinese Tea Exhibition.',
      },
    ],
  },
  {
    brand: 'uiuc',
    org: 'University of Illinois Urbana-Champaign (UIUC)',
    role: 'Visiting Exchange Student · Department of ECE',
    dept: 'The Grainger College of Engineering · Urbana, IL',
    period: 'Spring 2026',
    orgUrl: 'https://ece.illinois.edu/',
    orgUrlLabel: 'ece.illinois.edu ↗',
    bullets: [
      'Completed an engineering exchange in UIUC ECE, designing and building an end-to-end hardware-to-RAW macro film digitizer with custom high-CRI lighting, STM32 motion control, and GPU stitching.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'data-flywheel',
    title: 'Building a 250M-Grasp Data Flywheel: PPO Reward Shaping & Tiny-Object Synthesis',
    shortTitle: '250M-Grasp Data Flywheel',
    org: 'RoboScience · Data Infrastructure',
    year: '2026',
    category: 'manipulation',
    badge: 'Engineering Blog · 280 GPUs',
    ctaLabel: 'Read engineering blog →',
    videoCover: '/videos/roboscience-production-flywheel-reel.mp4',
    image: '/images/roboscience-production-grid.png',
    summary:
      'Upgraded Isaac PPO with friction-cone reward shaping (3× faster, <0.2 → >0.5) and built a 0-to-1 antipodal + cuRobo tiny-object engine (10.63M+ grasps down to 1 cm³) across 280 GPUs.',
    metrics: ['280 GPUs · 250.2M+', 'PPO >10M → ~3M Steps', '10.63M+ Tiny (1 cm³)', '0.00 mm Tripod IK'],
    tags: ['RL Reward Shaping', 'Isaac Gym', 'cuRobo IK', 'Antipodal Grasp', '280-GPU Scheduler', 'Zarr'],
    links: [],
  },
  {
    slug: 'cross-embodiment-diffusion',
    title: 'One Graph Diffusion Policy for Twelve Robotic Hands',
    shortTitle: 'Cross-Embodiment Diffusion',
    org: 'RoboScience · T(R,O) Production Line',
    year: '2026',
    category: 'manipulation',
    badge: 'Technical Report · 12 Hands',
    ctaLabel: 'Read technical report →',
    videoCover: '/videos/tro-clutter-grasp.mp4',
    image: '/images/tro-real-lift.jpg',
    summary:
      'Scaled a unified 200M SE(3) graph diffusion policy across 12 hands (89% real-world) and added training-free DDIM palm-normal + yaw guidance for deployment.',
    metrics: ['12 Hands · 200M', '89% Mean Real-World', '72.6 mm → 6.2 mm Gap', 'Training-Free DDIM'],
    tags: ['SE(3) Graph Diffusion', 'DDIM Conditioning', 'PyRoKi IK', 'Single-View Point Clouds', 'Viser', 'PyTorch'],
    links: [],
  },
  {
    slug: 'prism-lingbot',
    title: 'PrismLingBot: 12-Day Competition Engineering for the LingBot Challenge',
    shortTitle: 'PrismLingBot (LingBot Challenge)',
    org: 'Embodio-NTU · LingBot Embodied AI Competition',
    year: '2026',
    category: 'manipulation',
    badge: 'Competition Report · Open Source',
    ctaLabel: 'Read competition report →',
    videoCover: '/videos/lingbot-real-hardware-demo.mp4',
    image: '/images/lingbot-real-demo-poster.png',
    summary:
      'Under clean-only rules and a 12-day deadline, fused LingBot VLA 2 into PrismWAM-Star (+17 pp randomized, 80.8% overall) alongside a 10,000-ep compliant fallback and real-robot pilot.',
    metrics: ['92.4% Clean · 69.2% Rand', '+17.0 pp vs Standalone', '905 Fusion Updates', 'Dual-Track Package'],
    tags: ['VLA + World Model', 'Competition Systems', 'Matched-Seed Eval', 'FSDP2', 'RTC Smoothing', 'PyTorch'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/Embodio-NTU/LingBot-VLA-2-challenge' },
    ],
  },
  {
    slug: 'delta-inspection',
    title: 'Edge-Device VLM & ROS 2 Autonomy on NVIDIA Jetson Orin',
    shortTitle: 'Edge VLM & ROS 2 on Orin',
    org: 'Delta–NTU Corporate Lab',
    year: '2025 – 2026',
    category: 'perception',
    badge: 'Field Report · Jetson Orin',
    ctaLabel: 'Read field report →',
    image: '/images/delta-cover.png',
    summary:
      'Shipped a 100% on-device OWLv2 + Orbbec Femto Bolt + Nav2 + local Gemma 3 patrol stack on Jetson Orin (~97% detection, ~83% approach across ~70 campus trials).',
    metrics: ['~97% Field Detection', '~83% Approach Success', '27.6% Orin RAM (0.81 s)', '~70 Campus Trials'],
    tags: ['ROS 2 Humble', 'NVIDIA Jetson Orin', 'Nav2', 'OWLv2', 'Gemma 3', 'Orbbec RGB-D', 'Gazebo'],
    links: [],
  },
  {
    slug: 'portable-film-digitizer',
    title: 'Portable Automated Macro-Stitching Film Digitizer',
    shortTitle: 'Macro-Stitching Film Digitizer',
    org: 'Computational Imaging · Hardware + Physical RAW',
    year: '2026',
    category: 'systems',
    badge: 'Hardware + RAW · Open Source',
    ctaLabel: 'Read technical essay →',
    image: '/images/film-hero-bench.jpg',
    summary:
      'Sub-$160 automated 4×4 macro-stitching scanner (<0.1 mm homing, <5 px seams) pairing a 10-stage 12-bit Bayer-RAW physical model with a LAN streaming VLM backend.',
    metrics: ['4104×3447 4K Scans', '<0.1 mm / <5 px Seam', '10-Stage 12-Bit RAW', '$158.11 BOM · 0 Drops'],
    tags: ['Computational Imaging', '12-Bit Bayer RAW', 'FastAPI Streaming', 'VLM Agents', 'STM32 + Raspberry Pi'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/Portable-film-digitizer' },
    ],
  },
  {
    slug: 'ntu-planner',
    title: 'NTU-Planner: Constraint-Based STARS Timetable Scheduler & Vacancy Tracker',
    shortTitle: 'NTU-Planner (Live Web App)',
    org: 'Independent · Full-Stack Web Product',
    year: '2025 – 2026',
    category: 'systems',
    badge: 'Live Web App · Software',
    ctaLabel: 'Read product note →',
    image: '/images/ntu-planner-proof.jpg',
    imageContain: true,
    summary:
      'Live NTU STARS timetable planner combining constraint-based schedule generation (free days, no early classes, index locking) with real-time vacancy checks that skip full indexes automatically.',
    metrics: ['Live · ntu-planner.com', 'Constraint Scheduler', 'Live Vacancy Filter', 'Multi-Plan Manager'],
    tags: ['Full-Stack Web', 'Constraint Solving', 'Live Vacancy Sync', 'Timetable UX', 'NTU STARS'],
    links: [
      { label: 'Visit ntu-planner.com ↗', url: 'https://ntu-planner.com/' },
    ],
  },
  {
    slug: 'recap-cosmos',
    title: 'Visual & World-Model Latent Retrieval Harness for ReCAP-Cosmos-Policy',
    shortTitle: 'ReCAP Retrieval & Eval Harness',
    org: 'Open-Source Research Systems · NVIDIA Cosmos',
    year: '2026',
    category: 'manipulation',
    badge: 'ML Infra · Open Source',
    ctaLabel: 'Read systems report →',
    image: '/images/recap-architecture.png',
    imageContain: true,
    summary:
      'Process-isolated Qwen3-VL & native Wan2.1 VAE latent retrieval harness on Cosmos-Predict2.5 with SHA-256 provenance, 38/38 byte-exact parity, and 48 automated tests.',
    metrics: ['10+ Retrieval Strategies', '48 Tests · SHA-256', '37,632-D Wan2.1 VAE', '38/38 Byte-Exact Parity'],
    tags: ['ML Infra', 'Eval Harness', 'Qwen3-VL', 'Wan2.1 VAE', 'Cosmos-Predict2.5', 'Pytest'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/ReCAP-Cosmos-Policy' },
    ],
  },
  {
    slug: 'sharpa-real2sim',
    title: 'SharpaWave Real2Sim Workcell & 612-Env Tactile Data Pipeline',
    shortTitle: 'SharpaWave Real2Sim & Tacmap',
    org: 'NTU PINE Lab · Simulation & Tactile Infrastructure',
    year: '2026',
    category: 'manipulation',
    badge: 'Real2Sim · 612 CUDA Envs',
    ctaLabel: 'Read technical report →',
    videoCover: '/videos/sharpa-random-resets.mp4',
    image: '/images/sharpa-random-resets-poster.jpg',
    summary:
      'Contact-faithful UR5e + 22-DoF SharpaWave Isaac Lab digital twin paired with a CUDA-vectorized 240×240×3 analytical Tacmap perturbation dataset pipeline (612 parallel envs).',
    metrics: ['22-DoF Sharpa + UR5e', '612 Parallel CUDA Envs', '240 Hz + 240² Tacmap', '94% / 86.5% Sim Teachers'],
    tags: ['Real2Sim', 'Isaac Sim / Lab', '22-DoF SharpaWave', 'Tactile Sensing', 'CUDA', 'USD'],
    links: [],
  },
  {
    slug: 'ureca-ood',
    title: 'Few-Shot Open-Set Rainforest Canopy Detection (CLIP + ProtoNet)',
    shortTitle: 'Few-Shot OOD UAV Detection',
    org: 'NTU Forest Recovery · Applied Research',
    year: '2024 – 2025',
    category: 'perception',
    badge: 'Applied Research · Open Source',
    ctaLabel: 'Read research note →',
    image: '/images/ureca-ensemble-summary.png',
    imageContain: true,
    summary:
      'Cut ID/OOD cosine-similarity overlap 20–25% vs. naive multi-view averaging on 8-band Singapore UAV imagery using a Wasserstein-regularized 9-statistic ensemble (84% OOD, AUC 0.9271).',
    metrics: ['84% OOD (from 66%)', 'ROC AUC 0.9271', '8-Band Singapore UAV', '20–25% Lower Overlap'],
    tags: ['CLIP ViT-B/32', 'Prototypical Networks', 'OOD Detection', 'Wasserstein Loss', 'Multispectral UAV'],
    links: [
      {
        label: 'GitHub Repository ↗',
        url: 'https://github.com/ForthgoerGa/Prototypical-Network-Based-Out-of-Distribution-Species-Detection-for-Rainforest',
      },
    ],
  },
  {
    slug: 'coil20-sparse-view',
    title: 'Sparse-View Subspace Learning & Small-Sample Singularity Analysis',
    shortTitle: 'Sparse-View Subspace Study',
    org: 'Technical Study · Numerical Linear Algebra',
    year: '2026',
    category: 'perception',
    badge: 'Technical Study · Open Source',
    ctaLabel: 'Read Distill-style study →',
    image: '/images/coil20-acc-vs-dim.png',
    imageContain: true,
    summary:
      'From-scratch NumPy/SciPy study diagnosing a 1,500× within-class eigenspectrum collapse in textbook Fisherface and verifying subspace ERE equivalence to 5×10⁻¹⁵.',
    metrics: ['95.43% @ 8 Views (CV-LDA)', '87.74% @ 3 Views (ERE)', '5×10⁻¹⁵ Subspace Parity', 'r = −0.69 Symmetry'],
    tags: ['NumPy / SciPy', 'PCA', 'Fisherface (LDA)', 'ERE', 'Numerical Linear Algebra'],
    links: [
      {
        label: 'GitHub Repository ↗',
        url: 'https://github.com/ForthgoerGa/COIL-20-sparse-view-object-classification-IE4476',
      },
    ],
  },
];
