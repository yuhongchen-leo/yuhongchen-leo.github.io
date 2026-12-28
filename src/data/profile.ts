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
  tone: 'teal' | 'orange' | 'indigo' | 'blue' | 'rose';
  icon: 'flywheel' | 'hand' | 'vla' | 'edge' | 'software';
  title: string;
  metric: string;
  desc: string;
  orgs: string[];
  projects: SignalProjectRef[];
}

export const CORE_SIGNALS: CoreSignalItem[] = [
  {
    id: 'data-training',
    tone: 'teal',
    icon: 'flywheel',
    title: 'Data Flywheels & Distributed Training',
    metric: '250M+ Samples · ~300 GPUs',
    desc: 'Closed-loop RL & analytic grasp engines, tactile sim pipelines, and multi-node GPU training.',
    orgs: ['RoboScience', 'NTU PINE Lab'],
    projects: [
      {
        slug: 'data-flywheel',
        org: 'RoboScience',
        metric: '250M+ Grasp Samples',
        outcome: '3× faster reward-shaped Isaac PPO and a 1 cm³ antipodal/cuRobo engine across hundreds of GPUs.',
      },
      {
        slug: 'sharpa-real2sim',
        org: 'NTU PINE Lab',
        metric: '612 CUDA Envs',
        outcome: 'Real2Sim USD workcell with a 612-env CUDA analytical Tacmap and dual-RL demo pipeline.',
      },
    ],
  },
  {
    id: 'dexterous-manipulation',
    tone: 'orange',
    icon: 'hand',
    title: 'Cross-Embodiment Dexterous Manipulation',
    metric: '12 Embodiments · 89% Real',
    desc: 'Unified SE(3) graph diffusion across 12 embodiments, test-time conditioning, and sim-to-real control.',
    orgs: ['RoboScience', 'NTU PINE Lab'],
    projects: [
      {
        slug: 'cross-embodiment-diffusion',
        org: 'RoboScience',
        metric: '200M · 89% Real',
        outcome: 'Unified 12-embodiment SE(3) graph diffusion with training-free DDIM palm-normal and yaw guidance.',
      },
      {
        slug: 'sharpa-real2sim',
        org: 'NTU PINE Lab',
        metric: '22-DoF · 7/10 Rand',
        outcome: 'UR5e + 22-DoF SharpaWave digital twin verified on randomized test-tube pick-and-plug.',
      },
    ],
  },
  {
    id: 'vla-world-models',
    tone: 'indigo',
    icon: 'vla',
    title: 'Vision-Language-Action & World Models',
    metric: '6B VLA · World Models',
    desc: '6B VLA real-robot fine-tuning, depth-aware world-model fusion, and video latent retrieval.',
    orgs: ['Embodio-NTU', 'Open Source'],
    projects: [
      {
        slug: 'prism-lingbot',
        org: 'Embodio-NTU',
        metric: '6B VLA · +17 pp Rand',
        outcome: 'LingBot-VLA-2.0 real-hardware fine-tuning alongside depth-aware world-model fusion.',
      },
      {
        slug: 'recap-cosmos',
        org: 'NVIDIA Cosmos',
        metric: '37.6K-D VAE · 48 Tests',
        outcome: 'Process-isolated Qwen3-VL and frozen Wan2.1 VAE latent retrieval for Cosmos-Predict2.5.',
      },
    ],
  },
  {
    id: 'edge-perception',
    tone: 'blue',
    icon: 'edge',
    title: 'Edge Deployment & Perception Systems',
    metric: '100% Edge · Jetson Orin',
    desc: 'On-device VLM + RGB-D + ROS 2 patrol autonomy, multispectral OOD, and sparse-view recognition.',
    orgs: ['Delta–NTU Lab', 'NTU Forest Recovery'],
    projects: [
      {
        slug: 'delta-inspection',
        org: 'Delta–NTU Lab',
        metric: '~97% Det · 27.6% RAM',
        outcome: '100% on-device OWLv2 + RGB-D + Nav2 + Gemma 3 stack validated across ~70 campus trials.',
      },
      {
        slug: 'ureca-ood',
        org: 'NTU Forest Recovery',
        metric: '84% OOD · 0.927 AUC',
        outcome: 'Wasserstein-regularized CLIP + ProtoNet ensemble on 8-band Singapore rainforest UAV imagery.',
      },
      {
        slug: 'coil20-sparse-view',
        org: 'Technical Study',
        metric: '95.43% @ 8 Views',
        outcome: 'From-scratch NumPy/SciPy analysis of Fisherface singularity and subspace ERE parity.',
      },
    ],
  },
  {
    id: 'software-agentic',
    tone: 'rose',
    icon: 'software',
    title: 'Full-Stack Software & Agentic Workflows',
    metric: 'Live App · VLM Agents',
    desc: 'Production web products, LAN streaming FastAPI + VLM routing agents, and auditable ML tooling.',
    orgs: ['UIUC ECE', 'NTU Community', 'Open Source'],
    projects: [
      {
        slug: 'ntu-planner',
        org: 'Live Product',
        metric: 'ntu-planner.com',
        outcome: 'Constraint-based NTU STARS timetable scheduler with live full-index vacancy filtering.',
        externalUrl: 'https://ntu-planner.com/',
        externalLabel: 'Live ↗',
      },
      {
        slug: 'portable-film-digitizer',
        org: 'UIUC ECE',
        metric: 'FastAPI · 29 Agent Tests',
        outcome: 'LAN streaming FastAPI + VLM routing backend paired with 12-bit RAW and STM32/Pi control.',
      },
      {
        slug: 'recap-cosmos',
        org: 'Open Source',
        metric: 'SHA-256 · 38/38 Parity',
        outcome: 'Isolated JSON-lines VLM workers, SHA-256 index provenance, and 48 automated pytest checks.',
      },
    ],
  },
];

export interface PublicationAuthor {
  name: string;
  marker?: '*' | '†';
}

export type PublicationMediaItem = {
  label: string;
  caption: string;
  shortCaption?: string;
  contain?: boolean;
} & (
  | { type: 'image'; src: `/images/${string}`; poster?: never }
  | { type: 'video'; src: `/videos/${string}`; poster?: `/images/${string}` }
);

export interface PublicationItem {
  title: string;
  venue: string;
  date: string;
  subject: string;
  authors: PublicationAuthor[];
  media?: PublicationMediaItem[];
  summary: string;
  metrics: string[];
  links: { label: string; url: `https://${string}` }[];
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    title: 'AgenDexGrasp: Universal Cross-Embodiment Dexterous Grasping with Agent-Learned Skills',
    venue: 'arXiv:2612.37328 · Preprint',
    date: 'Dec 2026',
    subject: 'cs.RO',
    media: [
      {
        type: 'image',
        label: 'Teaser',
        src: '/images/agendexgrasp-teaser.jpg',
        contain: true,
        shortCaption: 'From skill acquisition to grasping across 10 tasks',
        caption: 'Overview: agentic skill acquisition, one-time geometric calibration for zero-shot transfer, and grasping across 10 tasks and environments.',
      },
      {
        type: 'video',
        label: 'Zero-Shot Sim',
        src: '/videos/agendexgrasp-embodiments.mp4',
        poster: '/images/agendexgrasp-embodiments-poster.jpg',
        shortCaption: 'Zero-shot transfer across 56 robot configurations',
        caption: 'Single geometry-conditioned code policy transferring zero-shot across unseen robot arms, hands, and mounts.',
      },
      {
        type: 'video',
        label: 'Real Robot',
        src: '/videos/agendexgrasp-clutter.mp4',
        poster: '/images/agendexgrasp-clutter-poster.jpg',
        shortCaption: 'Real robots grasp objects in dense clutter',
        caption: 'Physical tabletop rollouts of agent-learned dexterous grasping in dense clutter.',
      },
      {
        type: 'image',
        label: 'Pipeline',
        src: '/images/agendexgrasp-pipeline.jpg',
        contain: true,
        shortCaption: 'How the agent builds one reusable policy per task',
        caption: 'Coding-agent loop (diagnose → edit → paired simulation → verify) synthesizing one reusable code policy per task.',
      },
    ],
    authors: [
      { name: 'Xin Fei', marker: '*' },
      { name: SITE.name, marker: '*' },
      { name: 'Siheng Wang' },
      { name: 'Jiawei Li' },
      { name: 'Yijie Liao' },
      { name: 'Jiajin Wu' },
      { name: 'Zhuowei Liang' },
      { name: 'Rui Yang' },
      { name: 'Yijie Gu' },
      { name: 'Zhaoyu Mu' },
      { name: 'Zixuan Liu' },
      { name: 'Lin Shao', marker: '†' },
    ],
    summary:
      'A coding agent writes and refines a library of closed-loop grasping policies using simulation feedback. The policies use object geometry to handle 10 tasks, including general, conditional, functional and dynamic grasps, tiny or flat objects, multiple objects, dense clutter, confined spaces and bimanual grasping. They transfer zero-shot to unseen hands, arms and mounting configurations, with optional lightweight few-shot adaptation.',
    metrics: [
      'Co-First Author',
      '10 Grasping Tasks',
      '87.1% Unseen Objects',
      '84.2% Zero-Shot (56 Configs)',
      '91.7% Few-Shot (≤30 min)',
    ],
    links: [
      { label: 'Project Page ↗', url: 'https://nus-lins-lab.github.io/AgenDexGraspWeb/' },
      { label: 'arXiv ↗', url: 'https://arxiv.org/abs/2612.37328' },
      { label: 'PDF ↗', url: 'https://arxiv.org/pdf/2612.37328' },
      { label: 'Code ↗', url: 'https://github.com/ForthgoerGa/AgenDexGrasp' },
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
      'Owned the closed loop from multi-hundred-GPU Isaac RL & 0-to-1 antipodal tiny-object synthesis (250M+ grasp samples, down to 1 cm³) to unified 200M cross-embodiment SE(3) graph diffusion training.',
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
    badge: 'Engineering Blog · ~300 GPUs',
    ctaLabel: 'Read engineering blog →',
    videoCover: '/videos/roboscience-production-flywheel-reel.mp4',
    image: '/images/roboscience-production-grid.jpg',
    summary:
      'Upgraded Isaac Gym PPO with friction-cone reward shaping (3× faster convergence, hard pairs from <0.2 to >0.5) and built an antipodal plus batched cuRobo tiny-object pipeline (10.63M+ grasps down to 1 cm³) across hundreds of GPUs.',
    metrics: ['250M+ Grasp Samples', '~300-GPU Cluster', 'PPO >10M → ~3M Steps', '10.63M+ Tiny (1 cm³)'],
    tags: ['RL Reward Shaping', 'Isaac Gym', 'cuRobo IK', 'Antipodal Grasp', 'Multi-Node Scheduler', 'Zarr'],
    links: [],
  },
  {
    slug: 'cross-embodiment-diffusion',
    title: 'One Graph Diffusion Policy for Twelve Embodiments',
    shortTitle: 'Cross-Embodiment Diffusion',
    org: 'RoboScience · T(R,O) Production Line',
    year: '2026',
    category: 'manipulation',
    badge: 'Technical Report · 12 Embodiments',
    ctaLabel: 'Read technical report →',
    videoCover: '/videos/tro-real-quad-cover.mp4',
    image: '/images/tro-real-quad-poster.jpg',
    summary:
      'Scaled a unified 200M SE(3) graph diffusion policy across 12 embodiments (89% mean real-world success) and added training-free DDIM palm-normal and yaw guidance for physical workcell deployment.',
    metrics: ['12 Embodiments · 200M', '89% Mean Real-World', '72.6 mm → 6.2 mm Gap', 'Training-Free DDIM'],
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
    image: '/images/lingbot-real-demo-poster.jpg',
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
    title: 'Visual & World-Model Latent Retrieval Suite for ReCAP-Cosmos-Policy',
    shortTitle: 'ReCAP Retrieval & Eval Suite',
    org: 'Open-Source Research Systems · NVIDIA Cosmos',
    year: '2026',
    category: 'manipulation',
    badge: 'ML Infra · Open Source',
    ctaLabel: 'Read systems report →',
    videoCover: '/videos/recap-pusht-retrieval-demo.mp4',
    image: '/images/recap-pusht-poster.jpg',
    summary:
      'Built a process-isolated Qwen3-VL and frozen Wan2.1 VAE retrieval and evaluation suite upstream of Cosmos-Predict2.5 without modifying policy weights. Verified with SHA-256 index checks, 38/38 byte-exact parity, and 48 pytest tests.',
    metrics: ['10+ Retrieval Strategies', '48 Tests · SHA-256', '37,632-D Wan2.1 VAE', '38/38 Byte-Exact Parity'],
    tags: ['ML Infra', 'Eval Suite', 'Qwen3-VL', 'Wan2.1 VAE', 'Cosmos-Predict2.5', 'Pytest'],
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
    image: '/images/ureca-cover-canopy.png',
    summary:
      'Built a Wasserstein-regularized CLIP + ProtoNet 9-statistic ensemble on 8-band Singapore UAV orthomosaics. It cuts ID/OOD cosine-similarity overlap 20 to 25% below multi-view averaging and raises OOD accuracy from 66% to 84% (ROC AUC 0.9271).',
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
    image: '/images/coil20-cover-multiview-features.png',
    summary:
      'From-scratch NumPy and SciPy study diagnosing a 1,500× within-class eigenspectrum collapse in textbook Fisherface under sparse views. Verifies subspace ERE equivalence to 5e-15 and maps the CV-LDA vs. ERE crossover (95.43% at 8 views, 87.74% at 3 views).',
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
