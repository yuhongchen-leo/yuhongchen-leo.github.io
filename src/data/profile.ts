export interface WorkstreamItem {
  step: string;
  title: string;
  detail: string;
}

export interface GalleryMedia {
  type: 'video' | 'image';
  src: string;
  caption: string;
  contain?: boolean;
}

export interface SpecTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  org: string;
  year: string;
  category: 'manipulation' | 'perception' | 'systems';
  badge: string;
  featured: boolean;
  videoCover?: string;
  image?: string;
  imageContain?: boolean;
  summary: string;
  overview: string;
  scopeNote?: string;
  metrics: string[];
  specTable?: SpecTable;
  workstreams: WorkstreamItem[];
  gallery: GalleryMedia[];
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

export const CORE_SIGNALS = [
  {
    icon: 'flywheel',
    kicker: 'ROBOSCIENCE · DATA INFRASTRUCTURE',
    title: 'Data Flywheel & Distributed Systems',
    metric: '280 GPUs · 250.2M+',
    desc: 'Fault-tolerant 35-node scheduler uniting Isaac PPO (3× faster) and 0-to-1 antipodal tiny-object synthesis (1 cm³).',
    href: '/work/data-flywheel',
  },
  {
    icon: 'hand',
    kicker: 'ROBOSCIENCE · FOUNDATION POLICY',
    title: 'Cross-Embodiment Graph Diffusion',
    metric: '12 Hands · 89% Real',
    desc: 'Unified 200M SE(3) graph diffusion policy with training-free DDIM palm-normal/yaw guidance on real hands.',
    href: '/work/cross-embodiment-diffusion',
  },
  {
    icon: 'vla',
    kicker: 'EMBODIO-NTU · VLA + WORLD MODELS',
    title: 'PrismLingBot on RoboTwin 2',
    metric: '80.8% · 50 Tasks',
    desc: 'Gated LingBot VLA 2 + PrismWAM world-model fusion (92.4% clean) backed by 3,000+ paired rollout diagnostics.',
    href: '/work/prism-lingbot',
  },
  {
    icon: 'edge',
    kicker: 'DELTA–NTU LAB · EDGE ROBOTICS',
    title: 'On-Device VLM & ROS 2 on Jetson Orin',
    metric: '~97% Det · 100% Edge',
    desc: 'Zero-shot OWLv2 + RGB-D + Nav2 + local Gemma 3 patrol stack validated across ~70 campus field trials.',
    href: '/work/delta-inspection',
  },
];

export interface ExperienceLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface CommunityProofItem {
  org: string;
  role: string;
  detail: string;
  metric?: string;
  proofLabel?: string;
  proofHref?: string;
}

export interface ExperienceItem {
  brand: 'roboscience' | 'delta' | 'ntu' | 'uiuc';
  org: string;
  orgSub: string;
  role: string;
  period: string;
  summary: string;
  links: ExperienceLink[];
  featuredProof?: {
    title: string;
    tag: string;
    detail: string;
    image: string;
    href: string;
    linkLabel: string;
  };
  communityProofs?: CommunityProofItem[];
}

export const INDUSTRY_EXPERIENCE: ExperienceItem[] = [
  {
    brand: 'roboscience',
    org: 'RoboScience',
    orgSub: 'Foundation Intelligence Dept · Manipulation Foundation Models',
    role: 'Algorithm Intern · Supervised by Prof. Lin Shao',
    period: 'May 2026 – Present',
    summary:
      'Owned the closed loop from 280-GPU Isaac RL & 0-to-1 antipodal data engines (250.2M+ grasps) to 200M cross-embodiment SE(3) graph diffusion training & real-robot deployment (89% real success).',
    links: [
      { label: '280-GPU Data Flywheel →', href: '/work/data-flywheel' },
      { label: 'Cross-Embodiment Diffusion →', href: '/work/cross-embodiment-diffusion' },
      { label: 'robosci.com ↗', href: 'https://www.robosci.com', external: true },
    ],
  },
  {
    brand: 'delta',
    org: 'Delta Electronics · Delta–NTU Corporate Lab',
    orgSub: 'Machine Learning & Perception · Singapore',
    role: 'Robotics Intern · Edge Perception & Autonomy',
    period: 'Jun 2025 – Jan 2026',
    summary:
      'Independently delivered a 100% on-device ROS 2 + OWLv2 + Gemma 3 inspection stack on NVIDIA Jetson Orin (~97% detection, ~83% approach across ~70 NTU campus field trials).',
    links: [
      { label: 'On-Device Edge Inspection →', href: '/work/delta-inspection' },
      {
        label: 'Delta–NTU Lab ↗',
        href: 'https://www.ntu.edu.sg/collabs/delta-ntu-corporate-laboratory',
        external: true,
      },
    ],
  },
];

export const ACADEMIC_AFFILIATIONS: ExperienceItem[] = [
  {
    brand: 'ntu',
    org: 'Nanyang Technological University (NTU)',
    orgSub: 'B.Eng. Electrical & Electronic Engineering · Singapore',
    role: 'Undergraduate Researcher & Campus Tech Community Builder',
    period: '2023 – 2027',
    summary:
      'Active across robotics labs (PINE Lab / URECA / Embodio-NTU) and student-led engineering communities building open tools and AI workshops for NTU students.',
    featuredProof: {
      title: 'NTU-Planner (ntu-planner.com)',
      tag: 'Shipped Student Tool',
      detail:
        'Built & launched a constraint-based NTU STARS timetable scheduler with live course-vacancy monitoring that skips full indexes automatically.',
      image: '/images/ntu-planner-proof.jpg',
      href: '/images/ntu-planner-proof.jpg',
      linkLabel: 'View launch proof ↗',
    },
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
        detail: '2nd Prize at the 10th CDPA Debate Championship; raised ~S$16,000 (5× target) for the 2025 NTU Chinese Tea Exhibition.',
      },
    ],
    links: [
      { label: 'PrismLingBot →', href: '/work/prism-lingbot' },
      { label: 'SharpaWave Real2Sim →', href: '/work/sharpa-real2sim' },
      { label: 'URECA OOD →', href: '/work/ureca-ood' },
    ],
  },
  {
    brand: 'uiuc',
    org: 'University of Illinois Urbana-Champaign (UIUC)',
    orgSub: 'Department of Electrical & Computer Engineering (ECE)',
    role: 'Visiting Exchange Student · Grainger Engineering',
    period: 'Spring 2026',
    summary:
      'Completed an engineering exchange at UIUC ECE, designing and shipping an end-to-end hardware-to-RAW macro film digitizer with custom high-CRI lighting, STM32 motion control, and GPU stitching.',
    links: [
      { label: 'Portable Film Digitizer →', href: '/work/portable-film-digitizer' },
      { label: 'UIUC ECE ↗', href: 'https://ece.illinois.edu', external: true },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'data-flywheel',
    title: '280-GPU Synthetic Data Flywheel: Isaac RL & Tiny-Object Pipeline',
    shortTitle: '280-GPU Data Flywheel',
    org: 'RoboScience · Data Infrastructure',
    year: '2026',
    category: 'manipulation',
    badge: 'Data Engine · 280 GPUs',
    featured: true,
    videoCover: '/videos/flywheel-tripod-tiny.mp4',
    image: '/images/flywheel-overview.png',
    summary:
      'Fault-tolerant 35-node GPU scheduler uniting Isaac PPO synthesis and a 0-to-1 antipodal tiny-object pipeline (250.2M+ grasps, down to 1 cm³).',
    overview:
      'In cross-embodiment manipulation, data distribution is the model. Rather than scaling synthetic grasps blindly, I built and operated the closed-loop data engine behind RoboScience’s unified grasp policy: diagnosing per-hand coverage gaps from sim and real rollouts, hardening Isaac Gym PPO synthesis, building a 0-to-1 analytic tiny-object generator from scratch, and orchestrating both across 35 nodes / 280 GPUs with reproducible provenance.',
    metrics: ['35 Nodes / 280 GPUs', '250.2M+ Grasp Samples', '10.63M+ Tiny (1 cm³)', '0.00 mm Tripod IK Error'],
    workstreams: [
      {
        step: '01 · CLOSED-LOOP FLYWHEEL',
        title: 'Coverage-Driven Synthesis & Unified Production Repo',
        detail:
          'Connected coverage audits (by embodiment, scale, and grasp taxonomy) directly to targeted RL/analytic generation and weighted-replay training, consolidating separate RL, antipodal, and policy codebases into one pinned repository.',
      },
      {
        step: '02 · ISAAC RL HARDENING',
        title: 'Eliminating 51.7% PPO Collapse & Cutting Convergence 3×',
        detail:
          'Audited 123.96M raw grasps and traced a 51.7% power-grasp collapse to parallel-env physics blow-ups. Redesigned hold-stability + Coulomb friction-cone antipodal rewards and priors, cutting convergence from >10M to ~3M steps and lifting hard pairs from <0.2 to >0.5.',
      },
      {
        step: '03 · 0-TO-1 TINY-OBJECT PIPELINE',
        title: 'Antipodal / Tripod Synthesis + Batched cuRobo IK (1 cm³)',
        detail:
          'Built an end-to-end analytic pipeline (stable pose → 12k-sample antipodal/tripod contacts → dual-stage batched cuRobo IK → 117-sphere collision pruning → Isaac SimFilter). Profiling eliminated 93% GPU idle from thread contention, dropping IK tip error from 12.3 mm to 0.00 mm across 10.63M+ verified grasps.',
      },
      {
        step: '04 · 280-GPU SCHEDULER & OPS',
        title: 'Fault-Tolerant Dynamic Scheduling Across 224× A100 + 56× A800',
        detail:
          'Built a zero-dependency shared-filesystem scheduler with atomic mkdir claiming, per-GPU worker packing, live heartbeats, stale-claim release, log-verified completion, node-local JIT caches, and storage governance (41.57 TiB / 781k intermediates purged cleanly).',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/flywheel-overview.png',
        caption: 'Five-stage closed-loop data flywheel connecting coverage gap analysis to targeted RL/analytic synthesis and real-robot feedback.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/flywheel-ppo.png',
        caption: 'PPO grasp synthesis before vs. after reward and prior redesign (>10M → ~3M steps; hard hand–object pairs <0.2 → >0.5).',
        contain: true,
      },
      {
        type: 'video',
        src: '/videos/flywheel-ring-pc.mp4',
        caption: 'Exported 3-finger tripod grasp on a cm-scale ring with object + environment point clouds ready for diffusion training.',
      },
      {
        type: 'image',
        src: '/images/flywheel-pinch-ik.jpg',
        caption: 'Sub-millimeter collision-aware antipodal pinch IK (0.0002 mm tip error, 1.000 palm alignment) on tiny geometry.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/flywheel-scheduler.png',
        caption: 'Cluster-scale dynamic GPU scheduler architecture (35 nodes / 280 GPUs) with queues, claiming, heartbeats, retries, and checkpointing.',
        contain: true,
      },
      {
        type: 'video',
        src: '/videos/flywheel-isaac-ppo.mp4',
        caption: 'Parallel Isaac Gym PPO dexterous grasp synthesis environments running on GPU.',
      },
    ],
    tags: ['280-GPU Scheduler', 'Isaac Gym / Sim', 'PPO RL', 'cuRobo IK', 'Antipodal Grasp', 'Zarr'],
    links: [],
  },
  {
    slug: 'cross-embodiment-diffusion',
    title: 'Cross-Embodiment SE(3) Graph Diffusion & Real-Robot Transfer',
    shortTitle: 'Cross-Embodiment Diffusion',
    org: 'RoboScience · T(R,O) Production Line',
    year: '2026',
    category: 'manipulation',
    badge: 'Foundation Policy · Real Robot',
    featured: true,
    videoCover: '/videos/tro-clutter-grasp.mp4',
    image: '/images/tro-real-lift.jpg',
    summary:
      'Scaled one 200M SE(3) graph diffusion policy across 12 hands (89% real-world) with training-free DDIM palm-normal/yaw guidance.',
    overview:
      'I owned company-side training, multi-embodiment scaling, diagnostics, and sim-to-real deployment for RoboScience’s T(R,O)-line heterogeneous Graph Transformer Diffusion Policy. Encoding URDF link nodes and VQ-VAE single-view point-cloud tokens into a shared graph, cosine-schedule DDIM denoises relative link-level SE(3) transforms and PyRoKi IK retargets them to wrist 6D pose + joint angles q — enabling a single 200M checkpoint to drive 11 dexterous hands and 1 parallel gripper.',
    metrics: ['12 Embodiments · 200M', '89% Mean Real-World', '>90% xHand Pro (60 Obj)', '72.6 mm → 6.2 mm IK Gap'],
    workstreams: [
      {
        step: '01 · GRAPH DIFFUSION & DIAGNOSTICS',
        title: 'Link-Level SE(3) Diffusion & Viser Raw-vs-IK Tooling',
        detail:
          'Built an interactive Viser diagnostic suite overlaying raw diffused links against IK-retargeted meshes with per-stage denoising playback, catching hand-root drift, OOD cloud link explosions (xArm gripper down to 1.2 mm / 1.28° IK error), and low-iteration IK penetration.',
      },
      {
        step: '02 · UNIFIED 200M SCALING',
        title: 'Capacity Sweeps, FullCoverageReplaySampler & 10-Hand Benchmark',
        detail:
          'Confirmed 200M (87.96% sim) matches 1B while staying deployable; built a checkpointable two-phase coverage-first replay sampler up to 416.5k steps and a 10-hand Isaac lift + collision benchmark (1,000 objects × 20 grasps/hand) directing the data flywheel.',
      },
      {
        step: '03 · CONDITIONED INFERENCE',
        title: 'Training-Free DDIM Palm-Normal + Yaw Guidance',
        detail:
          'Applied progress-ramped rigid orientation corrections directly to predicted clean poses inside each DDIM step (re-deriving noise for trajectory consistency) to enable top, side, and oblique approach control without retraining — alongside a parallel zero-initialized 5-D learned adapter.',
      },
      {
        step: '04 · SIM-TO-REAL & ACTION DECODERS',
        title: 'Single-View Alignment (>90% Real) & Trajectory Decoders',
        detail:
          'Aligned train/deploy single-view point clouds with a collapse filter (<65 unique points), cutting real bottle IK errors from 72.6 mm / 115.9° down to 6.2 mm / 6.86° (>90% xHand Pro on 60 real objects; live WAIC open-set tests). Built GRU & stateless graph action decoders on frozen scene tokens from 435 real execution logs.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/tro-real-lift.jpg',
        caption: 'Physical table-clearing execution with XHand lifting an object using grasp poses from the unified T(R,O)-line checkpoint.',
      },
      {
        type: 'image',
        src: '/images/tro-palm-side.png',
        caption: 'Training-free DDIM palm-normal (red) + yaw (green) conditioned side grasp on a flat object with tight raw-vs-IK alignment.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/tro-multi-obj.png',
        caption: 'Single-view real tabletop point cloud (~10 segmented objects) with simultaneous multi-object dexterous grasp predictions.',
      },
      {
        type: 'image',
        src: '/images/tro-benchmark-10hand.png',
        caption: 'Standardized 10-hand Isaac lift + collision benchmark comparing checkpoint progression across heterogeneous embodiments.',
        contain: true,
      },
      {
        type: 'video',
        src: '/videos/tro-graph-decoder.mp4',
        caption: 'Open-loop replay of the stateless graph action decoder trained atop frozen T(R,O) scene tokens over real-scene point clouds.',
      },
      {
        type: 'image',
        src: '/images/tro-link-graph.png',
        caption: 'T(R,O) heterogeneous link–patch graph encoding hand–object interaction via relative SE(3) transforms.',
        contain: true,
      },
    ],
    tags: ['SE(3) Graph Diffusion', 'DDIM Conditioning', 'PyRoKi IK', 'Single-View Point Clouds', 'Viser', 'PyTorch'],
    links: [],
  },
  {
    slug: 'prism-lingbot',
    title: 'PrismLingBot — VLA + World-Model Fusion on RoboTwin 2',
    shortTitle: 'PrismLingBot (RoboTwin 2)',
    org: 'Embodio-NTU',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · RoboTwin 2',
    featured: true,
    videoCover: '/videos/lingbot-rtc-basket.mp4',
    image: '/images/lingbot-results.png',
    summary:
      'Fused LingBot VLA 2 with PrismWAM-Star’s 3-stream world model to reach 92.4% clean / 69.2% randomized / 80.8% overall across 50 tasks.',
    overview:
      'As lead committer (226 commits) for Embodio-NTU, I took lingbot-vla-v2-6b from clean FSDP2 fine-tuning to a hybrid VLA + World-Model architecture (PrismLingBot). Routing LingBot’s visual-language prefix into PrismWAM-Star’s Mixture-of-Transformers depth and action streams — validated through matched-seed paired diagnostics and replan-boundary action smoothing — lifted overall RoboTwin 2 performance by +12.9 pp (+17.0 pp randomized) over standalone VLA.',
    metrics: ['92.4% Clean (462/500)', '69.2% Randomized', '80.8% Overall · 50 Tasks', '+17.0 pp Random Gain'],
    specTable: {
      title: 'RoboTwin 2 Benchmark Comparison (50 Bimanual Tasks)',
      headers: ['Model', 'Clean', 'Randomized', 'Overall', 'Eval Budget'],
      rows: [
        ['PrismLingBot V3 step500 (Fused VLA + World Model)', '92.4% (462/500)', '69.2% (346/500)', '80.8% (808/1,000)', '10 ep / task / setting'],
        ['Standalone LingBot D16250 (Fallback VLA)', '83.54% (4,177/5,000)', '52.22% (2,611/5,000)', '67.88% (6,788/10,000)', '100 ep / task / setting'],
        ['Early LingBot 8k Baseline (Matched Paired Eval)', '79.0% (395/500)', '37.6% (188/500)', '58.3% (583/1,000)', '10 ep / task / setting'],
      ],
    },
    workstreams: [
      {
        step: '01 · GATED WORLD-MODEL FUSION',
        title: 'Convex VLM Prefix Injection + Rank-8 Segment Residuals',
        detail:
          'Zero-gate-parity-checked fusion routing LingBot’s VLM prefix into Star’s depth expert via convex replacement + 40 learned gate offsets (V2), then unfreezing the prefix with rank-8 segment residuals (V3, 905 total updates on 8× B300) while calibrating depth sidecars and regularizing velocities.',
      },
      {
        step: '02 · PAIRED DIAGNOSTICS',
        title: '3,000-Episode Matched-Seed Flip Analysis',
        detail:
          'Built a strict matched-seed, matched-instruction, matched-noise harness across clean_seen and random_unseen splits. Exposed 66–75 bidirectional single-checkpoint flips hidden under flat aggregates, guiding prefix checkpoint selection.',
      },
      {
        step: '03 · ACTION-CHUNK SMOOTHING',
        title: 'ΠGDM Real-Time Chunking (RTC) & Fixed-Noise Crossfade',
        detail:
          'Evaluated execution horizons (k=10/35/50) and compared ΠGDM RTC against fixed-noise linear crossfade (k35, 15-action overlap), lifting 6-task randomized success from 27.5% → 31.7% while cutting overlap MSE by 23.1% and boundary RMSE by 11.1%.',
      },
      {
        step: '04 · BIT-EXACT FSDP2 RESUME',
        title: 'Deterministic 8× A100 Real-Robot Training Contract',
        detail:
          'Built a masked 31D dual-camera real-robot contract and fixed a subtle mid-epoch dataloader CPU RNG leak via fork_rng, proving 0.0 loss/grad delta across 13,412 model + 19,973 optimizer DCP checkpoint chunks.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/lingbot-results.png',
        caption: 'Round-One RoboTwin 2 benchmark results: PrismLingBot V3 step500 (80.8%) vs. Standalone LingBot D16250 (67.88%).',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/lingbot-by-task.png',
        caption: 'Per-task success rate breakdown across all 50 RoboTwin 2 manipulation tasks (Clean vs. Randomized).',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/lingbot-paired-flips.png',
        caption: 'Matched-seed 8k vs. 9k paired episode outcome flips across 500 clean and 500 randomized rollouts.',
        contain: true,
      },
      {
        type: 'video',
        src: '/videos/lingbot-stack-blocks.mp4',
        caption: 'Randomized unseen-instruction RoboTwin 2 rollout (stack_blocks_three) showing head + dual-wrist synchronized views.',
      },
    ],
    tags: ['VLA', 'World Models', 'RoboTwin 2', 'FSDP2', 'RTC Smoothing', 'PyTorch'],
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
    badge: 'Edge Robotics · Jetson Orin',
    featured: true,
    image: '/images/delta-aiden-onsite.png',
    summary:
      'Independently shipped a zero-shot OWLv2 + RGB-D + Nav2 + local Gemma 3 patrol stack on Jetson Orin (~97% detection, ~83% approach, ~70 trials).',
    overview:
      'At Delta–NTU Corporate Lab, I owned the end-to-end zero-shot safety inspection pipeline inside Delta’s Ranger Mini / AIDEN patrol robot. Running 100% locally on NVIDIA Jetson Orin alongside Nav2 and SLAM, the system co-selects detectors and RGB-D cameras within strict edge RAM/latency budgets, transforms 2D detections into stabilized 3D tf2 approach goals, and runs multi-view local Gemma 3 compliance checks across 8–10 facility asset classes.',
    metrics: ['~97% Field Detection', '~83% Approach Success', '27.6% Orin RAM (0.81 s)', '~70 NTU Field Trials'],
    specTable: {
      title: 'Jetson Orin Paired-Camera Detector Co-Selection (Orbbec Femto Bolt)',
      headers: ['Detector', 'Mean IoU', 'Latency (s)', 'Orin CPU / GPU', 'Orin RAM'],
      rows: [
        ['OWLv2 (Selected)', '0.79 (22/26 hits)', '0.809 s', '2.8% / 2.0%', '27.6%'],
        ['Grounding DINO', '0.70', '1.016 s', 'Higher load', '37.9%'],
        ['OWL-ViT', '0.66', '0.138 s', 'Light', 'Lower RAM'],
      ],
    },
    workstreams: [
      {
        step: '01 · EDGE COMPUTE BUDGETING',
        title: '8-Detector & Paired RGB-D Camera Co-Selection on Orin',
        detail:
          'Built a matched-viewpoint benchmark (Orbbec Femto Bolt vs. Gemini 2) profiling IoU (>0.5), latency, CPU/GPU, and shared RAM across 8 open-vocabulary detectors. Selected OWLv2 + Femto Bolt (0.79 mIoU, 0.809 s, 27.6% RAM — saving >10 pp RAM vs. Grounding DINO).',
      },
      {
        step: '02 · ON-DEVICE ROS 2 + VLM JUDGE',
        title: 'Zero-Shot Detection → 3D Pinhole Goal → Local Gemma 3',
        detail:
          'Wrapped OWLv2 in a ROS 2 Humble node projecting registered depth into Nav2 fixed-stand-off goals, capturing 1–4 viewpoints per asset for structured rule-level compliance judging with local Gemma 3 (80% object-status / 90% scene correctness in close-up screening).',
      },
      {
        step: '03 · SIM-TO-REAL & TF SYNC',
        title: 'Ranger Mini Gazebo Twin & Hardware TF Stabilization',
        detail:
          'Built a single-launch Gazebo / Nav2 / AMCL simulator (Ackermann + omniwheel profiles) and eliminated cm-scale 3D target jitter on physical hardware via camera QoS alignment, ApproximateTime RGB-depth sync, and hardware depth–color registration.',
      },
      {
        step: '04 · FIELD ROOT-CAUSING',
        title: 'Stage-Decomposed Campus Trials (~70 Runs)',
        detail:
          'Logged detection (~97%), stand-off approach (~83%), and VLM judgment independently across ~70 indoor/outdoor trials, tracing downstream compliance errors to oblique stand-off pose error and small occluded details (e.g. recessed gauge needles).',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/delta-robot.jpg',
        caption: 'Open Jetson Orin compute & sensor bay inside the Delta Ranger Mini beside a real campus fire extinguisher target.',
      },
      {
        type: 'image',
        src: '/images/delta-jetson.png',
        caption: 'NVIDIA Jetson Orin CPU %, GPU %, and shared RAM footprint profiled across 8 open-vocabulary detectors.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/delta-iou.png',
        caption: 'Paired-camera Mean IoU comparison (Orbbec Femto Bolt vs. Gemini 2) across all 8 benchmarked detectors.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/delta-rgbd.jpg',
        caption: 'Paired RGB-D sensor testbed comparing Orbbec Gemini 2 and Orbbec Femto Bolt depth registration quality.',
      },
    ],
    tags: ['ROS 2 Humble', 'NVIDIA Jetson Orin', 'Nav2', 'OWLv2', 'Gemma 3', 'Orbbec RGB-D', 'Gazebo'],
    links: [],
  },
  {
    slug: 'portable-film-digitizer',
    title: 'Portable Automated Macro-Stitching Film Digitizer',
    shortTitle: 'Macro-Stitching Film Digitizer',
    org: 'Computational Imaging · Hardware + Agentic VLM',
    year: '2026',
    category: 'systems',
    badge: 'Open Source · Physical AI System',
    featured: true,
    image: '/images/film-enclosure-closeup.jpg',
    summary:
      'Sub-$160 automated 4×4 macro-stitching scanner (<0.1 mm homing, <5 px seams) pairing 12-bit Bayer-RAW optical-density inversion with a streaming VLM backend.',
    overview:
      'Built a sub-$160 automated computational film camera that solves both macro optomechanics and physical color-negative restoration inside a compact enclosure. Combining a dual-axis 1/16-microstepping gantry (IMX477 12 MP + 25 mm f/1.4 C-mount macro stack), a 10-stage linear 12-bit Bayer-RAW inversion pipeline, and a streaming PC/Pi FastAPI architecture orchestrated by VLM agents, the system produces 4K-class (4104×3447) scans with zero dropped frames across 2-hour thermal soak tests.',
    metrics: ['4104×3447 4K Scans', '<0.1 mm / <5 px Alignment', '10-Stage 12-Bit RAW', '$158 BOM · 29 Unit Tests'],
    workstreams: [
      {
        step: '01 · OPTO-MECHANICAL MACRO STACK',
        title: '4×4 Orthogonal Macro Stitching & Thermal Validation',
        detail:
          'Pivoted from distorted full-frame capture to 4×4 macro stitching (8.75 cm working distance, 0.4× magnification, 0.625 µm/step microstepping). Validated 2-hour continuous 12 MP RAW capture (0 drops at 68.4 °C), <0.1 mm return-to-origin, and <5 px seam alignment across 24 tile pairs.',
      },
      {
        step: '02 · PHYSICAL RAW + AGENTIC VLM',
        title: '12-Bit Optical-Density Pipeline & Tiered VLM Orchestrator',
        detail:
          'Replaced naive RGB inversion with linear Bayer-RAW flat-fielding, D = −ln(T) optical density, 3×3 dye-crosstalk unmixing, and Lab zoned tone curves (<30 s/tile), paired with Classifier/Evaluator/Decision agents (Gemini/GPT-5) scoring 9 metrics and tuning 14 parameters (29 unit tests).',
      },
      {
        step: '03 · STREAMING ARCHITECTURE PIVOT',
        title: 'Diagnosing 26.7% Synthetic-DNG Corruption → Per-Tile Streaming',
        detail:
          'Audited giant stitched DNGs and proved 26.7% zero-padding below black level + 12.2% clipped backlight broke inversion physics. Pivoted to per-tile DNG streaming (Pi :5000 → PC FastAPI :8000) with first-3-tile global bootstrap voting; proved local LAN beats AWS Lambda (320.9 MB upload ~257 s vs. 851 ms compute).',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/film-cad.png',
        caption: 'CAD cutaway of the compact orthogonal X–Y dual-NEMA 17 macro-stitching gantry and optical column.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/film-norway-neg.jpg',
        caption: '40-tile orange-masked raw color-negative benchmark grid prior to physical optical-density restoration.',
      },
      {
        type: 'image',
        src: '/images/film-norway-pos.jpg',
        caption: 'Restored positive output from the 10-stage Bayer-RAW physical inversion, 3×3 dye unmixing, and Lab color pipeline.',
      },
      {
        type: 'image',
        src: '/images/film-calibration.jpg',
        caption: 'Bench motion-calibration fixture measuring sub-0.1 mm homing repeatability and <5 px serpentine seam error.',
      },
      {
        type: 'image',
        src: '/images/film-cinestill.jpg',
        caption: 'Hardware diagnostic scan of CineStill 400D: sharp rebate text and polarity recovery exposing LED hotspot targets for diffuser upgrades.',
      },
    ],
    tags: ['Computational Imaging', '12-Bit Bayer RAW', 'FastAPI Streaming', 'VLM Agents', 'Raspberry Pi + STM32'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/Portable-film-digitizer' },
    ],
  },
  {
    slug: 'recap-cosmos',
    title: 'Visual & World-Model Latent Retrieval Harness for ReCAP-Cosmos-Policy',
    shortTitle: 'ReCAP Retrieval & Eval Harness',
    org: 'Open-Source Research Systems · NVIDIA Cosmos',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · ML Infra & Harness',
    featured: true,
    image: '/images/recap-architecture.png',
    imageContain: true,
    summary:
      'Process-isolated VLM & Wan2.1 VAE latent retrieval platform on Cosmos-Predict2.5 with SHA-256 index provenance and 48 automated tests.',
    overview:
      'Upstream ReCAP (Cosmos-Predict2.5-2B) relies on privileged 10D simulator object state to retrieve 8-step demonstration chunks. Without altering policy checkpoints or residual statistics, I engineered a cryptographically auditable retrieval and 50-seed ablation harness spanning 10+ strategies across process-isolated Qwen3-VL (2B/8B) encoders/rerankers and Cosmos’s native frozen Wan2.1 video VAE — systematically diagnosing why naive visual retrieval regresses and building principled fixes at every layer.',
    metrics: ['10+ Retrieval Strategies', '48 Unit Tests · SHA-256', '37,632-D Wan2.1 VAE', '38/38 Byte-Exact Parity'],
    specTable: {
      title: 'Implemented Retrieval Strategy Matrix (PushT Demo Pool)',
      headers: ['Strategy Family', 'Pool Scale', 'Feature Dim', 'Object GT?', 'Key Systems / Method Fix'],
      rows: [
        ['State GT Baseline', '12,951 steps', '10-D', 'Yes', 'Weighted L2 (~1.5 ms); K=1 byte-exact parity reference'],
        ['Qwen3-VL Top-K / Full Image', '12,951 steps', '2,048 / 4,096-D', 'No', 'Isolated JSON-lines PNG subprocess worker; fail-fast validation'],
        ['Qwen3-VL Stride-1 Video + RBF', '24,397 endpoints', '2,048 / 4,096-D', 'Optional', 'Scale-invariant exp(-d²) late fusion; query-only blue_circle align'],
        ['Two-Stage Cross-Encoder (2B/8B)', 'Top-30 → 1', 'Cross-Encoder', 'No', 'FP32 pre-sigmoid logit ranking eliminating sigmoid saturation ties'],
        ['Wan2.1 VAE + 4D Proprio', '12.9K / 24.4K', '12,544 / 37,632-D', 'No', 'Zero extra backbone; 1+4k=9-frame padding; visual_cosine_gap=0.02'],
      ],
    },
    workstreams: [
      {
        step: '01 · PROCESS-ISOLATED RUNTIME',
        title: 'Dependency-Decoupled IPC, Fail-Fast Guards & SHA-256 Provenance',
        detail:
          'Isolated Qwen3-VL 2B/8B encoders/rerankers into persistent subprocess workers (lossless PNG over JSON-lines), replaced silent NULL fallbacks with strict fail-fast aborts, bound every index with SHA-256 checksums, and verified 48 pytest unit tests + 38/38 byte-identical K=1 parity.',
      },
      {
        step: '02 · FAILURE DIAGNOSIS',
        title: 'Diagnosing Visual Regression & Surgical Query-Only Alignment',
        detail:
          '4-seed smoke checks revealed Qwen-2B K=32 flipped 123/124 Top-1 picks (57.8 ms p50 vs. 1.5 ms; 4.0 GiB worker peak), regressing coverage (83.9% → 52.2%) alongside BF16 batch drift (0.999529) and pusher appearance shift. Built a query-only Pymunk blue_circle draw override isolating appearance shift without touching policy pixels or physics.',
      },
      {
        step: '03 · DENSE VIDEO & TWO-STAGE RERANK',
        title: 'Stride-1 Causal Pools, Scale-Invariant RBF Fusion & FP32 Logits',
        detail:
          'Built sharded stride-1 causal 8-frame pools (24,397 endpoints), replaced pool-dependent min-max scaling with fixed RBF similarity exp(-d²), and cast Qwen3-VL-Reranker projections to FP32 pre-sigmoid logits to prevent saturation ties.',
      },
      {
        step: '04 · ZERO-EXTRA-BACKBONE WAN2.1 VAE',
        title: '1+4k Temporal Adaptation & Calibrated 4D Proprio Injection',
        detail:
          'Reused Cosmos’s own frozen Wan2.1 VAE deterministic posterior mean without perturbing policy RNG, prepended one boundary frame to satisfy 1+4k=9-frame temporal convs (37,632-D GPU index), and injected object-GT-free 4D agent state (px, py, vx, vy) guarded by a 0.02 cosine gap threshold.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/recap-architecture.png',
        caption: 'Modular retrieval architecture comparing process-isolated Qwen3-VL workers and native Wan2.1 VAE latent search upstream of Cosmos-Predict2.5.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/recap-diagnostics.png',
        caption: '4-seed integration smoke diagnostics (State Baseline vs. Qwen3-VL K=32) and log-scale representation dimensions across backends.',
        contain: true,
      },
    ],
    tags: ['ML Infra', 'Eval Harness', 'Qwen3-VL', 'Wan2.1 VAE', 'Cosmos-Predict2.5', '48 Pytest Tests'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/ReCAP-Cosmos-Policy' },
    ],
  },
  {
    slug: 'sharpa-real2sim',
    title: 'SharpaWave Real2Sim Workcell & Tactile Data Pipeline',
    shortTitle: 'SharpaWave Real2Sim & Tacmap',
    org: 'NTU PINE Lab · Simulation & Tactile Data Infrastructure',
    year: '2026',
    category: 'manipulation',
    badge: 'Real2Sim · 612-Env Tactile Data',
    featured: false,
    videoCover: '/videos/sharpa-dual-rack-tour.mp4',
    image: '/images/sharpa-dual-rack.png',
    summary:
      'Contact-faithful UR5e + 22-DoF SharpaWave Isaac Lab digital twin paired with an analytical 240×240×3 Tacmap perturbation dataset pipeline (612 parallel envs).',
    overview:
      'Dexterous contact-rich manipulation fails precisely when the hand occludes the object from wrist and desk cameras. As the foundational simulation and data infrastructure at NTU PINE Lab, I reconstructed our physical UR5e + 22-DoF SharpaWave test-tube workcell in USD for GPU-accelerated Isaac Sim / Isaac Lab, built a unit-verified analytical Tacmap fingertip deformation pipeline with isotropic 6D wrench perturbations, and validated the scene end-to-end with sim data-generation teachers.',
    scopeNote:
      'Scope: Documents the completed Real2Sim USD workcell, analytical Tacmap tactile dataset pipeline, and simulation validation. Closed-loop tactile failure recovery and real-robot deployment are ongoing research phases.',
    metrics: ['22-DoF Sharpa + UR5e USD', '612 Parallel CUDA Envs', '240 Hz Trace + 240² Tacmap', '94% / 86.5% Sim Teachers'],
    workstreams: [
      {
        step: '01 · REAL-TO-SIM USD WORKCELL',
        title: 'Metre-Scale Digital Twin, Audited PD & Photometric Calibration',
        detail:
          'Reconstructed the physical bench, UR5e + 22-DoF SharpaWave hand, 21-hole source / 6-hole target racks (30–31 mm openings), and helical-cap tube in USD. Audited hardware PD gains, calibrated desk/wrist camera extrinsics and lighting against lab footage, and added randomized dual-rack layouts (31-case RTX validation) + physical seating predicates.',
      },
      {
        step: '02 · ANALYTICAL TACMAP PIPELINE',
        title: 'Verified 240×240×3 Fingertip Maps & Isotropic 6D Perturbations',
        detail:
          'Built a ray-penetration Tacmap adapter referencing official Sharpa pad geometry, uint8 quantization, and compliant contact (280 N/m). Screened 17 grasp poses and ran unbiased zero-integral 6D wrench pulses (240 Hz traces + 24 Hz Tacmaps), then vectorized acquisition in CUDA to scale to 612 parallel environments.',
      },
      {
        step: '03 · SIM DATA GENERATORS & TELEMETRY',
        title: 'Validated Pick/Plug Teachers & Skill-Boundary Telemetry',
        detail:
          'Verified the workcell as a synthetic demo engine (analytic IK insertion 0.016 mm radial offset; privileged RL teachers reaching 94/100 pick and 86.5% plug in sim), and instrumented execution-harness telemetry separating visual-grounding rejections from wrist-occluded approach timeouts.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/sharpa-lab-real.jpg',
        caption: 'Physical NTU PINE Lab UR5e + 22-DoF SharpaWave workcell with 21-hole source and 6-hole target tube racks.',
      },
      {
        type: 'image',
        src: '/images/sharpa-tacmap.png',
        caption: 'Synchronized RTX render + analytical 240×240 Tacmap fingertip deformation maps (thumb 1.61 mm, index contact loss 0.00 mm, middle 1.70 mm).',
      },
      {
        type: 'video',
        src: '/videos/sharpa-real-vs-sim.mp4',
        caption: 'Real vs. simulated wrist-camera FOV & lighting calibration reference (independent motions — viewpoint calibration, not matched replay).',
      },
      {
        type: 'image',
        src: '/images/sharpa-pose-grid.png',
        caption: '17 screened top-down, tilted, and side grasp poses used for unbiased isotropic 6D wrench perturbation sweeps.',
      },
      {
        type: 'image',
        src: '/images/sharpa-seating.png',
        caption: 'Independent post-release physical seating predicate checks (insertion depth, normal contact force, radial alignment, hold timer).',
      },
    ],
    tags: ['Real2Sim', 'Isaac Sim / Lab', '22-DoF SharpaWave', 'Tactile Sensing', 'CUDA', 'USD'],
    links: [],
  },
  {
    slug: 'ureca-ood',
    title: 'Few-Shot Open-Set Rainforest Canopy Detection (CLIP + ProtoNet)',
    shortTitle: 'Few-Shot OOD UAV Detection',
    org: 'NTU Forest Recovery · Research Technical Report',
    year: '2024 – 2025',
    category: 'perception',
    badge: 'Open Source · Applied Research',
    featured: false,
    image: '/images/ureca-pipeline.png',
    imageContain: true,
    summary:
      'Reduced ID/OOD cosine-similarity overlap on 8-band Singapore UAV imagery using Wasserstein-regularized 9-statistic ensembles (84% OOD, AUC 0.9271).',
    overview:
      'In open-world ecological monitoring, few-shot OOD threshold calibration fails primarily because in-distribution and unfamiliar species overlap in pretrained ViT embedding space. Using real 8-band multispectral UAV orthomosaics from two Singapore nature parks (152 ground-truthed canopy polygons across 19 species per site), I engineered a frozen CLIP ViT-B/32 + Prototypical Network pipeline with multi-view statistical ensembling that lifted OOD accuracy from 66% to 84%.',
    metrics: ['84% OOD Accuracy (+20 pp)', 'ROC AUC 0.9271', '8-Band Singapore UAV', '5–20% Overlap Cut'],
    workstreams: [
      {
        step: '01 · 8-BAND UAV CURATION',
        title: 'Multispectral Pseudo-RGB Mapping & Open-Set Sampling',
        detail:
          'Curated Chestnut & Casuarina Nature Park orthomosaics via Rasterio; mapped wideband Red, Green, and Red-Edge (bands 0, 1, 7) to preserve canopy chlorophyll signal for CLIP ViT-B/32, building 20-sample support sets per species.',
      },
      {
        step: '02 · OVERLAP REDUCTION',
        title: 'Multi-View Sampled-Mean & Wasserstein 9-Statistic Ensemble',
        detail:
          'Calibrated thresholds via ROC / Youden’s J (AUC 0.9271), cut ImageNet-1K distribution overlap by 6–11% via multi-view sampled mean, and trained a Wasserstein-regularized 9-feature weighting head (Direct weight 0.8348 + dispersion stats) reducing overlap another 5–20% — outperforming naive averaging even on unstable draws.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/ureca-dist-01.png',
        caption: 'Native matplotlib ID/OOD similarity distributions comparing Direct CLIP (0.2382), Sampled-Mean (0.2964), and Learned Ensemble (0.2355).',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/ureca-distributions.png',
        caption: 'Second evaluation split showing learned ensemble achieving lowest overlap (0.1385 vs. 0.1496 direct / 0.1856 sampled mean).',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/ureca-sampled-mean.png',
        caption: 'Cross-view pairwise cosine similarity averaging pipeline for multi-view robustness.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/ureca-roc.png',
        caption: 'Calibrated OOD detection ROC curve (AUC = 0.9271) used for Youden’s J cutoff selection.',
        contain: true,
      },
    ],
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
    badge: 'Open Source · Technical Study',
    featured: false,
    image: '/images/coil20-acc-vs-dim.png',
    imageContain: true,
    summary:
      'From-scratch NumPy/SciPy study diagnosing a 1,500× within-class eigenspectrum collapse in Fisherface and verifying subspace ERE to 5×10⁻¹⁵.',
    overview:
      'When a robot stores only 3–8 viewpoints per object, why does textbook Fisherface (p = n − c) underperform raw pixels by up to 31 percentage points? Implemented entirely from scratch in ~200 lines of NumPy/SciPy across 20 seeded splits with zero-leakage leave-one-view-out CV, this technical study diagnoses the 1,500× within-class eigenspectrum singularity and maps the exact regime boundary between cross-validated PCA+LDA truncation and Eigenfeature Regularisation (ERE).',
    metrics: ['95.43% @ 8 Views (CV-LDA)', '87.74% @ 3 Views (ERE)', '5×10⁻¹⁵ Subspace Parity', 'r = −0.69 Symmetry Finding'],
    workstreams: [
      {
        step: '01 · SINGULARITY DIAGNOSIS',
        title: '1,500× Eigenspectrum Collapse & p = 15–17 Invariance',
        detail:
          'Proved textbook Fisherface (p = n − c) collapses to 53.8–75.2% as S_w tail eigenvalues drop 1,500×; leave-one-view-out CV reveals optimal pre-LDA dimension holds near p = 15–17 across n = 60–720, while ERE’s hyperbolic spectral tail model wins in the extreme 3-view (120°) regime (87.74%).',
      },
      {
        step: '02 · VIEWPOINT GEOMETRY',
        title: 'Angular Gap Gains (+9.8 pp) & Half-Turn Symmetry Effect',
        detail:
          'Showed subspace methods deliver largest gains between stored views (+9.8 pp at 20° gap with 8 views) and explained why 3 views (120°) beat 4 views (90°) for raw pixels via 180° object symmetry (per-object correlation r = −0.69).',
      },
      {
        step: '03 · NUMERICAL VERIFICATION',
        title: 'Zero-sklearn SVD / Cholesky / Subspace-Trick ERE Suite',
        detail:
          'Verified exact prediction parity against scikit-learn, exact within-class whitening, and full-space vs. PCA-subspace ERE equivalence to 5×10⁻¹⁵ max relative distance error across resolution (16²–128²) and random-split ablations.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/coil20-eigenspectrum.png',
        caption: 'Within-class scatter eigenspectrum showing the 1,500× tail drop vs. ERE’s hyperbolic regularization and null-space floor.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/coil20-view-gap.png',
        caption: 'Recognition accuracy vs. angular gap to nearest training view, peaking at +9.8 pp gain in the widest unseen gaps.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/coil20-symmetry.png',
        caption: 'Per-object half-turn (180°) symmetry explains why 3 views (120°) outperform 4 views (90°) under raw matching (r = −0.69).',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/coil20-basis.png',
        caption: 'Visual comparison of learned PCA, Fisherface (LDA), and ERE eigen-bases.',
        contain: true,
      },
    ],
    tags: ['NumPy / SciPy', 'PCA', 'Fisherface (LDA)', 'ERE', 'Numerical Linear Algebra'],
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
    venue: 'Undergraduate Research Technical Report · NTU · 2025',
    title: 'Prototypical-Network-Based Out-of-Distribution Species Detection for Rainforest',
    authors: 'Yuhong Chen · Forest Recovery Digital Companion (supervised by Dr. Ji-Jon Sit)',
    note: 'Few-shot OOD canopy classification on 8-band Singapore UAV imagery using CLIP ViT-B/32, multi-view sampled-mean scoring, and Wasserstein-regularized 9-statistic ensembling (84% OOD accuracy, ROC AUC 0.9271).',
    code: 'https://github.com/ForthgoerGa/Prototypical-Network-Based-Out-of-Distribution-Species-Detection-for-Rainforest',
    workUrl: '/work/ureca-ood',
  },
];
