import type { ProjectArticle } from './articles';

export const TIER2_ARTICLES: Record<string, ProjectArticle> = {
  'delta-inspection': {
    subtitle:
      'Building a 100% on-device ROS 2 + zero-shot VLM inspection stack inside Delta’s Ranger Mini patrol robot—co-designed around Jetson Orin’s shared RAM and latency budgets.',
    tldr:
      'At Delta–NTU Corporate Lab, I independently built and field-tested a fully local facility-inspection stack on NVIDIA Jetson Orin—combining Orbbec Femto Bolt RGB-D registration, OWLv2 open-vocabulary detection (0.79 mIoU, 0.81 s, 27.6% Orin RAM), stabilized 3D pinhole-to-Nav2 stand-off approaches, and 1–4-view local Gemma 3 compliance checks across ~70 indoor/outdoor NTU campus trials (~97% detection, ~83% approach).',
    heroMedia: {
      type: 'image',
      src: '/images/delta-cover.png',
      caption:
        'Delta Ranger Mini / AIDEN patrol robot during NTU campus corridor inspection running the entire perception, navigation, and VLM stack locally on NVIDIA Jetson Orin.',
    },
    pipelineFlow: {
      title: '100% On-Device Jetson Orin Patrol Pipeline',
      subtitle: 'Zero cloud dependencies: detection, 3D goal transform, Nav2 control, and VLM compliance share one Orin.',
      steps: [
        { tag: '01 · SENSOR', name: 'Orbbec Femto Bolt', detail: 'Hardware depth–color registration + QoS / ApproximateTime sync.' },
        { tag: '02 · DETECT', name: 'OWLv2 Zero-Shot', detail: '0.79 mIoU (22/26) · 0.809 s · 27.6% Orin RAM.', accent: true },
        { tag: '03 · APPROACH', name: '3D Pinhole → Nav2', detail: 'Stabilized tf2 fixed-stand-off goal (~83% field approach).' },
        { tag: '04 · JUDGE', name: 'Local Gemma 3 VLM', detail: '1–4 close-up viewpoints scored against 4–6 asset rules.', accent: true },
      ],
    },
    chapters: [
      {
        id: 'orin-co-selection',
        kicker: 'CHAPTER 01 · EDGE COMPUTE & SENSOR CO-SELECTION',
        heading: 'Profiling 8 Detectors × 2 RGB-D Cameras Under Live Jetson Orin Budgets',
        paragraphs: [
          'Running SLAM, Nav2, open-vocabulary detection, and a local VLM simultaneously on one Jetson Orin leaves zero room for oversized perception backbones. Instead of guessing from desktop benchmarks, I built a matched-viewpoint bench pairing **Orbbec Femto Bolt** against **Orbbec Gemini 2** across 26 real NTU facility targets and profiled **8 detectors** on live Orin hardware for IoU (>0.5), latency, CPU/GPU load, and shared RAM.',
          'The paired benchmark uncovered a decisive Pareto winner: **OWLv2 + Orbbec Femto Bolt** hit **0.79 Mean IoU (22/26 hits)** at **0.809 s** using only **2.8% CPU / 2.0% GPU / 27.6% RAM**—beating Grounding DINO (`0.70` IoU, `1.016 s`, `37.9%` RAM) on every axis while saving **10.3 percentage points of shared RAM**. Femto Bolt alone added `+0.03–0.07` IoU over Gemini 2 across every nonzero detector.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/delta-orin-tradeoff.png',
                caption:
                  'Live NVIDIA Jetson Orin co-selection trade-off: Panel A plots latency vs. Mean IoU (bubble size = hits/26, color = RAM%) exposing the OWL-ViT → OWLv2 Pareto frontier; Panel B compares Orbbec Femto Bolt vs. Gemini 2 across nonzero detectors.',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/delta-rgbd.jpg',
                label: 'Paired RGB-D Bench Testbed',
                caption: 'Matched-viewpoint setup comparing Orbbec Gemini 2 and Orbbec Femto Bolt depth quality.',
              },
              {
                type: 'image',
                src: '/images/delta-jetson.png',
                label: '8-Detector Orin Resource Profile',
                caption: 'CPU %, GPU %, and shared RAM headroom measured directly on Jetson Orin.',
                contain: true,
              },
            ],
          },
        ],
        table: {
          title: 'Jetson Orin Detector Co-Selection (Orbbec Femto Bolt)',
          headers: ['Detector', 'Mean IoU', 'Latency', 'Orin CPU / GPU', 'Orin RAM'],
          rows: [
            ['OWLv2 (Selected)', '0.79 (22/26 hits)', '0.809 s', '2.8% / 2.0%', '27.6%'],
            ['Grounding DINO', '0.70', '1.016 s', 'Higher load', '37.9%'],
            ['OWL-ViT', '0.66', '0.138 s', 'Light', 'Lower RAM'],
          ],
        },
      },
      {
        id: 'ros2-field-trials',
        kicker: 'CHAPTER 02 · SIM-TO-REAL TF SYNC & ~70 FIELD TRIALS',
        heading: 'Stabilizing 3D Pinhole Goals and Diagnosing Real-World Compliance Failures',
        paragraphs: [
          'Before touching live corridors, I built a single-launch **Gazebo / Nav2 / AMCL Ranger Mini digital twin** (supporting both Ackermann and omniwheel profiles). Moving to hardware immediately exposed cm-scale jitter in projected 3D target frames—resolved by aligning camera QoS policies, adding `ApproximateTime` RGB-depth synchronization, and enabling hardware depth–color registration.',
          'Across **~70 indoor and outdoor NTU campus trials** spanning 8–10 facility categories (4–6 rules each), stage-decomposed logging proved **~97% zero-shot detection** and **~83% fixed-stand-off approach success**, while local **Gemma 3** multi-view screening reached **80% object-status / 90% scene-level correctness** on close-up views. Crucially, logging each stage independently traced downstream compliance misses not to the VLM language weights, but to **oblique stand-off poses** hiding small recessed details (such as extinguisher pressure-gauge needles).',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/delta-iou.png',
                caption: 'Complete 8-detector Mean IoU comparison across both RGB-D cameras on campus safety assets.',
                contain: true,
              },
            ],
          },
        ],
      },
    ],
  },

  'portable-film-digitizer': {
    subtitle:
      'An automated sub-$160 macro-stitching scanner combining dual-axis microstepping, a 10-stage physical 12-bit Bayer-RAW optical-density model, and a LAN streaming VLM architecture.',
    tldr:
      'Desktop analog film digitization forces a trade-off between lab turnaround, bulky copy stands, and $500–$1,500 dedicated scanners. Inside a $158.11 hardware BOM, I built an automated 4×4 macro-stitching scanner producing 4104×3447 4K-class scans (<0.1 mm homing, <5 px seams, 0 frame drops across 2-hour 68.4 °C thermal soak) paired with a physical 12-bit Bayer-RAW optical-density pipeline and a per-tile LAN streaming FastAPI + VLM backend.',
    heroMedia: {
      type: 'image',
      src: '/images/film-hero-bench.jpg',
      caption:
        'Complete portable macro-stitching enclosure on the bench beside the live One-Click Scan web UI (5.0 V rail readout, custom control electronics, and stitched 4×4 preview).',
    },
    chapters: [
      {
        id: 'macro-optics',
        kicker: 'CHAPTER 01 · OPTO-MECHANICS & TIMING ARCHITECTURE',
        heading: 'Why 4×4 Macro-Stitching and Split Timing Beat Single-Shot Scanners',
        paragraphs: [
          'Capturing a full 35 mm frame in one shot inside a compact box introduces severe edge field curvature and chromatic aberration. Adding a `10 mm` extension tube to a `25 mm f/1.4` C-mount lens on a `12 MP` Sony IMX477 (`1.55 µm` pixel pitch) sets working distance to `8.75 cm` (`8.73 cm` bench / `8.5 cm` enclosure) at `M = 0.4×` (`15.7 × 11.7 mm` tile FoV). To avoid stacking two full X–Y stages, the upper gantry translates the camera (`X`) while the lower stage moves the film (`Y`) at `1/16` microstepping (`0.625 µm/step`).',
          'Because Linux scheduling jitter corrupts stepper timing, we split control across two planes: a **Raspberry Pi 4 (`:5000`)** sends synchronous 115,200-baud coordinate packets to an **`STM32F401RE` hardware ISR** (`<10 ms` command latency, `500 ms` settle delay before shutter ACK), powered by star-topology rails (`12.462 V` battery, `5.150 V` logic, `≤50 mV` p-p ripple, `AMS1117-3.3` solving CMOS `V_IH = 0.7 VDD` logic-level matching on A4988 drivers).',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/film-fig1-arch.png',
                caption:
                  'Three-zone hardware and streaming software architecture: opto-mechanical enclosure & power rails → STM32F401RE + Raspberry Pi 4 (:5000) edge control plane → PC FastAPI (:8000) VLM bootstrap & 2-worker Bayer-RAW pipeline.',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/film-enclosure-closeup.jpg',
                label: 'Interior Optical Stack',
                caption: 'Backlit 35 mm slide beneath the 25 mm f/1.4 C-mount macro lens + 10 mm tube and Y-stage.',
              },
              {
                type: 'image',
                src: '/images/film-web-ui.jpg',
                label: 'Live One-Click Scan Web UI',
                caption: '16/16 streamed raw tiles, first_three_vote VLM classification, and final stitched positive.',
              },
            ],
          },
        ],
      },
      {
        id: 'bayer-raw-physics',
        kicker: 'CHAPTER 02 · PHYSICAL 12-BIT BAYER-RAW RESTORATION',
        heading: 'Inside the 10-Stage Optical-Density & Dye-Unmixing Pipeline',
        paragraphs: [
          'Naive `255 − x` RGB inversion destroys color negatives because the orange coupler mask compresses blue/green dynamic range, film dyes behave logarithmically in optical density, and spectral crosstalk shifts hues nonlinearly. Our 10+ stage physical model (`Post_Processing_Negative/`) works strictly in linear 12-bit Bayer RAW: per-tile flat-fielding → base transmission `T = I_lin / I_base` → optical density `D = −ln(T)` → `3×3` dye-crosstalk unmixing matrix `M` → `expm1` positive inversion (`g = [1.35, 1.20, 1.10]`) → Lab zoned tone curves, paired with an **Agentic VLM Router** (`29` unit tests) that classifies negative, positive, and instant film via majority vote.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/film-fig2-pipeline.png',
                caption:
                  'Real 5-stage physical restoration on the 40-tile Norway negative benchmark (raw grid → stitched RAW → optical-density inversion → white balance → restored positive) paired with NumPy RGB density histograms, 1:1 harbor detail crops, and the exact 3×3 unmixing matrix.',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'pivots-and-benchmarks',
        kicker: 'CHAPTER 03 · TWO ENGINEERING PIVOTS & CLOUD-VS-EDGE BENCHMARKS',
        heading: 'Why Synthetic DNGs Broke Physics—and Why Bandwidth Beat AWS Lambda',
        paragraphs: [
          'Two empirical audits reshaped the entire architecture. First, measuring all **24 physical neighbor tile pairs** captured serpentine lead-screw backlash and brought final 4K seam alignment to **`< 5 px`** (`< 0.1 mm` homing). Second, auditing the legacy `13496×11784` Pi-stitched synthetic DNG proved it contained **`26.7%` below-black numeric zeros** and **`12.2%` clipped backlight**, breaking optical-density math. Pivoting to streaming native `4056×3040` per-tile DNGs with **first-three-tile global bootstrapping** fixed RAW validity while overlapping scanning with 2-worker compute.',
          'Benchmarking cloud vs. local compute exposed an equally clear systems lesson: AWS Lambda warm compute itself is fast (**`0.851 s`** CloudWatch duration, `1.08 s` 5-run mean, `98 MB` RAM; `3.57 s` cold start), **but uploading `16 × 18.5 MB` RAW frames (`320.9 MB` @ `10 Mbps`) burns `256.72 s` (> 4.2 minutes) on WAN transfer alone**. Moving the FastAPI pipeline to local LAN delivered `< 1 s` direct previews, `1–3 s/tile` RAW fast previews, and `< 30 s/tile` full physical restoration on a `$158.11` BOM.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/film-fig3-cal-dng.png',
                caption:
                  'Left: all 24 measured hardware tile-pair offsets (forward/reverse serpentine rows and vertical columns). Right: DNG audit showing 26.7% below-black zeros and 12.2% saturation in legacy stitched DNGs vs. ~0% in streamed single-tile IMX477 DNGs.',
                contain: true,
              },
            ],
          },
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/film-fig4-bench-bom.png',
                caption:
                  'Log-scale Cloud vs. Edge latency breakdown (256.72 s WAN upload vs. local LAN streaming), verified hardware telemetry scorecard (68.4 °C / 0 drops over 2 h), and $158.11 purchased hardware BOM.',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'honest-diagnostics',
        kicker: 'CHAPTER 04 · HONEST FAILURE ANALYSIS & X-RAY POSTMORTEM',
        heading: 'Diagnosing Real CineStill 400D Hotspots and Underside PCB Solder Bridges',
        paragraphs: [
          'Running real `CineStill 400D` film end-to-end (`4104×3447`) validated crisp `< 5 px` rebate text and polarity recovery while transparently exposing localized magenta circles where raw LED backlight dies saturated the sensor—pointing straight to a thicker optical diffuser and locking global `fixed_stats` across all 16 tiles. On the electronics side, **TruView 12 X-ray inspection** caught bridged underside solder pads on the `STM32WB5MMG` footprint, prompting a reliable `STM32F401RE` dev-board fallback for the working prototype.',
        ],
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/film-fig5-diag.png',
                label: 'Real Hardware CineStill 400D Diagnostics',
                caption: 'Single-tile raw capture beside the 4×4 stitched scan with numbered alignment & hotspot pins.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/film-xray.png',
                label: 'TruView 12 PCB X-Ray Inspection',
                caption: 'X-ray postmortem exposing bridged underside solder balls on the STM32WB5MMG footprint.',
                contain: true,
              },
            ],
          },
        ],
      },
    ],
  },

  'recap-cosmos': {
    subtitle:
      'Engineering a SHA-256-audited, process-isolated visual and Wan2.1 VAE latent retrieval suite upstream of NVIDIA Cosmos-Predict2.5 without modifying policy weights.',
    tldr:
      'Upstream ReCAP (Cosmos-Predict2.5-2B) relies on privileged 10D simulator object state to retrieve 8-step demonstration chunks. Without altering policy checkpoints or residual statistics, I built a process-isolated retrieval and 50-seed evaluation suite spanning 10+ strategies across Qwen3-VL (2B and 8B) subprocess workers and Cosmos’s native frozen Wan2.1 VAE, verified by SHA-256 index checksums, 38/38 byte-exact K=1 parity, and 48 automated pytest checks.',
    heroMedia: {
      type: 'video',
      src: '/videos/recap-pusht-retrieval-demo.mp4',
      poster: '/images/recap-pusht-poster.jpg',
      label: 'PushT Live Retrieval-Augmented Rollout (Seed 45)',
      caption:
        'Logged Seed 45 PushT rollout using Qwen3-VL-2B reranking (K=32) with frozen Cosmos-Predict2.5 policy weights, reaching 85.4% coverage and success across 189 steps (24 eight-step chunks) where the State GT baseline failed at 78.0% (one favorable seed from the 4-seed smoke run that regressed seeds 42 and 43 to 2/4 overall, diagnosed in Chapter 02). The left panel tracks live rollout coverage against the 85% threshold, and the right panel displays the Top-1 retrieved 8-step demonstration chunk with cosine similarity and State-rank-to-Top-1 jump telemetry.',
    },
    chapters: [
      {
        id: 'zero-touch-contract',
        kicker: 'CHAPTER 01 · ZERO-TOUCH CONTRACT & PARITY FIRST',
        heading: 'Process Isolation, SHA-256 Provenance, and 38/38 Byte-Exact Parity',
        paragraphs: [
          'Replacing privileged 10D object state inside a world-model policy fails silently if dependency conflicts, silent NULL fallbacks, or stale embedding caches creep into rollouts. I kept Cosmos-Predict2.5 weights and residual stats strictly frozen, isolated Qwen3-VL 2B/8B encoders and rerankers into persistent **JSON-lines PNG subprocess workers**, bound every embedding index with **SHA-256 provenance checksums**, and verified **48 pytest unit tests** plus **38/38 byte-exact `K=1` parity** against upstream ReCAP before running a single visual ablation.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/recap-architecture-graph.svg',
                label: 'Zero-Touch 8-Step Retrieval Architecture',
                caption:
                  'Every eight steps, a PushT query routes through pluggable retrieval backends (State baseline, process-isolated Qwen3-VL workers, visual-plus-state fusion, or native Wan2.1 VAE latent indexes verified by SHA-256 checksums) to fetch a Top-1 reference chunk for frozen Cosmos-Predict2.5 residual prediction.',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'regression-diagnosis',
        kicker: 'CHAPTER 02 · CATCHING A 31.7 PP VISUAL REGRESSION',
        heading: 'Why Naive VLM Retrieval Flipped 123/124 Picks—and How We Isolated It',
        paragraphs: [
          'Four-seed smoke diagnostics immediately caught a harsh reality: naive `Qwen3-VL-2B K=32` image retrieval flipped **123 of 124 Top-1 selections** (`57.8 ms` p50 latency vs. `1.5 ms` state baseline; `4.0 GiB` worker peak), dropping PushT coverage from **`83.9% → 52.2%`**. Systematic root-causing isolated two non-obvious culprits: **BF16 batch numerical drift (`0.999529` cosine)** and a subtle **pusher visual appearance mismatch** between demo renders and rollouts—fixed surgically via a query-only Pymunk `blue_circle` draw override that never touches policy input pixels or physics.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/recap-diagnostics.png',
                caption:
                  '4-seed integration smoke diagnostics comparing State GT Baseline vs. Qwen3-VL K=32 coverage/latency and log-scale representation dimensions across retrieval backends.',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'video-and-wan-vae',
        kicker: 'CHAPTER 03 · DENSE VIDEO POOLS, FP32 RERANKING & NATIVE WAN2.1 VAE',
        heading: 'Zero-Extra-Backbone Latent Search with 1+4k Temporal Adaptation',
        paragraphs: [
          'To recover motion direction and eliminate scoring artifacts, I built sharded **stride-1 causal 8-frame video pools (`24,397` endpoints)**, replaced pool-dependent min-max normalization with fixed scale-invariant **RBF fusion `exp(−d²)`**, and cast Qwen3-VL-Reranker projections to **FP32 pre-sigmoid logits** to stop BF16 sigmoid saturation ties.',
          'Finally, to drop external VLM VRAM completely, I tapped Cosmos’s own frozen **`WanVAE_.encode` deterministic posterior mean** (zero policy RNG perturbation), prepending one boundary frame to satisfy `1+4k = 9`-frame temporal convolutions (`37,632-D` GPU index) and injecting object-GT-free **4D proprioception `(px, py, vx, vy)`** guarded by a `visual_cosine_gap = 0.02` threshold.',
        ],
        table: {
          title: 'Implemented Retrieval Strategy Matrix (PushT Demo Pool)',
          headers: ['Strategy Family', 'Pool Scale', 'Feature Dim', 'Object GT?', 'Key Systems / Method Fix'],
          rows: [
            ['State GT Baseline', '12,951 steps', '10-D', 'Yes', 'Weighted L2 (~1.5 ms); 38/38 byte-exact K=1 parity'],
            ['Qwen3-VL Top-K / Image', '12,951 steps', '2,048 / 4,096-D', 'No', 'Isolated JSON-lines PNG subprocess; fail-fast guards'],
            ['Qwen3-VL Stride-1 Video + RBF', '24,397 endpoints', '2,048 / 4,096-D', 'Optional', 'Scale-invariant exp(−d²) fusion; query-only blue_circle'],
            ['Two-Stage Cross-Encoder (2B/8B)', 'Top-30 → 1', 'Cross-Encoder', 'No', 'FP32 pre-sigmoid logits eliminating saturation ties'],
            ['Native Wan2.1 VAE + 4D Proprio', '12.9K / 24.4K', '12,544 / 37,632-D', 'No', 'Zero extra VRAM; 1+4k=9 padding; gap=0.02 guard'],
          ],
        },
      },
    ],
  },

  'sharpa-real2sim': {
    subtitle:
      'Constructing a contact-faithful UR5e + 22-DoF SharpaWave Isaac Lab digital twin and a 612-env CUDA analytical Tacmap perturbation dataset pipeline at NTU PINE Lab.',
    tldr:
      'Dexterous insertion fails precisely when the hand occludes the object from desk and wrist cameras. As the completed simulation and tactile data foundation at NTU PINE Lab, I reconstructed our physical UR5e + 22-DoF SharpaWave dual-rack workcell in USD, built a CUDA-vectorized 240×240×3 analytical Tacmap perturbation pipeline across 612 parallel environments, and validated the scene end-to-end as a synthetic demo engine.',
    scopeNote:
      'Scope: Documents the completed Real2Sim USD workcell, 612-env analytical Tacmap perturbation data pipeline, and simulation teacher validation. Closed-loop tactile failure recovery and physical robot deployment are ongoing research phases.',
    heroMedia: {
      type: 'video',
      src: '/videos/sharpa-random-resets.mp4',
      poster: '/images/sharpa-random-resets-poster.jpg',
      caption:
        'Ten consecutive randomized resets of the NTU PINE Lab UR5e + 22-DoF SharpaWave test-tube workcell (21-hole source rack, 6-hole target rack, shared sampling area) rendered in Isaac Lab RTX.',
    },
    chapters: [
      {
        id: 'usd-workcell',
        kicker: 'CHAPTER 01 · CONTACT-FAITHFUL REAL2SIM WORKCELL',
        heading: 'Metre-Scale USD Reconstruction, Audited PD Gains & Randomized Dual Racks',
        paragraphs: [
          'I reconstructed the physical lab bench, UR5e arm, **22-DoF SharpaWave dexterous hand**, 21-hole source and 6-hole target racks (`30–31 mm` openings), and helical-cap test tube in USD. Hardware PD gains were audited against the physical controller, desk/wrist camera extrinsics and lighting were calibrated against lab footage, and randomized dual-rack layouts were verified across a **31-case RTX validation suite** alongside 12-angle tripod IK screening around the `32 mm` cap.',
        ],
        media: [
          {
            layout: 'trio',
            items: [
              {
                type: 'image',
                src: '/images/sharpa-lab-real.jpg',
                label: 'Physical PINE Lab Workcell',
                caption: 'Real UR5e + 22-DoF SharpaWave bench with 21-hole source and 6-hole target racks.',
              },
              {
                type: 'image',
                src: '/images/sharpa-random-reset.png',
                label: 'Randomized Dual-Rack RTX Scene',
                caption: 'Validated randomized rack/tube reset layout in Isaac Lab RTX.',
              },
              {
                type: 'image',
                src: '/images/sharpa-cap-tripod.png',
                label: '12-Angle Cap Tripod Screening',
                caption: 'Kinematic tripod feasibility sweep around the 32 mm helical cap (5/12 accepted).',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'video',
                src: '/videos/sharpa-dual-rack-tour.mp4',
                poster: '/images/sharpa-dual-rack.png',
                label: 'USD Workcell Tour',
                caption: 'Metre-scale USD reconstruction of the UR5e + 22-DoF SharpaWave test-tube bench.',
              },
              {
                type: 'video',
                src: '/videos/sharpa-real-vs-sim.mp4',
                label: 'Wrist-Camera Viewpoint Calibration',
                caption:
                  'Real vs. simulated wrist-camera FOV and lighting calibration reference (independent motions, viewpoint alignment rather than matched trajectory replay).',
              },
            ],
          },
        ],
      },
      {
        id: 'tacmap-pipeline',
        kicker: 'CHAPTER 02 · 612-ENV CUDA ANALYTICAL TACMAP ENGINE',
        heading: 'Synchronized 240×240×3 Fingertip Maps & Isotropic 6D Wrench Perturbations',
        paragraphs: [
          'To generate dense ground-truth slip and contact-loss signals at scale, I built a ray-penetration **analytical Tacmap adapter** matching official Sharpa pad geometry, `uint8` quantization, and `280 N/m` compliant contact—vectorized in CUDA to scale to **612 parallel Isaac Lab environments** (`240 Hz` kinematic traces + `24 Hz` `240×240×3` fingertip deformation maps).',
          'Across **17 screened grasp poses** (top-down, tilted, and side) and `102` unbiased zero-integral 6D wrench pulses per protocol, the strong perturbation protocol produced a balanced supervision distribution: **`50.0%` stationary / `29.4%` visible slip / `20.6%` full detachment** (`41.2%` detachment in the high-wrench band).',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/sharpa-tacmap.png',
                caption:
                  'Synchronized RTX render + analytical 240×240 Tacmap fingertip deformation maps capturing live contact loss (thumb 1.61 mm, index contact loss 0.00 mm, middle 1.70 mm).',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/sharpa-pose-grid.png',
                label: '17 Screened Grasp Poses',
                caption: 'Top-down, tilted, and side grasp poses used for isotropic 6D wrench perturbation sweeps.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/sharpa-tacmap-response.png',
                label: 'Strong-Protocol Response Distribution',
                caption: '50.0% stationary, 29.4% visible motion, and 20.6% full detachment across 17 poses.',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'sim-teachers',
        kicker: 'CHAPTER 03 · SYNTHETIC DEMO ENGINE VALIDATION',
        heading: 'Verified Pick/Plug Teachers & Physical Seating Predicates',
        paragraphs: [
          'To verify the workcell as a reliable data generator, analytic IK insertion reached **`25.540 mm` depth / `0.0165 mm` radial offset**, while privileged RL teachers achieved **`94/100` pick** and **`86.53%` plug (`83.95%` L5)** in simulation.',
          'Combining dual RL policies (`pick L2` and `plug L5`) with cuRobo transport across 10 unique randomized rack layouts (`±0.02 m` XY range, `90°` rack yaw) yielded **`7/10` end-to-end pick-to-plug successes** (`7/7` once entering the plug stage), gated by independent post-release physical seating predicates. In the recorded `seed 102` rollout (source hole 10 to target hole 03, `20.42 s` rollout duration), the tube seated to `99.92 mm` insertion depth with `3.91 mm` radial error, `3.52°` tilt, and `0.533 s` stable hold.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'video',
                src: '/videos/sharpa-pick-plug-success.mp4',
                poster: '/images/sharpa-pick-plug-poster.jpg',
                label: 'End-to-end dual-RL and cuRobo data generation rollout (seed 102)',
                caption:
                  'Synchronized SIDE, DESK, and WRIST views of a verified randomized pick-and-plug rollout (pick L2, cuRobo transport, and plug L5 from source hole 10 to target hole 03).',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/sharpa-pick-3views.png',
                label: '3-View Pick Teacher Rollout',
                caption: 'Synchronized SIDE / DESK / WRIST views from the simulated pick data generator.',
              },
              {
                type: 'image',
                src: '/images/sharpa-seating.png',
                label: 'Physical Seating Predicates',
                caption: 'Independent post-release geometric and force checks validating true tube seating.',
                contain: true,
              },
            ],
          },
        ],
        table: {
          title: 'Completed Real2Sim Workcell & Tactile Pipeline Benchmarks',
          headers: ['Component', 'Specification', 'Verified Outcome'],
          rows: [
            ['Real2Sim USD Workcell', 'UR5e + 22-DoF SharpaWave + 21/6-hole racks', '31-case RTX reset check · audited PD gains'],
            ['Analytical Tacmap Engine', 'Official pad geometry · 280 N/m · CUDA', '612 parallel envs · 240 Hz traces + 240²×3 maps'],
            ['6D Wrench Perturbations', '17 poses × 102 zero-integral pulses/protocol', '50.0% static / 29.4% slip / 20.6% detach (strong)'],
            ['Sim Data Generators', 'Dual RL (pick L2 + plug L5) + cuRobo transport', '94/100 pick · 86.53% plug · 7/10 randomized pick-to-plug (seed 102: 3.91 mm radial)'],
          ],
        },
      },
    ],
  },

  'ureca-ood': {
    subtitle:
      'Separating known and unfamiliar tree species on 8-band Singapore rainforest UAV orthomosaics with a Wasserstein-regularized 9-statistic CLIP ensemble.',
    tldr:
      'Open-set canopy monitoring fails when unfamiliar tree species overlap with known prototypes in frozen ViT space. Using real 8-band multispectral UAV orthomosaics from Chestnut and Casuarina Nature Parks in Singapore (152 canopy polygons across 19 species), I built a CLIP ViT-B/32 and Prototypical Network ensemble regularized with a Wasserstein-inspired loss. It reduces ID/OOD similarity overlap by 20 to 25% compared with naive multi-view averaging and lifts OOD detection accuracy from 66% to 84% (ROC AUC 0.9271).',
    heroMedia: {
      type: 'image',
      src: '/images/ureca-cover-canopy.png',
      caption:
        'Left: top-down 8-band UAV orthomosaics from Chestnut Nature Park (34 crowns) and Casuarina Nature Park (118 crowns) mapped from Red, Green, and Red-Edge bands into 224×224 pseudo-RGB crops. Right: real rainforest canopy crops scored against 20-shot CLIP ViT-B/32 prototypes using Youden’s J calibration (ROC AUC 0.9271) and multi-view Wasserstein 9-statistic weighting.',
    },
    chapters: [
      {
        id: 'uav-curation',
        kicker: 'CHAPTER 01 · 8-BAND MULTISPECTRAL UAV CURATION',
        heading: 'Preserving Canopy Chlorophyll Signal for Frozen CLIP Prototypes',
        paragraphs: [
          'Working with real 8-band UAV orthomosaics from **Chestnut (34 polygons)** and **Casuarina (118 polygons)** Nature Parks in Singapore across 19 rainforest species, I extracted 224×224 canopy crops via Rasterio and mapped wideband **Red, Green, and Red-Edge (bands 0, 1, 7)** into pseudo-RGB inputs so frozen **CLIP ViT-B/32** preserved chlorophyll contrast across 20-shot species prototypes. Decision cutoffs were calibrated via **ROC / Youden’s J (`AUC = 0.9271`)** rather than brittle hand-tuned thresholds.',
        ],
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/ureca-pipeline.png',
                label: 'CLIP + ProtoNet Pipeline',
                caption: '8-band UAV pseudo-RGB extraction feeding 20-shot CLIP ViT-B/32 prototypes.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/ureca-roc.png',
                label: 'Calibrated ROC Curve (AUC = 0.9271)',
                caption: 'Youden’s J cutoff selection establishing calibrated ID/OOD separation.',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'wasserstein-ensemble',
        kicker: 'CHAPTER 02 · OVERLAP REDUCTION ON NOISY SPLITS',
        heading: 'Why Naive Multi-View Averaging Regresses—and How 9-Stat Weighting Fixes It',
        paragraphs: [
          'Cross-view sampled-mean averaging cuts overlap by 6–11% on clean benchmarks like ImageNet-1K, but on noisy field UAV splits it actually *widened* overlap (`0.2382 → 0.2964` on Split 1; `0.1496 → 0.1856` on Split 2) whenever outlier canopy crops pulled the mean. Training a **Wasserstein-regularized 9-statistic head** automatically anchored on Direct CLIP similarity (`+0.8348`), reinforced central/upper quantiles (`+0.0453 / +0.0441 / +0.0428`), and penalized dispersion (`std −0.0071`, `IQR −0.0039`)—achieving the lowest overlap across splits (`0.2355` / `0.1385`) and lifting real OOD accuracy from **`66% → 84%`**.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/ureca-ensemble-summary.png',
                label: 'Four-Split Overlap & Learned Feature Weights',
                caption:
                  'ID/OOD similarity overlap across four evaluation splits comparing Direct CLIP, multi-view Sampled-Mean, and the Wasserstein 9-statistic ensemble, paired with learned secondary weights supporting the +0.8348 Direct anchor.',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/ureca-dist-01.png',
                label: 'Split 1 Similarity Distributions',
                caption: 'Learned ensemble (0.2355) beats both Direct CLIP (0.2382) and Sampled-Mean (0.2964).',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/ureca-distributions.png',
                label: 'Split 2 Similarity Distributions',
                caption: 'Learned ensemble reaches lowest overlap (0.1385 vs. 0.1496 Direct / 0.1856 Sampled-Mean).',
                contain: true,
              },
            ],
          },
        ],
        table: {
          title: 'ID / OOD Similarity Overlap Across Evaluation Splits',
          headers: ['Scoring Method', 'Split 1 Overlap ↓', 'Split 2 Overlap ↓', 'Key Finding'],
          rows: [
            ['Direct CLIP ViT-B/32', '0.2382', '0.1496', '66% baseline OOD accuracy; sensitive to viewpoint'],
            ['Multi-View Sampled-Mean', '0.2964', '0.1856', 'Degrades on noisy canopy splits despite ImageNet gain'],
            ['Wasserstein 9-Stat Ensemble (Ours)', '0.2355 (Best)', '0.1385 (Best)', '20.5–25.4% lower overlap vs. Sampled-Mean · 84% OOD'],
          ],
        },
      },
    ],
  },

  'coil20-sparse-view': {
    subtitle:
      'A from-scratch NumPy and SciPy study explaining why textbook Fisherface drops 31 percentage points under sparse views, and mapping the exact CV-LDA vs. ERE boundary.',
    tldr:
      'When a vision system stores only 3 to 8 viewpoints per object, textbook Fisherface (p = n − c) underperforms raw pixel matching by up to 31 percentage points. Implemented from scratch in about 200 lines of NumPy and SciPy across 20 seeded splits with zero-leakage leave-one-view-out cross-validation, this study isolates a 1,500× within-class eigenspectrum drop, shows an invariant p = 15 to 17 CV-LDA peak (95.43% at 8 views), verifies PCA-subspace ERE parity to 5e-15 (87.74% at 3 views), and explains the 3-vs-4 view half-turn symmetry paradox (r = −0.69).',
    heroMedia: {
      type: 'image',
      src: '/images/coil20-cover-multiview-features.png',
      caption:
        'Left: six COIL-20 objects and a 4-view sparse training split (blue frames at 90° steps, gray frames at unseen test angles). Right: leading pixel-weight eigen-bases for PCA (global variance), CV-LDA (sharp object silhouettes, 95.43% at 8 views), and ERE (regularized spectral detail, 87.74% at 3 views).',
    },
    chapters: [
      {
        id: 'fisherface-paradox',
        kicker: 'CHAPTER 01 · THE FISHERFACE SINGULARITY',
        heading: '1,500× Within-Class Eigenspectrum Collapse & the Invariant p = 15–17 Plateau',
        paragraphs: [
          'Textbook Fisherface keeps `p = n − c` PCA dimensions before computing `S_w⁻¹ S_b`. Under sparse views, the trailing eigenvalues of the within-class scatter matrix `S_w` drop by **`1,500×`**, so inverting `S_w` violently amplifies noise—collapsing accuracy to **`53.79%` at 3 views** and **`60.22%` at 8 views** (vs. `90.93%` for raw pixels!).',
          'Replacing `p = n − c` with zero-leakage leave-one-view-out CV uncovers a striking invariance: optimal pre-LDA truncation stays tightly anchored at **`p = 15–17`** from `n = 60` all the way to `n = 720`, lifting 8-view accuracy to **`95.43%`**. In the extreme **3-view (`120°`) regime**, however, **Eigenfeature Regularisation (ERE)**—which replaces noisy spectral tails with a smooth hyperbolic floor—wins outright at **`87.74%`** (`87.08%` CV-`k`).',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/coil20-acc-vs-dim.png',
                label: 'Test Accuracy vs. Retained Feature Dimension',
                caption:
                  'Test accuracy against retained feature dimension across 4, 8, and 18 training views for PCA, Mahalanobis, textbook Fisherface (p = n − c), CV-truncated PCA+LDA, and ERE.',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/coil20-fisherface-cliff.png',
                label: 'The p = n − c Collapse Cliff',
                caption: 'Textbook Fisherface falls off a cliff as p grows, while CV-LDA peaks stably at p = 15–17.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/coil20-eigenspectrum.png',
                label: '1,500× Eigenspectrum Autopsy',
                caption: 'Empirical S_w tail drop vs. ERE’s hyperbolic spectral model and null-space floor.',
                contain: true,
              },
            ],
          },
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/coil20-views-regime.png',
                caption:
                  'Complete sparse-view crossover map: ERE dominates the extreme 3–4 view regime while CV-truncated PCA+LDA dominates from 6 to 24 views.',
                contain: true,
              },
            ],
          },
        ],
        table: {
          title: 'Sparse-View Subspace Accuracy Across View Regimes (COIL-20 · 20 Splits)',
          headers: ['Method', '3 Views (120° Gap)', '8 Views (45° Gap)', 'Spectral Behavior'],
          rows: [
            ['Raw Pixel Matching', '83.00%', '90.93%', 'Strong baseline; no scatter inversion'],
            ['Textbook Fisherface (p = n − c)', '53.79% (Collapses)', '60.22% (Collapses)', '1,500× S_w tail drop amplifies noise'],
            ['CV-Truncated PCA + LDA', '85.3% (Competitive)', '95.43% (Best)', 'Invariant optimal truncation at p = 15–17'],
            ['Eigenfeature Regularisation (ERE)', '87.74% (Best)', 'Near-parity', 'Hyperbolic tail; subspace parity 5×10⁻¹⁵'],
          ],
        },
      },
      {
        id: 'viewpoint-geometry',
        kicker: 'CHAPTER 02 · VIEWPOINT GEOMETRY & ZERO-SKLEARN VERIFICATION',
        heading: 'Where Subspace Gains Live (+9.8 pp) and the 180° Half-Turn Symmetry Paradox',
        paragraphs: [
          'Decomposing accuracy by angular distance to the nearest stored training view shows subspace learning pays off most *between* stored views (**`+9.8 pp`** at the `20°` midpoint gap under 8 views). It also solves a puzzling artifact: under raw pixel matching, **3 views (`120°`) beat 4 views (`90°`) (`83.00%` vs. `81.91%`)** because `90°` sampling misses opposite `180°` object symmetries (`r = −0.69` per-object correlation). Every SVD, Cholesky whitening, and PCA-subspace ERE derivation was implemented without `scikit-learn` and verified against full-space ERE to **`5 × 10⁻¹⁵`** max relative distance error.',
        ],
        media: [
          {
            layout: 'trio',
            items: [
              {
                type: 'image',
                src: '/images/coil20-view-gap.png',
                label: 'Angular Gap Gains (+9.8 pp)',
                caption: 'Largest subspace advantage occurs in the widest unseen angular gaps.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/coil20-symmetry.png',
                label: 'Half-Turn Symmetry Paradox (r = −0.69)',
                caption: '180° object symmetry explains why 3 views (120°) beat 4 views (90°) on raw pixels.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/coil20-basis.png',
                label: 'Learned Eigen-Bases',
                caption: 'Visual comparison of PCA, Fisherface (LDA), and ERE basis representations.',
                contain: true,
              },
            ],
          },
        ],
      },
    ],
  },

  'ntu-planner': {
    subtitle:
      'A constraint-based NTU STARS timetable scheduler with live course-vacancy filtering, built and deployed as a student-facing web product at ntu-planner.com.',
    tldr:
      'Course registration on NTU STARS forces students to juggle manual clash checking across lecture, tutorial, and lab indexes while popular slots fill in real time. I built and launched ntu-planner.com to automate timetable generation under personal constraints (free days, avoiding early classes, locking specific indexes, and saving multiple plans) while pulling live vacancy status to skip full indexes automatically.',
    heroMedia: {
      type: 'image',
      src: '/images/ntu-planner-proof.jpg',
      caption:
        'NTU-Planner launch card and live interface (ntu-planner.com): course selection sidebar, multi-plan manager, conflict-free timetable view, and automatic full-index vacancy filtering.',
      contain: true,
    },
    chapters: [
      {
        id: 'scheduling-and-vacancy',
        kicker: 'CHAPTER 01 · PRODUCT DESIGN & CONSTRAINT SCHEDULING',
        heading: 'Solving timetable clashes and stale vacancy lists in one workflow',
        paragraphs: [
          'Standard timetable builders generate combinations against static course tables, leaving students with plans built around indexes that are already full when STARS opens. NTU-Planner couples constraint-based schedule generation with live vacancy checking so unavailable indexes are filtered out before the student locks a plan.',
          'The web interface supports adding courses by code, pinning required indexes, setting schedule preferences such as free days or later start times, and saving or reloading multiple candidate plans inside a single responsive weekly grid.',
        ],
        bullets: [
          {
            lead: 'Constraint-aware timetable generation.',
            text: 'Searches clash-free combinations across lectures, tutorials, and labs while respecting locked indexes, free-day preferences, and start-time bounds.',
          },
          {
            lead: 'Live vacancy filtering.',
            text: 'Checks current index availability and skips full slots automatically so generated schedules stay actionable during registration windows.',
          },
          {
            lead: 'Multi-plan workflow.',
            text: 'Lets students save, load, and compare backup timetable plans directly in the browser.',
          },
        ],
      },
    ],
  },
};
