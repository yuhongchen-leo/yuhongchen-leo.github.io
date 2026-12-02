export interface WorkstreamPoint {
  label: string;
  text: string;
}

export interface WorkstreamItem {
  step: string;
  title: string;
  points: WorkstreamPoint[];
}

export interface PipelineStep {
  tag: string;
  name: string;
  detail: string;
  accent?: boolean;
}

export interface PipelineFlow {
  title: string;
  subtitle: string;
  steps: PipelineStep[];
}

export interface BeforeAfterShowcase {
  title: string;
  beforeLabel: string;
  beforeImg: string;
  beforeCaption: string;
  afterLabel: string;
  afterImg: string;
  afterCaption: string;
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
  pipelineFlow?: PipelineFlow;
  beforeAfter?: BeforeAfterShowcase;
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
  featuredProof?: {
    title: string;
    tag: string;
    detail: string;
    image: string;
    liveUrl: string;
    liveLabel: string;
    proofHref: string;
    proofLabel: string;
  };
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
    featuredProof: {
      title: 'NTU-Planner (ntu-planner.com)',
      tag: 'Live · Student Tool',
      detail:
        'Built & launched a constraint-based NTU STARS timetable scheduler with live course-vacancy monitoring that skips full indexes automatically.',
      image: '/images/ntu-planner-proof.jpg',
      liveUrl: 'https://ntu-planner.com/',
      liveLabel: 'Visit ntu-planner.com ↗',
      proofHref: '/images/ntu-planner-proof.jpg',
      proofLabel: 'Launch card ↗',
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
      'In cross-embodiment manipulation, data distribution is the model. I built and operated the closed-loop data engine behind RoboScience’s unified grasp policy — diagnosing embodiment coverage gaps from sim and real rollouts, hardening Isaac Gym PPO, building a 0-to-1 analytic tiny-object pipeline, and orchestrating both across 35 nodes / 280 GPUs.',
    metrics: ['35 Nodes / 280 GPUs', '250.2M+ Grasp Samples', '10.63M+ Tiny (1 cm³)', '0.00 mm Tripod IK Error'],
    pipelineFlow: {
      title: 'Closed-Loop Data Engine Architecture',
      subtitle: 'Coverage-driven generation tying physical failure modes directly to 280-GPU synthesis.',
      steps: [
        { tag: '01 · AUDIT', name: 'Gap Analysis', detail: 'Per-hand & scale coverage audit from sim + real rollouts' },
        { tag: '02 · RL ENGINE', name: 'Isaac Gym PPO', detail: 'Friction-cone + hold-stability rewards (~3M steps, 3× faster)', accent: true },
        { tag: '03 · ANALYTIC', name: '0-to-1 Tiny Pipeline', detail: '12k contacts → batched cuRobo IK → Isaac SimFilter (1 cm³)', accent: true },
        { tag: '04 · CLUSTER', name: '280-GPU Scheduler', detail: 'Atomic mkdir claims, heartbeats, auto-retry across 35 nodes' },
      ],
    },
    specTable: {
      title: 'Data Engine & Cluster Production Benchmarks',
      headers: ['Subsystem', 'Before / Baseline', 'Shipped Result', 'Scale & Scope'],
      rows: [
        ['Isaac Gym PPO Synthesis', '>10M steps · 51.7% collapse · <0.2 hard pairs', '~3M steps (3× faster) · >0.5 hard pairs', '123.96M raw grasps audited'],
        ['0-to-1 Tiny-Object Pipeline', '12.3 mm IK tip error · 93% GPU idle', '0.00 mm IK tip error · 1.000 palm align', '10.63M+ SimFilter grasps (5 hands, ≥1 cm³)'],
        ['Dynamic GPU Scheduler', 'Manual node scripts & stale locks', 'Zero-dep atomic claims + live heartbeats', '35 nodes / 280 GPUs (224× A100 + 56× A800)'],
        ['Unified Dataset & Storage', 'Split RL / analytic / policy codebases', 'One pinned repo · 41.57 TiB purged cleanly', '250.2M+ total training grasp samples'],
      ],
    },
    workstreams: [
      {
        step: '01 · CLOSED-LOOP FLYWHEEL',
        title: 'Coverage-Driven Synthesis & Unified Production Repo',
        points: [
          { label: 'Bottleneck', text: 'Separate RL, analytic, and policy codebases made dataset lineage hard to reproduce.' },
          { label: 'Engineering', text: 'Consolidated all generators and replay samplers into one pinned repo driven by per-hand/scale coverage audits.' },
          { label: 'Impact', text: 'Fed 250.2M+ provenance-tracked grasps directly into weighted-replay multi-hand training.' },
        ],
      },
      {
        step: '02 · ISAAC RL HARDENING',
        title: 'Eliminating 51.7% PPO Collapse & Cutting Convergence 3×',
        points: [
          { label: 'Diagnosis', text: 'Audited 123.96M raw grasps and traced a 51.7% power-grasp collapse to parallel-env physics blow-ups.' },
          { label: 'Engineering', text: 'Redesigned hold-stability + Coulomb friction-cone antipodal rewards, asynchronous resets, and prior poses.' },
          { label: 'Impact', text: 'Cut PPO convergence from >10M to ~3M steps and lifted hard hand–object pairs from <0.2 to >0.5.' },
        ],
      },
      {
        step: '03 · 0-TO-1 TINY-OBJECT PIPELINE',
        title: 'Antipodal / Tripod Synthesis + Batched cuRobo IK (1 cm³)',
        points: [
          { label: 'Architecture', text: 'Built stable-pose → 12k antipodal/tripod contacts → dual-stage batched cuRobo IK → 117-sphere pruning → Isaac SimFilter.' },
          { label: 'Profiling', text: 'Eliminated 93% GPU idle caused by CPU thread contention across batched IK workers.' },
          { label: 'Impact', text: 'Dropped IK tip error from 12.3 mm to 0.00 mm across 10.63M+ verified grasps down to 1 × 1 × 1 cm³.' },
        ],
      },
      {
        step: '04 · 280-GPU SCHEDULER & OPS',
        title: 'Fault-Tolerant Dynamic Scheduling Across 35 Nodes',
        points: [
          { label: 'Scheduler', text: 'Zero-dependency shared-filesystem orchestrator with atomic mkdir claiming, per-GPU worker packing, and stale-claim release.' },
          { label: 'Reliability', text: 'Added live heartbeats, log-verified completion, node-local JIT caches, and automatic checkpoint resume.' },
          { label: 'Governance', text: 'Managed 224× A100 + 56× A800 throughput while cleanly purging 41.57 TiB / 781k intermediate artifacts.' },
        ],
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
      'Owned company-side training, scaling, diagnostics, and sim-to-real transfer for RoboScience’s T(R,O)-line heterogeneous Graph Transformer Diffusion Policy — encoding URDF link nodes and single-view point clouds to diffuse link-level SE(3) transforms across 11 dexterous hands and 1 parallel gripper in a single 200M checkpoint.',
    metrics: ['12 Embodiments · 200M', '89% Mean Real-World', '>90% xHand Pro (60 Obj)', '72.6 mm → 6.2 mm IK Gap'],
    specTable: {
      title: 'Unified Policy Scaling, Conditioning & Sim-to-Real Verification',
      headers: ['Milestone', 'Metric / Protocol', 'Measured Outcome', 'Key Technical Driver'],
      rows: [
        ['Unified 200M Checkpoint', '12 embodiments (11 hands + 1 gripper)', '89% mean real-world · 87.96% sim', 'FullCoverageReplaySampler (416.5k steps); matches 1B'],
        ['Single-View Perception Fix', 'Real tabletop bottle IK error', '72.6 mm / 115.9° → 6.2 mm / 6.86°', 'Train/deploy cloud alignment + collapse filter (<65 pts)'],
        ['Real Hardware Reliability', 'xHand Pro repeated-trial eval', '>90% across 60 real objects', 'Live WAIC open-set tests incl. first-attempt Wuji cap'],
        ['Conditioned Inference', 'Top / side / oblique approach control', 'Zero retraining required', 'Training-free DDIM palm-normal + yaw guidance'],
      ],
    },
    workstreams: [
      {
        step: '01 · GRAPH DIFFUSION & DIAGNOSTICS',
        title: 'Link-Level SE(3) Diffusion & Viser Raw-vs-IK Tooling',
        points: [
          { label: 'Representation', text: 'Encoded URDF link nodes + VQ-VAE single-view point-cloud tokens in a heterogeneous graph diffusing relative SE(3) transforms.' },
          { label: 'Diagnostics', text: 'Built interactive Viser tooling overlaying raw diffused links vs. PyRoKi IK meshes with per-step denoising playback.' },
          { label: 'Impact', text: 'Isolated root drift, low-iteration IK penetration, and OOD cloud blow-ups (cutting xArm gripper IK error to 1.2 mm / 1.28°).' },
        ],
      },
      {
        step: '02 · UNIFIED 200M SCALING',
        title: 'Capacity Sweeps, Replay Balancing & 10-Hand Benchmark',
        points: [
          { label: 'Scaling', text: 'Ran capacity sweeps proving 200M (87.96% sim) matches 1B accuracy while staying fast enough for real-robot inference.' },
          { label: 'Training', text: 'Built a checkpointable two-phase FullCoverageReplaySampler up to 416.5k steps across 12 embodiments on A100 80GB.' },
          { label: 'Benchmark', text: 'Standardized a 10-hand Isaac lift + collision suite (1,000 objects × 20 grasps/hand) feeding gaps back to the data flywheel.' },
        ],
      },
      {
        step: '03 · CONDITIONED INFERENCE',
        title: 'Training-Free DDIM Palm-Normal + Yaw Guidance',
        points: [
          { label: 'Need', text: 'Real deployment requires selectable top, side, or oblique approach vectors without retraining per constraint.' },
          { label: 'Method', text: 'Applied progress-ramped rigid orientation corrections to predicted clean poses inside each DDIM step, re-deriving noise for consistency.' },
          { label: 'Extension', text: 'Implemented a parallel zero-initialized 5-D learned conditioning adapter for tight multi-constraint scenes.' },
        ],
      },
      {
        step: '04 · SIM-TO-REAL & ACTION DECODERS',
        title: 'Single-View Alignment (>90% Real) & Trajectory Decoders',
        points: [
          { label: 'Perception Fix', text: 'Aligned single-view point clouds and added a collapse filter (<65 unique points), cutting real bottle IK error from 72.6 mm to 6.2 mm.' },
          { label: 'Real-Robot Eval', text: 'Achieved >90% repeated-trial xHand Pro success across 60 real objects and supported live WAIC open-set demos.' },
          { label: 'Decoders', text: 'Built GRU & stateless graph action decoders on frozen scene tokens trained from 435 real execution logs.' },
        ],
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
      'As lead committer (226 commits) for Embodio-NTU, I evolved lingbot-vla-v2-6b into PrismLingBot — routing LingBot’s visual-language prefix into PrismWAM-Star’s Mixture-of-Transformers depth and action streams, lifting overall RoboTwin 2 success by +12.9 pp (+17.0 pp randomized) over standalone VLA.',
    metrics: ['92.4% Clean (462/500)', '69.2% Randomized', '80.8% Overall · 50 Tasks', '+17.0 pp Random Gain'],
    pipelineFlow: {
      title: 'PrismLingBot Hybrid VLA + World-Model Fusion',
      subtitle: 'Zero-gate-parity checked convex prefix injection into PrismWAM-Star’s 3-stream MoT.',
      steps: [
        { tag: '01 · VLM PREFIX', name: 'LingBot VLA 2 (6B)', detail: 'Multi-view RGB + instruction tokens (unfrozen in V3)' },
        { tag: '02 · FUSION', name: 'Convex Gate + Rank-8', detail: '40 learned gate offsets + rank-8 segment residuals', accent: true },
        { tag: '03 · WORLD MODEL', name: 'PrismWAM-Star MoT', detail: 'Joint depth prediction sidecar + 3-stream action head', accent: true },
        { tag: '04 · CONTROL', name: 'RTC / Crossfade', detail: 'k=35 linear overlap smoothing (−23.1% overlap MSE)' },
      ],
    },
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
        points: [
          { label: 'Architecture', text: 'Verified zero-gate parity before routing LingBot’s VLM prefix into Star’s depth expert via convex replacement + 40 gate offsets (V2).' },
          { label: 'Training', text: 'Unfroze the prefix with rank-8 segment residuals (V3, 905 updates on 8× B300) alongside calibrated depth sidecars and velocity regularization.' },
          { label: 'Impact', text: 'Reached 92.4% clean / 69.2% randomized / 80.8% overall across all 50 RoboTwin 2 tasks.' },
        ],
      },
      {
        step: '02 · PAIRED DIAGNOSTICS',
        title: '3,000-Episode Matched-Seed Flip Analysis',
        points: [
          { label: 'Harness', text: 'Engineered matched-seed, matched-instruction, matched-noise evaluation across clean_seen and random_unseen splits.' },
          { label: 'Discovery', text: 'Exposed 66–75 bidirectional single-checkpoint flips hidden underneath flat aggregate success rates.' },
          { label: 'Impact', text: 'Guided rigorous prefix checkpoint selection instead of noisy single-metric cherry-picking.' },
        ],
      },
      {
        step: '03 · ACTION-CHUNK SMOOTHING',
        title: 'ΠGDM Real-Time Chunking (RTC) & Fixed-Noise Crossfade',
        points: [
          { label: 'Ablation', text: 'Benchmarked execution horizons (k=10/35/50) and compared ΠGDM RTC against fixed-noise linear crossfade (k=35, 15-action overlap).' },
          { label: 'Smoothness', text: 'Cut replan-boundary overlap MSE by 23.1% and boundary RMSE by 11.1%.' },
          { label: 'Impact', text: 'Lifted 6-task randomized unseen-instruction success from 27.5% to 31.7%.' },
        ],
      },
      {
        step: '04 · BIT-EXACT FSDP2 RESUME',
        title: 'Deterministic 8× A100 Real-Robot Training Contract',
        points: [
          { label: 'Bug Hunt', text: 'Built a masked 31D dual-camera contract and traced a subtle mid-epoch dataloader CPU RNG leak.' },
          { label: 'Fix', text: 'Isolated sampler randomness with fork_rng across distributed FSDP2 workers.' },
          { label: 'Verification', text: 'Proved 0.0 loss/grad delta on resume across 13,412 model + 19,973 optimizer DCP checkpoint chunks.' },
        ],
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
      'Independently built and deployed a 100% on-device zero-shot facility inspection stack inside Delta’s Ranger Mini / AIDEN patrol robot — co-selecting sensors and detectors for Jetson Orin RAM budgets, transforming detections into stabilized 3D tf2 goals, and executing multi-view local Gemma 3 compliance checks.',
    metrics: ['~97% Field Detection', '~83% Approach Success', '27.6% Orin RAM (0.81 s)', '~70 NTU Field Trials'],
    pipelineFlow: {
      title: '100% On-Device Jetson Orin Patrol Stack',
      subtitle: 'All perception, 3D localization, navigation, and VLM compliance judging run locally on Orin.',
      steps: [
        { tag: '01 · SENSOR', name: 'Orbbec Femto Bolt', detail: 'Hardware-registered RGB-D + ApproximateTime QoS sync' },
        { tag: '02 · DETECT', name: 'OWLv2 Zero-Shot', detail: '0.79 mIoU · 0.81 s · 27.6% Orin RAM', accent: true },
        { tag: '03 · APPROACH', name: '3D Pinhole → Nav2', detail: 'Stabilized tf2 fixed-stand-off goal (~83% field success)' },
        { tag: '04 · JUDGE', name: 'Local Gemma 3 VLM', detail: '1–4 view rule-level compliance report (no cloud)', accent: true },
      ],
    },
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
        points: [
          { label: 'Benchmark', text: 'Built a matched-viewpoint testbed comparing Orbbec Femto Bolt vs. Gemini 2 across 8 open-vocabulary detectors on live Orin hardware.' },
          { label: 'Decision', text: 'Co-selected OWLv2 + Femto Bolt (0.79 mIoU, 0.809 s, 27.6% RAM — saving >10 pp shared RAM vs. Grounding DINO).' },
          { label: 'Impact', text: 'Left ample RAM/compute headroom for concurrent SLAM, Nav2, and local VLM execution.' },
        ],
      },
      {
        step: '02 · ON-DEVICE ROS 2 + VLM JUDGE',
        title: 'Zero-Shot Detection → 3D Pinhole Goal → Local Gemma 3',
        points: [
          { label: 'Pipeline', text: 'Wrapped OWLv2 in a ROS 2 Humble node projecting registered depth into fixed-stand-off Nav2 approach goals.' },
          { label: 'Compliance', text: 'Captured 1–4 close-up viewpoints per asset for structured rule-level judging with local Gemma 3.' },
          { label: 'Accuracy', text: 'Reached 80% object-status and 90% scene-level correctness in close-up screening across 8–10 asset classes.' },
        ],
      },
      {
        step: '03 · SIM-TO-REAL & TF SYNC',
        title: 'Ranger Mini Gazebo Twin & Hardware TF Stabilization',
        points: [
          { label: 'Digital Twin', text: 'Built a single-launch Gazebo / Nav2 / AMCL simulator supporting both Ackermann and omniwheel profiles.' },
          { label: 'Hardware Fix', text: 'Eliminated cm-scale 3D target jitter via camera QoS tuning, ApproximateTime RGB-depth sync, and hardware registration.' },
        ],
      },
      {
        step: '04 · FIELD ROOT-CAUSING',
        title: 'Stage-Decomposed Campus Trials (~70 Runs)',
        points: [
          { label: 'Field Metrics', text: 'Logged detection (~97%), stand-off approach (~83%), and VLM judgment independently across ~70 indoor/outdoor NTU runs.' },
          { label: 'Diagnosis', text: 'Traced downstream compliance errors to oblique stand-off pose error and recessed fine details (e.g. gauge needles).' },
        ],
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
      'Built a sub-$160 automated computational film digitizer solving both macro optomechanics and physical color-negative restoration inside a compact enclosure — combining a 1/16-microstepping dual-axis gantry, a 10-stage linear 12-bit Bayer-RAW inversion pipeline, and a streaming PC/Pi FastAPI backend orchestrated by VLM agents.',
    metrics: ['4104×3447 4K Scans', '<0.1 mm / <5 px Alignment', '10-Stage 12-Bit RAW', '$158 BOM · 29 Unit Tests'],
    beforeAfter: {
      title: '10-Stage 12-Bit Bayer-RAW Optical-Density Restoration',
      beforeLabel: 'Before · Raw Orange-Masked Negative',
      beforeImg: '/images/film-norway-neg.jpg',
      beforeCaption: '40-tile orange-masked color negative prior to flat-fielding, optical-density transform, and dye unmixing.',
      afterLabel: 'After · Physical RAW Restored Positive',
      afterImg: '/images/film-norway-pos.jpg',
      afterCaption: 'Restored positive after linear Bayer-RAW D = −ln(T) density transform, 3×3 dye-crosstalk unmixing, and Lab tone mapping.',
    },
    specTable: {
      title: 'Hardware, Optical & Streaming Compute Verification',
      headers: ['Subsystem', 'Specification / Test Protocol', 'Verified Result'],
      rows: [
        ['Opto-Mechanical Gantry', '4×4 macro stack (IMX477 12 MP + 25 mm f/1.4, 8.75 cm WD)', '4104×3447 4K · <0.1 mm homing · <5 px seams (24 pairs)'],
        ['Thermal Soak Test', '2-hour continuous 12 MP RAW capture inside enclosure', '0 dropped frames at 68.4 °C steady state · $158 total BOM'],
        ['Physical RAW Pipeline', '10-stage linear Bayer-RAW + VLM agent parameter tuning', '<30 s/tile · 9 quality metrics · 14 params · 29 unit tests'],
        ['Streaming Backend Pivot', 'Per-tile LAN streaming (Pi :5000 → PC :8000) vs. AWS Lambda', '851 ms local compute vs. ~257 s cloud upload (320.9 MB)'],
      ],
    },
    workstreams: [
      {
        step: '01 · OPTO-MECHANICAL MACRO STACK',
        title: '4×4 Orthogonal Macro Stitching & Thermal Validation',
        points: [
          { label: 'Design Pivot', text: 'Replaced distorted full-frame capture with 4×4 macro stitching (8.75 cm working distance, 0.4× magnification, 0.625 µm/step).' },
          { label: 'Reliability', text: 'Passed 2-hour continuous 12 MP RAW thermal soak with 0 dropped frames at 68.4 °C.' },
          { label: 'Precision', text: 'Verified <0.1 mm return-to-origin repeatability and <5 px serpentine seam error across 24 tile pairs.' },
        ],
      },
      {
        step: '02 · PHYSICAL RAW + AGENTIC VLM',
        title: '12-Bit Optical-Density Pipeline & Tiered VLM Orchestrator',
        points: [
          { label: 'Physics', text: 'Implemented linear Bayer-RAW flat-fielding, D = −ln(T) optical density, 3×3 dye-crosstalk unmixing, and Lab zoned curves (<30 s/tile).' },
          { label: 'Agents', text: 'Paired Classifier / Evaluator / Decision agents (Gemini / GPT-5) scoring 9 visual metrics and tuning 14 parameters.' },
          { label: 'Testing', text: 'Covered core optical-density transforms and agent orchestration contracts with 29 automated unit tests.' },
        ],
      },
      {
        step: '03 · STREAMING ARCHITECTURE PIVOT',
        title: 'Diagnosing 26.7% Synthetic-DNG Corruption → Per-Tile Streaming',
        points: [
          { label: 'Root Cause', text: 'Audited stitched giant DNGs and proved 26.7% zero-padding below black level + 12.2% clipped backlight broke inversion physics.' },
          { label: 'Fix', text: 'Pivoted to per-tile DNG streaming (Pi :5000 → PC FastAPI :8000) with first-3-tile global bootstrap voting.' },
          { label: 'Latency Proof', text: 'Demonstrated local LAN beats AWS Lambda by >300× on end-to-end transfer (320.9 MB upload ~257 s vs. 851 ms compute).' },
        ],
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
      'Upstream ReCAP (Cosmos-Predict2.5-2B) relies on privileged 10D simulator object state to retrieve 8-step demo chunks. Without touching policy checkpoints or residual statistics, I built a cryptographically auditable retrieval and 50-seed ablation harness spanning 10+ strategies across isolated Qwen3-VL workers and Cosmos’s native frozen Wan2.1 video VAE.',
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
        points: [
          { label: 'Isolation', text: 'Decoupled Qwen3-VL 2B/8B encoders/rerankers into persistent subprocess workers communicating lossless PNGs over JSON-lines.' },
          { label: 'Integrity', text: 'Replaced silent NULL fallbacks with strict fail-fast aborts and bound every embedding index with SHA-256 provenance checksums.' },
          { label: 'Verification', text: 'Passed 48 pytest unit tests and verified 38/38 byte-identical K=1 parity against upstream ReCAP.' },
        ],
      },
      {
        step: '02 · FAILURE DIAGNOSIS',
        title: 'Diagnosing Visual Regression & Surgical Query-Only Alignment',
        points: [
          { label: 'Smoke Audit', text: '4-seed smoke checks caught Qwen-2B K=32 flipping 123/124 Top-1 picks (57.8 ms p50 vs. 1.5 ms; 4.0 GiB worker peak), dropping coverage 83.9% → 52.2%.' },
          { label: 'Root Causes', text: 'Isolated BF16 batch numerical drift (0.999529 cosine) and pusher visual appearance shift between demos and rollouts.' },
          { label: 'Fix', text: 'Added a query-only Pymunk blue_circle draw override isolating appearance shift without modifying policy pixels or physics.' },
        ],
      },
      {
        step: '03 · DENSE VIDEO & TWO-STAGE RERANK',
        title: 'Stride-1 Causal Pools, Scale-Invariant RBF Fusion & FP32 Logits',
        points: [
          { label: 'Temporal Pool', text: 'Built sharded stride-1 causal 8-frame video pools (24,397 endpoints) capturing motion direction rather than static frames.' },
          { label: 'Fusion', text: 'Replaced pool-dependent min-max normalization with fixed scale-invariant RBF similarity exp(-d²).' },
          { label: 'Reranker', text: 'Cast Qwen3-VL-Reranker projections to FP32 pre-sigmoid logits to eliminate BF16 sigmoid saturation ties.' },
        ],
      },
      {
        step: '04 · ZERO-EXTRA-BACKBONE WAN2.1 VAE',
        title: '1+4k Temporal Adaptation & Calibrated 4D Proprio Injection',
        points: [
          { label: 'Reuse', text: 'Tapped Cosmos’s own frozen Wan2.1 VAE deterministic posterior mean without perturbing policy RNG state.' },
          { label: 'Padding', text: 'Prepended one boundary frame to satisfy 1+4k=9-frame temporal convolutions (37,632-D GPU index, zero extra model VRAM).' },
          { label: 'Proprio', text: 'Injected object-GT-free 4D agent state (px, py, vx, vy) guarded by a 0.02 visual cosine-gap threshold.' },
        ],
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
      'Built the foundational simulation and tactile data infrastructure at NTU PINE Lab — reconstructing the physical UR5e + 22-DoF SharpaWave test-tube workcell in USD for Isaac Lab, implementing a CUDA-vectorized analytical 240×240×3 Tacmap perturbation pipeline across 612 parallel environments, and validating sim demo teachers.',
    scopeNote:
      'Scope: Documents the completed Real2Sim USD workcell, analytical Tacmap tactile dataset pipeline, and simulation validation. Closed-loop tactile failure recovery and real-robot deployment are ongoing research phases.',
    metrics: ['22-DoF Sharpa + UR5e USD', '612 Parallel CUDA Envs', '240 Hz Trace + 240² Tacmap', '94% / 86.5% Sim Teachers'],
    specTable: {
      title: 'Workcell Fidelity, Tactile Throughput & Sim Teacher Validation',
      headers: ['Component', 'Configuration / Verification', 'Measured Result'],
      rows: [
        ['Real2Sim USD Workcell', 'UR5e + 22-DoF SharpaWave + 21/6-hole racks (30–31 mm)', '31-case randomized RTX validation · audited hardware PD gains'],
        ['Analytical Tacmap Engine', 'Official pad geometry · 280 N/m compliant contact · CUDA', '612 parallel envs · 240 Hz traces + 24 Hz 240×240×3 Tacmaps'],
        ['Perturbation Sweep', '17 screened grasp poses · zero-integral isotropic 6D wrenches', 'Synchronized contact-loss & slip deformation ground truth'],
        ['Sim Data Teachers', 'Analytic IK insertion + privileged RL pick/plug teachers', '0.016 mm radial IK offset · 94/100 pick · 86.5% plug (sim)'],
      ],
    },
    workstreams: [
      {
        step: '01 · REAL-TO-SIM USD WORKCELL',
        title: 'Metre-Scale Digital Twin, Audited PD & Photometric Calibration',
        points: [
          { label: 'Reconstruction', text: 'Rebuilt physical bench, UR5e + 22-DoF SharpaWave hand, 21-hole source / 6-hole target racks, and helical-cap tube in USD.' },
          { label: 'Calibration', text: 'Audited hardware PD gains and matched desk/wrist camera extrinsics & lighting against physical lab footage.' },
          { label: 'Predicates', text: 'Added randomized dual-rack layouts (31-case RTX check) and independent post-release physical seating predicates.' },
        ],
      },
      {
        step: '02 · ANALYTICAL TACMAP PIPELINE',
        title: 'Verified 240×240×3 Fingertip Maps & Isotropic 6D Perturbations',
        points: [
          { label: 'Tactile Model', text: 'Built a ray-penetration Tacmap adapter matching Sharpa pad geometry, uint8 quantization, and 280 N/m compliant contact.' },
          { label: 'Perturbations', text: 'Screened 17 grasp poses and ran unbiased zero-integral 6D wrench pulses capturing 240 Hz traces + 24 Hz fingertip Tacmaps.' },
          { label: 'Throughput', text: 'Vectorized tactile acquisition in CUDA to scale cleanly to 612 parallel Isaac Lab environments.' },
        ],
      },
      {
        step: '03 · SIM DATA GENERATORS & TELEMETRY',
        title: 'Validated Pick/Plug Teachers & Skill-Boundary Telemetry',
        points: [
          { label: 'Sim Teachers', text: 'Verified the scene as a demo engine: analytic IK insertion reached 0.016 mm radial offset; privileged RL teachers hit 94/100 pick and 86.5% plug in sim.' },
          { label: 'Diagnostics', text: 'Instrumented execution-harness telemetry cleanly separating visual-grounding rejections from wrist-occluded approach timeouts.' },
        ],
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
      'Few-shot open-set ecological monitoring fails when in-distribution and novel canopy species overlap in ViT embedding space. On 8-band Singapore UAV orthomosaics (152 polygons, 19 species across 2 parks), I built a frozen CLIP ViT-B/32 + Prototypical Network ensemble that lifted OOD accuracy from 66% to 84% (ROC AUC 0.9271).',
    metrics: ['84% OOD Accuracy (+20 pp)', 'ROC AUC 0.9271', '8-Band Singapore UAV', '5–20% Overlap Cut'],
    specTable: {
      title: 'ID / OOD Similarity Overlap & Open-Set Detection Comparison',
      headers: ['Scoring Strategy', 'Split 1 Overlap ↓', 'Split 2 Overlap ↓', 'Key Takeaway'],
      rows: [
        ['Direct CLIP ViT-B/32 Prototype', '0.2382', '0.1496', 'Baseline 66% OOD accuracy; sensitive to canopy angle variance'],
        ['Multi-View Sampled-Mean', '0.2964', '0.1856', 'Cuts ImageNet-1K overlap 6–11%, but sensitive on unstable draws'],
        ['Wasserstein 9-Stat Ensemble (Ours)', '0.2355 (Best)', '0.1385 (Best)', '84% OOD accuracy (+20 pp) · ROC AUC 0.9271 · 5–20% lower overlap'],
      ],
    },
    workstreams: [
      {
        step: '01 · 8-BAND UAV CURATION',
        title: 'Multispectral Pseudo-RGB Mapping & Open-Set Sampling',
        points: [
          { label: 'Dataset', text: 'Curated Chestnut & Casuarina Nature Park orthomosaics via Rasterio (152 ground-truthed canopy polygons across 19 species).' },
          { label: 'Spectral Mapping', text: 'Mapped wideband Red, Green, and Red-Edge (bands 0, 1, 7) to preserve chlorophyll cues for frozen CLIP ViT-B/32 with 20-shot support sets.' },
        ],
      },
      {
        step: '02 · OVERLAP REDUCTION',
        title: 'Multi-View Sampled-Mean & Wasserstein 9-Statistic Ensemble',
        points: [
          { label: 'Calibration', text: 'Selected OOD decision thresholds via ROC / Youden’s J (AUC = 0.9271) instead of brittle fixed similarity cutoffs.' },
          { label: 'Ensembling', text: 'Trained a Wasserstein-regularized 9-feature weighting head (Direct weight 0.8348 + dispersion stats) cutting overlap another 5–20%.' },
          { label: 'Impact', text: 'Lifted real-world OOD canopy detection accuracy from 66% to 84%, outperforming naive averaging even on noisy splits.' },
        ],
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
      'Why does textbook Fisherface (p = n − c) underperform raw pixels by up to 31 pp when only 3–8 viewpoints per object exist? Implemented from scratch in ~200 lines of NumPy/SciPy with zero-leakage leave-one-view-out CV, this study diagnoses the 1,500× within-class eigenspectrum collapse and maps the exact regime boundary between CV-LDA and Eigenfeature Regularisation (ERE).',
    metrics: ['95.43% @ 8 Views (CV-LDA)', '87.74% @ 3 Views (ERE)', '5×10⁻¹⁵ Subspace Parity', 'r = −0.69 Symmetry Finding'],
    specTable: {
      title: 'Sparse-View Subspace Regimes (COIL-20 · 20 Seeded Splits)',
      headers: ['Method', '3 Views (120° Gap)', '8 Views (45° Gap)', 'Spectral Behavior'],
      rows: [
        ['Textbook Fisherface (p = n − c)', '53.8% (Collapses)', '75.2% (Collapses)', 'S_w tail drops 1,500×; inversion amplifies noise'],
        ['CV-Truncated PCA + LDA', 'Competitive', '95.43% (Best)', 'Optimal pre-LDA dim holds invariant at p = 15–17'],
        ['Eigenfeature Regularisation (ERE)', '87.74% (Best)', 'Near-parity', 'Hyperbolic spectral tail model verified to 5×10⁻¹⁵'],
      ],
    },
    workstreams: [
      {
        step: '01 · SINGULARITY DIAGNOSIS',
        title: '1,500× Eigenspectrum Collapse & p = 15–17 Invariance',
        points: [
          { label: 'Diagnosis', text: 'Proved textbook Fisherface (p = n − c) collapses to 53.8–75.2% because within-class scatter tail eigenvalues drop 1,500×.' },
          { label: 'Regime Map', text: 'Leave-one-view-out CV showed optimal pre-LDA truncation holds near p = 15–17 (95.43% @ 8 views), while ERE wins at 3 views (87.74%).' },
        ],
      },
      {
        step: '02 · VIEWPOINT GEOMETRY',
        title: 'Angular Gap Gains (+9.8 pp) & Half-Turn Symmetry Effect',
        points: [
          { label: 'Gap Gains', text: 'Subspace methods deliver their largest gains mid-way between stored views (+9.8 pp at 20° angular gap with 8 views).' },
          { label: 'Symmetry Paradox', text: 'Explained why 3 views (120°) beat 4 views (90°) under raw matching via 180° object half-turn symmetry (r = −0.69).' },
        ],
      },
      {
        step: '03 · NUMERICAL VERIFICATION',
        title: 'Zero-sklearn SVD / Cholesky / Subspace-Trick ERE Suite',
        points: [
          { label: 'Implementation', text: 'Implemented PCA, LDA, and subspace-trick ERE from scratch in ~200 lines of NumPy/SciPy.' },
          { label: 'Precision', text: 'Verified exact prediction parity vs. scikit-learn and full-space vs. PCA-subspace ERE equivalence to 5×10⁻¹⁵ relative error.' },
        ],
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
