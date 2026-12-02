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
  metrics: string[];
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
    kicker: 'DATA IS THE MODEL · ROBOSCIENCE',
    title: 'Data Flywheel & Distributed Systems',
    metric: '280 GPUs · 250M+ Grasps',
    desc: 'Built a fault-tolerant 35-node dynamic GPU scheduler, optimized Isaac RL PPO synthesis (>10M → ~3M steps), and engineered a 0-to-1 antipodal tiny-object pipeline (10.6M+ verified down to 1 cm³).',
    href: '/work/data-flywheel',
    cta: 'Open Data Flywheel',
  },
  {
    kicker: 'POLICY & DEPLOYMENT · ROBOSCIENCE',
    title: 'Cross-Embodiment Manipulation Policies',
    metric: '12 Hands · 89% Real-World',
    desc: 'Owned full-loop training and productionization of the T(R,O)-line 200M SE(3) graph diffusion policy, plus training-free palm-normal/yaw DDIM conditioned inference for real-robot transfer.',
    href: '/work/cross-embodiment-diffusion',
    cta: 'Open Policy Workstream',
  },
  {
    kicker: 'VLA · WORLD MODELS · EDGE ROBOTS',
    title: 'Multimodal Policies & On-Device Autonomy',
    metric: '80.8% RoboTwin 2 · ~97% Edge',
    desc: 'Integrated LingBot VLA 2 with PrismWAM across 50 bimanual RoboTwin 2 tasks (92.4% clean), and deployed a 100% local ROS 2 + VLM inspection robot on NVIDIA Jetson Orin.',
    href: '/work/prism-lingbot',
    cta: 'Open VLA & World Models',
  },
  {
    kicker: 'AGENTIC SYSTEMS · HARNESSES',
    title: 'Embodied & Agentic Eval Harnesses',
    metric: 'Contract-Driven · Reproducible',
    desc: 'Engineered isolated multimodal retrieval & evaluation harnesses (ReCAP + Qwen3-VL / Wan VAE), contract-driven multi-agent coding workflows, and agentic hardware imaging systems.',
    href: '/work/recap-cosmos',
    cta: 'Open Retrieval Harness',
  },
];

export const EXPERIENCE = [
  {
    org: 'RoboScience',
    role: 'Algorithm Intern · Manipulation Foundation Models',
    period: 'May 2026 – Present',
    summary:
      'Owned end-to-end closed-loop iteration from synthetic data generation to real-robot deployment: 35-node / 280-GPU dynamic scheduler (250M+ grasps), Isaac PPO & 0-to-1 antipodal tiny-object pipelines, and the unified 200M T(R,O)-line cross-embodiment SE(3) graph diffusion policy with training-free DDIM conditioning.',
  },
  {
    org: 'Delta–NTU Corporate Lab',
    role: 'Robotics Intern · On-Device Perception & Autonomy',
    period: 'Jun 2025 – Jan 2026',
    summary:
      'Built and deployed a 100% local ROS 2 + VLM inspection stack (OWLv2, RGB-D pinhole localization, Nav2, Gemma 3 VLM-as-a-judge) on NVIDIA Jetson Orin across ~70 indoor/outdoor field trials.',
  },
  {
    org: 'NTU Singapore · UIUC ECE',
    role: 'Undergraduate Researcher & Open-Source Builder',
    period: '2023 – Present',
    summary:
      'Led RoboTwin 2 VLA–world-model integration (Embodio-NTU), developed multimodal retrieval & multi-agent harnesses, published few-shot OOD rainforest UAV research (NTU URECA), and shipped embedded agentic hardware.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'cross-embodiment-diffusion',
    title: 'Cross-Embodiment SE(3) Graph Diffusion & Real-Robot Transfer',
    shortTitle: 'Cross-Embodiment Graph Diffusion',
    org: 'RoboScience · T(R,O) Production Line',
    year: '2026',
    category: 'manipulation',
    badge: 'Foundation Policy · Real Robot',
    featured: true,
    videoCover: '/videos/tro-clutter-grasp.mp4',
    image: '/images/tro-real-lift.jpg',
    summary:
      'Unified 200M heterogeneous Graph Transformer Diffusion Policy across 12 hands (89% real-world success), featuring training-free palm-normal/yaw DDIM conditioned inference.',
    overview:
      'At RoboScience, I owned the company-side training, diagnostics, and real-robot productionization of the T(R,O)-line cross-embodiment dexterous grasp synthesis model. By encoding robot URDF link geometry alongside VQ-VAE tokenized object and environment point clouds into a heterogeneous graph, the policy denoises link-level SE(3) transforms via DDIM and retargets them through PyRoKi IK to wrist 6D poses and joint configurations — enabling one unified 200M checkpoint to control 11 dexterous hands and 1 gripper.',
    metrics: ['12 Embodiments', '200M Unified Policy', '89% Real-World Success', '>90% xHand Pro (60 Objects)'],
    workstreams: [
      {
        step: '01 · MODEL & SCALING',
        title: 'Closed-Loop Multi-Hand Training & Weighted Replay',
        detail:
          'Iterated from-scratch training and continuation fine-tuning driven by real-robot failure audits and coverage analysis, balancing 12 heterogeneous embodiments (xHand, xHand Pro, Wuji, xArm gripper, etc.) into one unified 200M checkpoint.',
      },
      {
        step: '02 · CONDITIONED INFERENCE',
        title: 'Training-Free Palm-Normal + Yaw DDIM Guidance',
        detail:
          'Injected geometry-guided palm rotation corrections directly into DDIM denoising steps (plus a learned 5-D condition adapter) to unlock top, side, and oblique approach control on real hardware without retraining.',
      },
      {
        step: '03 · SIM-TO-REAL ALIGNMENT',
        title: 'Single-View Point-Cloud Alignment & Viser Diagnostics',
        detail:
          'Built an interactive Viser diffusion-stage diagnostic viewer comparing raw diffused links vs. IK-retargeted hands, resolved single-view cloud collapse, and aligned training/robot preprocessing for open-set deployment (incl. WAIC demos).',
      },
      {
        step: '04 · ACTION DECODERS',
        title: 'Closure & Graph Action Decoders on Frozen Scene Tokens',
        detail:
          'Trained a recurrent GRU closure policy and a stateless graph action decoder on 435 real execution logs on top of frozen T(R,O) scene representations to bridge static grasp poses to finger closure.',
      },
    ],
    gallery: [
      {
        type: 'video',
        src: '/videos/tro-graph-decoder.mp4',
        caption: 'Open-loop replay of the graph action decoder trained on frozen T(R,O) scene tokens over real-scene point clouds.',
      },
      {
        type: 'image',
        src: '/images/tro-palm-cond.png',
        caption: 'Training-free palm-normal + yaw (+90°) conditioned grasp synthesis inside DDIM sampling (raw diffusion vs. IK hand).',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/tro-link-graph.png',
        caption: 'T(R,O) heterogeneous link–patch graph representing hand–object geometry via relative SE(3) transforms.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/tro-real-lift.jpg',
        caption: 'Physical table-clearing execution with XHand lifting an object using grasp poses generated by the T(R,O)-line model.',
      },
    ],
    tags: ['SE(3) Graph Diffusion', 'DDIM Conditioning', 'PyRoKi IK', 'Point Clouds', 'Viser', 'PyTorch'],
    links: [],
  },
  {
    slug: 'data-flywheel',
    title: '280-GPU Synthetic Data Flywheel: Isaac RL & Tiny-Object Pipeline',
    shortTitle: '280-GPU Synthetic Data Flywheel',
    org: 'RoboScience · Data Infrastructure',
    year: '2026',
    category: 'manipulation',
    badge: 'Data Infrastructure · 280 GPUs',
    featured: true,
    videoCover: '/videos/flywheel-tripod-tiny.mp4',
    image: '/images/flywheel-overview.png',
    summary:
      'Fault-tolerant 35-node / 280-GPU dynamic scheduler generating 250M+ grasp samples across optimized Isaac PPO synthesis and a 0-to-1 antipodal tiny-object pipeline (1 cm³).',
    overview:
      'In embodied foundation models, data reliability and distribution coverage directly set the policy ceiling. I designed and operated the multi-node synthetic data engine behind RoboScience’s unified grasp policy — combining an Isaac Gym PPO RL synthesis pipeline, a standalone 0-to-1 analytic antipodal/tripod generator for tiny objects, and a fault-tolerant shared-filesystem GPU scheduler spanning 35 nodes and 280 GPUs.',
    metrics: ['35 Nodes / 280 GPUs', '250.2M+ Grasp Samples', '10.63M+ Tiny Grasps (1 cm³)', 'PPO >10M → ~3M Steps'],
    workstreams: [
      {
        step: '01 · DISTRIBUTED SCHEDULER',
        title: 'Fault-Tolerant Dynamic GPU Allocation (224× A100 + 56× A800)',
        detail:
          'Built a shared-filesystem job queue with atomic mkdir task claiming, per-GPU worker packing, live heartbeats, stale-claim release, bounded retries, and resumable manifests across heterogeneous cluster nodes.',
      },
      {
        step: '02 · ISAAC RL OPTIMIZATION',
        title: 'PPO Grasp Synthesis Reward & Reset Engineering',
        detail:
          'Added hold-stability and friction-cone antipodal rewards, asynchronous resets, perturbation validation, and rebalanced prior poses — cutting convergence from >10M to ~3M steps and lifting hard-pair success from <0.2 to >0.5.',
      },
      {
        step: '03 · 0-TO-1 TINY-OBJECT PIPELINE',
        title: 'Antipodal / Tripod Contact Synthesis + Batched cuRobo IK',
        detail:
          'Engineered an end-to-end analytic pipeline (stable-pose sampling → antipodal/tripod contacts → profiled & batched dual-stage cuRobo IK → collision filtering → Isaac Sim SimFilter) producing 10.63M+ verified grasps across 5 hands down to 1 × 1 × 1 cm³.',
      },
      {
        step: '04 · DATA PROVENANCE & OPS',
        title: 'Closed-Loop Gap Analysis & Storage Governance',
        detail:
          'Unified PPO, antipodal generation, and policy training into a single pinned repository (TROE), ran coverage audits to target real-world failure gaps, and cleaned 41.57 TiB (781k files) of cluster intermediates with zero data loss.',
      },
    ],
    gallery: [
      {
        type: 'video',
        src: '/videos/flywheel-isaac-ppo.mp4',
        caption: 'Parallel Isaac Gym PPO dexterous grasp synthesis environments running on GPU.',
      },
      {
        type: 'image',
        src: '/images/flywheel-overview.png',
        caption: 'Five-stage closed-loop data flywheel: Analyze → Find gaps → Generate → Train → Deploy.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/flywheel-antipodal.png',
        caption: '0-to-1 tiny-object analytic pipeline from stable-pose sampling and antipodal/tripod contacts to cuRobo IK and SimFilter validation.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/flywheel-scheduler.png',
        caption: 'Distributed GPU scheduler architecture spanning 35 nodes / 280 GPUs with queues, dynamic allocation, claiming, heartbeats, retries, and checkpoints.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/flywheel-ppo.png',
        caption: 'PPO grasp synthesis before vs. after reward shaping and prior-pose tuning (>10M → ~3M steps, hard pairs <0.2 → >0.5).',
        contain: true,
      },
    ],
    tags: ['280-GPU Scheduler', 'Isaac Gym / Sim', 'PPO RL', 'cuRobo IK', 'Antipodal Grasp', 'Zarr'],
    links: [],
  },
  {
    slug: 'prism-lingbot',
    title: 'PrismLingBot — LingBot VLA 2 + PrismWAM Integration',
    shortTitle: 'PrismLingBot (RoboTwin 2)',
    org: 'Embodio-NTU',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · RoboTwin 2',
    featured: true,
    videoCover: '/videos/lingbot-stack-blocks.mp4',
    image: '/images/lingbot-results.png',
    summary:
      'Gated rank-8 fusion of LingBot VLA 2 visual-language prefixes into PrismWAM-Star across 50 bimanual RoboTwin 2 tasks (92.4% clean / 69.2% randomized / 80.8% overall).',
    overview:
      'As the main committer (226 commits) for Embodio-NTU in the LingBot VLA 2 Challenge, I built reproducible multi-stage fine-tuning, V6/V7 visual & occlusion augmentation, PiGDM real-time chunking inference, and the final PrismLingBot V3 integration coupling LingBot VLA 2 with PrismWAM-Star’s three-stream world model.',
    metrics: ['92.4% Clean (462/500)', '69.2% Randomized', '80.8% Overall · 50 Tasks', '226 Commits'],
    workstreams: [
      {
        step: '01 · WORLD-MODEL FUSION',
        title: 'Gated Rank-8 VLM-to-Depth Fusion Adapter',
        detail:
          'Injected LingBot VLA 2’s visual-language prefix into PrismWAM-Star’s depth expert stream while preserving joint future-depth and action denoising (H32, execute 24, flow 10) on 8× B300 / A100 clusters.',
      },
      {
        step: '02 · EVALUATION HARNESS',
        title: 'Matched-Seed 50-Task RoboTwin 2 Diagnostics',
        detail:
          'Built paired-episode evaluation suites across 3,000+ matched rollouts (clean seen vs. randomized unseen scenes) to isolate checkpoint regressions and per-task failure modes.',
      },
      {
        step: '03 · AUGMENTATION & RTC',
        title: 'V6/V7 Visual Perturbation & Real-Time Chunking',
        detail:
          'Implemented distractor/occlusion augmentation pipelines and evaluated fixed-noise overlap crossfade vs. PiGDM-guided real-time action chunking.',
      },
    ],
    gallery: [
      {
        type: 'video',
        src: '/videos/lingbot-rtc-basket.mp4',
        caption: 'Real-time chunking (RTC k35) bimanual rollout on RoboTwin 2 (place_can_basket).',
      },
      {
        type: 'image',
        src: '/images/lingbot-results.png',
        caption: 'Final Round-One RoboTwin 2 benchmark results: PrismLingBot V3 step500 vs. Standalone D16250.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/lingbot-by-task.png',
        caption: 'Per-task success breakdown across all 50 RoboTwin 2 manipulation tasks (Clean vs. Randomized).',
        contain: true,
      },
    ],
    tags: ['VLA', 'World Models', 'RoboTwin 2', 'FSDP2', 'RTC Inference', 'PyTorch'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/Embodio-NTU/LingBot-VLA-2-challenge' },
    ],
  },
  {
    slug: 'delta-inspection',
    title: 'On-Device VLM + ROS 2 Autonomous Field Inspection',
    shortTitle: 'On-Device VLM + ROS 2 Robot',
    org: 'Delta–NTU Corporate Lab',
    year: '2025 – 2026',
    category: 'perception',
    badge: 'Real-Robot Deployment',
    featured: true,
    image: '/images/delta-robot.jpg',
    summary:
      '100% local ROS 2 + VLM inspection pipeline (OWLv2 → RGB-D → Nav2 → Gemma 3 VLM-as-a-judge) deployed on NVIDIA Jetson Orin across ~70 NTU campus field trials.',
    overview:
      'Independently architected and deployed an end-to-end autonomous facility inspection stack inside Delta’s Ranger Mini patrol robot, running open-vocabulary detection, 3D localization, navigation approach, and multi-view visual compliance judgment entirely on an onboard NVIDIA Jetson Orin with zero cloud dependency.',
    metrics: ['~97% Detection Rate', '~83% Approach Success', '~70 Campus Field Trials', '100% On-Device Orin'],
    workstreams: [
      {
        step: '01 · ON-DEVICE PIPELINE',
        title: 'OWLv2 → RGB-D Localization → Nav2 → Gemma 3 Judge',
        detail:
          'Chained open-vocabulary detection, calibrated RGB-D pinhole projection, fixed-stand-off Nav2 approach planning, and 1–4-view Gemma 3 compliance verification inside ROS 2.',
      },
      {
        step: '02 · EDGE BENCHMARKING',
        title: 'Detector Accuracy vs. Jetson Orin Compute Profiling',
        detail:
          'Benchmarked OWLv2, OWL-ViT, and Grounding DINO on custom NTU inspection datasets for mean IoU, latency, and GPU/memory headroom on Jetson Orin.',
      },
      {
        step: '03 · SIM-TO-REAL STACK',
        title: 'Gazebo Digital Twin & Field Failure Root-Causing',
        detail:
          'Built a Gazebo + LiDAR + RGB-D + Nav2 simulation stack, stabilized TF synchronization via QoS and ApproximateTime tuning, and ran ~70 real indoor/outdoor trials across 8–10 object categories.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/delta-rgbd.jpg',
        caption: 'Dual RGB-D camera sensor rig calibrated for 3D pinhole target localization.',
      },
      {
        type: 'image',
        src: '/images/delta-iou.png',
        caption: 'Open-vocabulary detector mean IoU comparison across inspection target classes on NTU benchmark data.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/delta-jetson.png',
        caption: 'On-device Jetson Orin resource and latency profiling for edge VLM + detector co-execution.',
        contain: true,
      },
    ],
    tags: ['ROS 2', 'Nav2', 'Jetson Orin', 'OWLv2', 'Gemma 3', 'Gazebo', 'RGB-D'],
    links: [],
  },
  {
    slug: 'recap-cosmos',
    title: 'ReCAP-Cosmos-Policy: Multimodal Retrieval & Eval Harness',
    shortTitle: 'ReCAP Retrieval & Eval Harness',
    org: 'Open-Source Extension',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · Eval Harness',
    featured: true,
    image: '/images/recap-architecture.png',
    imageContain: true,
    summary:
      'Modular PushT retrieval & ablation harness with process-isolated Qwen3-VL workers, RBF-state late fusion, frozen Wan 2.1 VAE latents, and 8 automated regression suites.',
    overview:
      'Extended upstream ReCAP-Cosmos-Policy into a deterministic, multi-backend retrieval ablation harness without altering Cosmos-Predict2.5 policy checkpoints — enabling bit-exact parity testing across state, dense visual/video VLM embeddings, two-stage cross-encoder reranking, and frozen Wan 2.1 VAE latent spaces.',
    metrics: ['Qwen3-VL 2B/8B Workers', 'Wan 2.1 VAE (37.6K-D)', '30+ Ablation Configs', '8 Unit Test Suites'],
    workstreams: [
      {
        step: '01 · ISOLATED WORKERS',
        title: 'Process-Isolated Multimodal Encoder & Reranker Client',
        detail:
          'Decoupled Qwen3-VL-Embedding-2B/8B and Qwen3-VL-Reranker into a dedicated worker process (`qwen_client` → `qwen_worker`) to keep Cosmos runtime dependencies cleanly isolated.',
      },
      {
        step: '02 · MULTI-BACKEND RETRIEVAL',
        title: 'Late Fusion & Frozen Wan 2.1 VAE Latent Sweeps',
        detail:
          'Implemented full-pool FP32 L2-normalized GPU cosine search, fixed RBF-state + raw-cosine late fusion, and deterministic Wan 2.1 VAE image (12,544-D) / 9-frame causal video (37,632-D) retrieval with agent-state sweeps.',
      },
      {
        step: '03 · VERIFICATION HARNESS',
        title: 'Checksummed Sharded Indexes & Parity Regression Tests',
        detail:
          'Built shard-merge index validators recording model revisions and dataset checksums, plus 8 automated pytest suites verifying bit-exact payload parity against upstream PushTRetrieval.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/recap-architecture.png',
        caption: 'Modular pluggable retrieval architecture integrated upstream of Cosmos-Predict2.5 residual action decoding.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/recap-diagnostics.png',
        caption: '4-seed integration smoke parity (State Baseline vs. Qwen3-VL K=32 rerank) and representation dimensionality scale.',
        contain: true,
      },
    ],
    tags: ['Eval Harness', 'Qwen3-VL', 'Wan 2.1 VAE', 'Cosmos Policy', 'Retrieval Policy', 'PyTorch'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/ReCAP-Cosmos-Policy' },
    ],
  },
  {
    slug: 'ureca-ood',
    title: 'Few-Shot OOD Rainforest Species Detection (CLIP + ProtoNet)',
    shortTitle: 'Few-Shot OOD UAV Detection',
    org: 'NTU URECA · Research Paper',
    year: '2024 – 2025',
    category: 'perception',
    badge: 'Open Source · Research Paper',
    featured: true,
    image: '/images/ureca-pipeline.png',
    imageContain: true,
    summary:
      'CLIP ViT-B/32 + Prototypical Network pipeline on 8-band Singapore rainforest UAV imagery with sampled-mean and learned ensemble overlap reduction (84% OOD accuracy).',
    overview:
      'Developed under NTU’s URECA research programme (supervised by Dr. Ji-Jon Sit), this work tackles few-shot tree-species classification and out-of-distribution canopy detection on 8-band multispectral UAV mosaics from Chestnut and Casuarina Nature Parks in Singapore.',
    metrics: ['84% OOD Accuracy (+20%)', 'ROC AUC 0.9271', '8-Band UAV Imagery', '5–20% Overlap Cut'],
    workstreams: [
      {
        step: '01 · PROTOTYPE PIPELINE',
        title: 'CLIP ViT-B/32 Pseudo-RGB Canopy Prototypes',
        detail:
          'Composed wideband red, green, and red-edge UAV bands into 224×224 crops, averaged augmented support embeddings into species prototypes, and calibrated ID/OOD cutoffs via Youden’s J.',
      },
      {
        step: '02 · OVERLAP REDUCTION',
        title: 'Multi-View Sampled-Mean & Learned Ensemble Weighting',
        detail:
          'Reduced ID/OOD cosine-similarity score overlap by aggregating multi-view similarities (6–11% drop on ImageNet-1K) and training a lightweight statistical ensemble weighting head (further 5–20% reduction).',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/ureca-pipeline.png',
        caption: 'End-to-end CLIP ViT + Prototypical Network few-shot OOD classification architecture.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/ureca-distributions.png',
        caption: 'ID vs. OOD similarity score distributions comparing Direct CLIP, Sampled-Mean, and Learned Ensemble scoring.',
        contain: true,
      },
      {
        type: 'image',
        src: '/images/ureca-roc.png',
        caption: 'Calibrated OOD detection ROC curve (AUC = 0.9271).',
        contain: true,
      },
    ],
    tags: ['CLIP ViT', 'Prototypical Networks', 'Few-Shot', 'OOD Detection', 'Remote Sensing'],
    links: [
      {
        label: 'GitHub Repository ↗',
        url: 'https://github.com/ForthgoerGa/Prototypical-Network-Based-Out-of-Distribution-Species-Detection-for-Rainforest',
      },
    ],
  },
  {
    slug: 'portable-film-digitizer',
    title: 'Portable Multi-Format Film Digitization System',
    shortTitle: 'Portable Film Digitizer',
    org: 'UIUC ECE · Hardware & Agentic CV',
    year: '2026',
    category: 'systems',
    badge: 'Open Source · 5 Stars',
    featured: false,
    image: '/images/film-digitizer-diagram.png',
    imageContain: true,
    summary:
      'Battery-powered 35mm / 120 / Instax film scanner (Raspberry Pi 4 + STM32 + Pi HQ Camera + NEMA 17) with Wi-Fi streaming and an agentic cloud post-processing workflow.',
    overview:
      'Designed and built a portable, battery-powered multi-format film digitization appliance combining custom power electronics, dual-MCU/SBC motion and imaging control, and an agentic cloud pipeline that performs automatic negative inversion and color grading.',
    metrics: ['35mm / 120 / Instax', 'STM32 + Pi 4 + IMX477', 'Agentic Post-Processing', '5 GitHub Stars'],
    workstreams: [
      {
        step: '01 · EMBEDDED & POWER',
        title: 'Custom 3S Li-Po PMU, STM32 Motion & High-CRI Illumination',
        detail:
          'Integrated a custom buck/boost power distribution stage driving Raspberry Pi 4, STM32 NUCLEO-F103RB over UART, dual NEMA 17 film-transport steppers, and PWM-controlled high-CRI LED illumination.',
      },
      {
        step: '02 · IMAGING & AGENTIC PIPELINE',
        title: 'One-Click Capture & Agentic Negative Inversion',
        detail:
          'Captured raw frames via Pi HQ Camera (IMX477 + 25mm C-mount lens), streamed over Wi-Fi, and automated negative-to-positive color restoration via an agentic cloud workflow.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/film-digitizer-diagram.png',
        caption: 'System block diagram across power, control (Pi 4 + STM32), imaging/illumination, and dual-stepper motion subsystems.',
        contain: true,
      },
    ],
    tags: ['Embedded C', 'STM32', 'Raspberry Pi', 'PCB / Power', 'Agentic Workflow'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/Portable-film-digitizer' },
    ],
  },
  {
    slug: 'coil20-sparse-view',
    title: 'Sparse-View Object Recognition on COIL-20',
    shortTitle: 'COIL-20 Sparse-View Recognition',
    org: 'Computer Vision Study',
    year: '2026',
    category: 'perception',
    badge: 'Open Source · From Scratch',
    featured: false,
    image: '/images/coil20-protocol.png',
    imageContain: true,
    summary:
      'From-scratch NumPy/SciPy empirical benchmark comparing PCA, Fisherface (PCA+LDA), and Eigenfeature Regularisation (ERE) across sparse training viewpoints.',
    overview:
      'A clean, controlled empirical study implementing PCA, PCA+LDA (Fisherface), and Eigenfeature Regularisation (ERE) from scratch in NumPy/SciPy (cross-checked against scikit-learn) to quantify recognition accuracy as training views per object drop to sparse angles.',
    metrics: ['From-Scratch NumPy/SciPy', '20 Random Splits', 'Cross-Validated Dim Selection'],
    workstreams: [
      {
        step: '01 · SUBSPACE METHODS',
        title: 'From-Scratch PCA, Fisherface & ERE Implementations',
        detail:
          'Implemented eigen-decomposition, Mahalanobis whitening, Fisher linear discriminant projections, and ERE eigenvalue spectrum regularisation with exact numerical verification.',
      },
      {
        step: '02 · SPARSE-VIEW PROTOCOL',
        title: 'Controlled Sweep Across Training View Counts',
        detail:
          'Evaluated across 20 random splits per view count with inner cross-validation for dimensionality selection to expose small-sample singularity regimes.',
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/images/coil20-protocol.png',
        caption: 'The 20 COIL-20 objects and sparse-view evaluation protocol (4 training views spaced 90° apart).',
        contain: true,
      },
    ],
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
    workUrl: '/work/ureca-ood',
  },
];
