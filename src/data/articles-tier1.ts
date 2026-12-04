import type { ProjectArticle } from './articles';

export const TIER1_ARTICLES: Record<string, ProjectArticle> = {
  'data-flywheel': {
    subtitle:
      'Why training data quality beat parameter count in dexterous manipulation, and the two engines (reward-shaped PPO and antipodal plus batched cuRobo) scaled across 280 GPUs.',
    tldr:
      'Under behavior cloning for cross-embodiment manipulation, scaling model size barely moved real-world success. Fixing what the training data teaches did. I upgraded our Isaac Gym PPO pipeline with friction-cone reward shaping (cutting convergence from >10M to ~3M steps and lifting hard pairs from <0.2 to >0.5), built a 0-to-1 analytic antipodal and batched cuRobo pipeline for cm-scale objects (10.63M+ Isaac SimFilter grasps down to 1 cm³), and ran both across 35 nodes and 280 GPUs (250.2M+ samples).',
    heroMedia: {
      type: 'video',
      src: '/videos/roboscience-production-flywheel-reel.mp4',
      poster: '/images/roboscience-production-grid.jpg',
      caption:
        'Production grasp reel rendered from six migrated Zarr datasets across five embodiments. The opening grid shows Wuji Hand on a 266 mm tall object (0.66 mm minimum mesh-to-cloud gap), XHand on a 15 mm tiny object (0.05 mm), XHand Pro full-view (0.409 mm), xHand-3Eye tiny single-view (0.133 mm), xArm Gripper single-view (0.124 mm), and Wuji Hand enveloping a 228 mm tall object (0.202 mm, all five fingertips within 13.95 mm, minimum finger curl 95.4°). Close-ups and Act 3 show six distinct wrapped Wuji poses on one 228 mm tall object (0.202 to 0.700 mm minimum gap, 39.91 to 121.09 mm pairwise vertex RMS).',
    },
    pipelineFlow: {
      title: 'Five-Stage Closed-Loop Data Flywheel',
      subtitle:
        'Real-robot and simulation failure audits drive targeted RL and analytic generation rather than blind dataset scaling.',
      steps: [
        {
          tag: '01 · AUDIT',
          name: 'Coverage & Gap Analysis',
          detail: 'Per-hand, scale, and grasp-taxonomy audits from sim + real rollouts.',
        },
        {
          tag: '02 · TRACK 1 (RL)',
          name: 'Reward-Shaped Isaac PPO',
          detail: 'Hold-stability × friction-cone antipodal rewards (~3M steps, 3× faster).',
          accent: true,
        },
        {
          tag: '03 · TRACK 2 (0→1)',
          name: 'Tiny-Object Antipodal + cuRobo',
          detail: '12k contacts → batched cuRobo IK → Isaac SimFilter (10.63M+ grasps, ≥1 cm³).',
          accent: true,
        },
        {
          tag: '04 · BACKBONE',
          name: '280-GPU Dynamic Scheduler',
          detail: 'Atomic mkdir claims, heartbeats, content-verified completion across 35 nodes.',
        },
      ],
    },
    chapters: [
      {
        id: 'ppo-diagnosis',
        kicker: 'TRACK 1 · PPO GRASP SYNTHESIS (INHERITED & UPGRADED)',
        heading: 'What Broke When Scaling Inherited PPO to Five New Hands',
        paragraphs: [
          'We inherited an Isaac Gym floating-hand PPO pipeline (`2,048` parallel environments per GPU, one policy per hand × object shard) built around a two-phase baseline reward: dense distance progress minus a joint-prior penalty during approach (`t < Tg`), followed by a residual distance penalty plus a terminal bonus during grasp (`t >= Tg`).',
          'Bringing five new hands into production (`right_hand_xg`, `finger_eyes`, `Wuji`, `XHand Pro`, and `xhand_3eye`) exposed three distinct failure modes that quietly corrupted both cluster throughput and dataset contact fidelity.',
        ],
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-collapse-pie.png',
                label: 'Batch 1 Audit (N = 619 Power Tasks)',
                caption:
                  '51.7% of Batch 1 power-grasp tasks (320/619) collapsed mid-training rather than failing to learn.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/fw-collapse-curves.png',
                label: 'TensorBoard · Mid-Run Collapses',
                caption:
                  'Healthy plateaus at 0.65–0.70 plummeting to ~0 mid-run due to unisolated parallel physics blow-ups.',
                contain: true,
              },
            ],
          },
        ],
        bullets: [
          {
            lead: '1. Physics blow-ups poisoned vectorized PPO batches (51.7% collapse):',
            text: 'Auditing 123.96M raw grasps traced mid-run collapse to asset defects—faulty index-rotation limits, zeroed effort/velocity limits (`0 → 1.1 / 8.63`), and out-of-range prior poses. When even a few of the 2,048 parallel envs exploded, extreme returns corrupted advantage normalization across the entire batch.',
          },
          {
            lead: '2. Loose wraps & the "coupled-but-not-pinched" reward hack:',
            text: 'Baseline distance rewards rewarded hovering near the surface without firm enclosure. Adding a naive hold-stability bonus created a classic RL exploit: keeping the object moving with the palm via light friction or wedging without genuinely opposing finger forces.',
          },
          {
            lead: '3. Precision tasks flatlining under shared power priors:',
            text: 'On Wuji, power tokens climbed to `0.37–0.46` within ~2M steps while precision tokens flatlined at `0.001–0.018` after ~14M steps—power wraps and fingertip pinches have incompatible kinematic priors and contact geometry.',
          },
        ],
      },
      {
        id: 'ppo-reward-shaping',
        kicker: 'TRACK 1 · RL REWARD SHAPING & RESULTS',
        heading: 'Friction-Cone Antipodal Shaping, Multiplicative Gates, and 3× Faster Convergence',
        paragraphs: [
          'First, we cleaned parallel training: clamping every URDF and prior limit, fixing async reset and perturbation-force bugs, and adding explicit crash detection with a **`−2.0` terminal penalty and immediate reset** so physics blow-ups never poison healthy rollouts. Next, we redesigned the reward structure from first principles of grasp mechanics:',
        ],
        callout: {
          title: 'Core Reward Shaping Insight: Multiplicative Antipodal Gating',
          body: 'For every contacting thumb–finger pair (`d_tip < ε`), we check whether both inward contact normals (`−n_thumb`, `−n_other`) fall inside the Coulomb friction cone of half-angle `arctan(μ)` around the tip-to-tip axis, mapping the worst-aligned margin into `[0, 1]`. During perturbation hold, we multiply three Gaussian stability kernels (relative linear velocity, relative angular velocity, root-to-object distance) by the soft gate `α + (1 − α) · s_antipodal` (`α = 0.2`). Multiplying—rather than adding—keeps gradients smooth while making the "coupled-but-not-pinched" exploit unprofitable.',
          tone: 'teal',
        },
        bullets: [
          {
            lead: 'Separated power vs. precision priors & strict gates:',
            text: 'Each embodiment received tuned enveloping vs. precision-claw `PRIOR_HAND_JOINT_VALS`, YAML-exposed side-grasp initialization, and a dedicated `metrics/strict_success_rate` export gate requiring verified antipodal stability.',
          },
          {
            lead: 'Measured impact:',
            text: 'PPO convergence dropped from **>10M to ~3M steps** (revised power tokens hitting `0.35–0.45` by ~2M vs. `<0.08` through 13M previously), and hard hand–object precision runs climbed from **<0.2 to >0.5** (`0.37–0.51` steady / `~0.55` peak on XHand Pro precision shards in under 50 minutes).',
          },
        ],
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-before-wrap.jpg',
                label: 'Before Reward Redesign',
                caption: 'Loose baseline wrap with splayed fingers and weak contact on a tall tapered object.',
              },
              {
                type: 'image',
                src: '/images/fw-after-wrap.jpg',
                label: 'After Reward Redesign',
                caption: 'Firm, full-hand enveloping contact after hold-stability × antipodal reward shaping.',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-before-tb.jpg',
                label: 'Baseline Curves (<0.08 @ 13M Steps)',
                caption: 'Pre-redesign runs stalled below 0.08 success across ~13M environment steps.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/fw-after-tb.jpg',
                label: 'Revised Curves (~0.35–0.45 @ ~2M Steps)',
                caption: 'Post-redesign power runs converge 3×+ faster (bottom flat lines were pre-fix precision tokens).',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-power-vs-prec.png',
                label: 'Before Precision Fix (Wuji)',
                caption: 'Power tokens hit 0.37–0.46 while shared-prior precision flatlined at 0.001–0.018.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/fw-xhandpro-prec.png',
                label: 'After Precision Fix (XHand Pro Precision)',
                caption: 'Four XHand Pro precision object shards climbing steadily to 0.37–0.51 (~0.55 peak) in <50 min.',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-keypoints.jpg',
                label: 'Embodiment Keypoint Template',
                caption: 'XHand Pro observation keypoints in Isaac Gym (magenta finger tips, cyan palm).',
              },
              {
                type: 'video',
                src: '/videos/fw-ppo-exploration.mp4',
                poster: '/images/fw-ppo-exploration-poster.jpg',
                label: 'Parallel Isaac Gym PPO Exploration (3×3 Grid)',
                caption:
                  'Nine parallel Isaac Gym floating-hand environments exploring grasps around tall orange cylinders and rectangular prisms during reward-shaped PPO training.',
              },
            ],
          },
        ],
      },
      {
        id: 'tiny-object-pipeline',
        kicker: 'TRACK 2 · 0-TO-1 TINY-OBJECT PIPELINE (ANTIPODAL + CUROBO)',
        heading: 'Why PPO Fails at 1 cm³—and How Analytic Antipodal + cuRobo Solved It',
        paragraphs: [
          'Even after fixing PPO, reinforcement learning remained fundamentally ill-suited to **centimeter-scale objects down to ~1 × 1 × 1 cm³**. When the entire target object is smaller than a single fingertip phalanx, stochastic RL exploration almost never discovers delicate two-finger pinches or three-finger tripods without bumping the table or flicking the object away.',
          'Rather than fighting reward sparsity at millimeter tolerances, I built an end-to-end **analytic grasp synthesis pipeline from scratch** covering **5+ end-effector embodiments** (`XHand`, `XHand Pro`, `LEAP Hand`, `xHand-3eye`, `xArm Gripper`, plus `Wuji`). The pipeline produced **10.63M+ Isaac SimFilter-verified grasps** so the downstream diffusion policy could acquire cm-scale precision grasping via imitation.',
        ],
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-tiny-challenge.png',
                label: 'The 1 cm³ Geometry Challenge',
                caption: 'Target object smaller than one fingertip link—naive RL exploration and unpruned spheres fail.',
              },
              {
                type: 'image',
                src: '/images/fw-tiny-contacts.jpg',
                label: 'Stage 2 · Antipodal Contact Sampling',
                caption: '12,000 surface points filtered by Coulomb friction-cone NNLS wrench balance above table clearance.',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-ik-before-12mm.png',
                label: 'Before Tip-Sphere Calibration (12.3 mm Error)',
                caption: 'cuRobo returned feasible=True on sample_605892 despite a 12.3 mm fingertip offset.',
              },
              {
                type: 'image',
                src: '/images/fw-ik-after-0mm.jpg',
                label: 'After Tip-Sphere Calibration (0.0000 mm)',
                caption: 'Exact same object after shifting tip spheres: 0.0000 mm pos_err (0.0002 mm thumb / 0.0001 mm mid).',
              },
            ],
          },
          {
            layout: 'trio',
            items: [
              {
                type: 'image',
                src: '/images/fw-collision-spheres.png',
                label: 'Dense Hand Collision Model',
                caption: 'Sculpted palm, finger, and thumb spheres preventing table/object/self penetration.',
              },
              {
                type: 'image',
                src: '/images/fw-pruned-export.png',
                label: 'Pruned Contact Spheres + Export Cloud',
                caption: '6 contact spheres pruned, 35 expanded (0.010 mm activation), paired with 512 obj + 2,000 env pts.',
              },
              {
                type: 'image',
                src: '/images/fw-tripod-0mm.jpg',
                label: '3-Finger Tripod (0.00 mm)',
                caption: 'Accepted free-base XHand tripod grasp at 0.00 mm max fingertip error and 1.000 palm alignment.',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'video',
                src: '/videos/flywheel-tripod-tiny.mp4',
                poster: '/images/fw-ik-after-0mm.jpg',
                label: 'Batched cuRobo IK · Viser Preview (1 cm³)',
                caption:
                  'Batched cuRobo IK with pruned fingertip spheres solving a cm-scale tripod grasp at 0.00 mm tip error and 1.000 palm alignment.',
              },
              {
                type: 'video',
                src: '/videos/fw-simfilter-lift.mp4',
                poster: '/images/fw-simfilter-lift-poster.jpg',
                label: 'Isaac SimFilter Physics Lift (51.4 g)',
                caption:
                  'Physics-simulated pinch-and-hold lift of a 51.4 g tiny orange object in Isaac Gym (58.03 mm vertical lift, 0.46 mm maximum disturbance displacement under hold), verifying real contact stability beyond kinematic Viser IK checks.',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/fw-leaphand.png',
                label: 'Cross-Hand: LEAP Hand',
                caption: 'Same analytic collision-pruned cuRobo pipeline on LEAP Hand (9 contact spheres pruned).',
              },
              {
                type: 'image',
                src: '/images/tro-xarm-after.png',
                label: 'Downstream Imitation (xArm)',
                caption: 'Unified diffusion model trained on tiny data grasping a tiny object with xArm gripper (1.2 mm IK).',
              },
            ],
          },
        ],
        bullets: [
          {
            lead: 'Stage 1–2 · Stable Poses & NNLS Friction-Cone Contacts:',
            text: 'Drop meshes into self-stable tabletop poses in Isaac, sample 12,000 surface points above a `0.7 mm` table floor, and solve a regularized non-negative least-squares wrench problem (`scipy.optimize.nnls`) verifying that 2-finger antipodal or 3-finger tripod forces balance gravity.',
          },
          {
            lead: 'Stage 3–4 · Never Trust feasible=True Alone + Sphere Sculpting:',
            text: 'Early cuRobo runs reported `feasible=True` alongside **12.3 mm** fingertip errors because default collision spheres blocked fingertips from touching 1 cm meshes. Sculpting a dense 117-sphere model (dual fingertip guards at `r=5.2/8.0 mm`, `+0.9 mm` finger expansion) and selectively pruning **4–9 contact-zone spheres** turned `12.3 mm` failure into **`0.0000–0.0002 mm`** pinch accuracy on the exact same object.',
          },
          {
            lead: 'Stage 5 · Unblocking 93% GPU Idle & Isaac SimFilter Export:',
            text: 'Profiling 127 live GPU slots revealed serial cuRobo took 85–91% of wall time while GPUs sat **93% idle** under 11.4M CPU ctx-switches/s. Replacing the loop with **dual-stage batched cuRobo IK + recursive OOM chunk-splitting** and thread-capped workers unlocked cluster throughput before Isaac SimFilter physics validation and `.pth`/Zarr export.',
          },
        ],
      },
      {
        id: 'cluster-backbone',
        kicker: 'BACKBONE · 280-GPU DYNAMIC SCHEDULER',
        heading: 'Orchestrating 35 Nodes / 280 GPUs Without Silent Failures',
        paragraphs: [
          'Running both RL synthesis (plus Stage 1–3 tabletop/shelf/box scene filtering) and tiny-object generation across **35 nodes / 280 GPUs (224× A100 + 56× A800)** meant dealing with silent exits, 12-hour wedged Isaac Gym PIDs, and cross-node JIT compilation races.',
          'I built a zero-dependency shared-filesystem queue scheduler (`todo / claimed / done / failed`) using **atomic `mkdir` task claiming**, **content-verified `FINAL META` completion** (never trusting exit code `0` alone), **background heartbeats + stale-claim reclamation**, `--per-gpu N` worker packing, node-local `gymtorch` JIT caches, and audited lifecycle cleanup that purged **41.57 TiB / 781,112 Stage 1–3 intermediates** with zero residual.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/fw-batch1-scale.png',
                caption:
                  'Single distributed PPO campaign proof (Finger-Eyes Batch 1): 123,958,349 raw successful grasps generated across two runs (~2:1 precision/power split), part of 250.2M+ total flywheel samples.',
                contain: true,
              },
            ],
          },
        ],
        table: {
          title: 'Production Data Flywheel Quantitative Summary',
          headers: ['Track / Subsystem', 'Before / Baseline', 'Shipped Production Result'],
          rows: [
            [
              'Track 1 · Isaac Gym PPO',
              '>10M steps (<0.08 @ 13M) · 51.7% Batch 1 collapse · <0.2 hard pairs',
              '~3M steps (3× faster) · −2.0 crash reset · >0.5 hard precision pairs (0.37–0.55)',
            ],
            [
              'Track 2 · 0-to-1 Tiny Pipeline',
              'PPO unable to synthesize cm-scale pinches · 12.3 mm IK · 93% GPU idle',
              '10.63M+ Isaac SimFilter grasps (5+ hands, ≥1 cm³) · 0.0000–0.0002 mm IK · batched cuRobo',
            ],
            [
              'Backbone · 280-GPU Cluster',
              'Manual single-node scripts · wedged PIDs · cross-node JIT races',
              '35 nodes / 280 GPUs · 250.2M+ samples · 46,532/46,532 Stage-3 tasks · 41.57 TiB purged',
            ],
          ],
        },
      },
    ],
  },

  'cross-embodiment-diffusion': {
    subtitle:
      'Scaling cross-embodiment SE(3) graph diffusion across 11 dexterous hands and 1 parallel gripper, from public representation lineage to real-robot transfer and training-free approach control.',
    tldr:
      'Building on D(R,O) Grasp (ICRA 2025 Best Paper) and T(R,O) / T(R,O)++ graph diffusion, I owned production scaling, diagnostics, and real-robot transfer for a unified 200M-parameter heterogeneous Graph Transformer across 12 embodiments (89% mean real-world success, >90% on XHand Pro across 60 real objects). To steer one frozen checkpoint on physical workcells without retraining, I implemented training-free DDIM palm-normal and yaw guidance for top, oblique, and side grasps at test time.',
    heroMedia: {
      type: 'video',
      src: '/videos/tro-real-hardware-grasp.mp4',
      poster: '/images/tro-real-hardware-poster.jpg',
      label: 'Real-Hardware Grasps (Clutter & Precision)',
      caption:
        'Physical execution from the deployed unified 200M cross-embodiment diffusion policy. The left panel shows a dexterous enveloping lift of a green beverage can in tabletop clutter, and the right panel shows a five-finger precision pinch lifting a small cap off the tabletop.',
    },
    chapters: [
      {
        id: 'model-principle',
        kicker: 'CHAPTER 01 · MODEL PRINCIPLE (PUBLIC LINEAGE)',
        heading: 'Why Heterogeneous Link–Patch SE(3) Diffusion Transfers Across Twelve Hands',
        paragraphs: [
          'A 22-DoF Shadow Hand, a 12-DoF XHand, a 20-DoF Wuji hand, and a 1-DoF parallel xArm gripper share neither joint indices nor kinematic trees. **Robot-centric** policies tied to joint vectors cannot transfer across morphologies; **object-centric** contact heatmaps generalize across shapes but need slow per-hand optimization.',
          'The interaction-centric lineage from Prof. Lin Shao’s group places robot and object geometry in one shared representation: **D(R,O) Grasp** (Wei et al., ICRA 2025 Best Paper) proved dense hand–object distance matrices transfer across 3–5 finger hands; **T(R,O) Grasp** (Fei et al., ICRA 2026) replaced dense matrices with a sparse heterogeneous link–patch graph diffusing link-level SE(3) transforms (`0.21 s` inference, `94.83%` sim); and **T(R,O) Grasp++** (Fei et al., CoRL 2026) added environment patch nodes and kinematic link footprints for cluttered scenes.',
        ],
        bullets: [
          {
            lead: 'Heterogeneous graph nodes & relative edges:',
            text: 'Target object (`P=25` patches) and environment (`E=25` patches) are tokenized by pretrained PointNet++ VQ-VAE encoders and stay fixed. Each robot link (`L ≤ 26`) carries a unique BPS + workspace kinematic footprint plus its noisy 6D pose `ψ_i ∈ se(3)`. Edges encode exact relative 6D transforms `log(T_i⁻¹ T_j)` recomputed at every DDIM step.',
          },
          {
            lead: 'Relax kinematics during diffusion, enforce via PyRoKi IK:',
            text: 'Across `K=8` Graph Transformer layers (`768-D`, `12` heads in the 200M model), sequential `A_OR → A_ER → A_RR` attention denoises rigid link placements freely in 3D space. Once DDIM finishes, JAX-compiled **PyRoKi IK** projects clean link poses onto the exact URDF kinematic tree to recover wrist 6D pose and joint angles `q`.',
          },
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/tro-paper-graph-arch.png',
                caption:
                  'Public T(R,O) Grasp++ pipeline (Fei et al., CoRL 2026, arXiv:2610.25410): robot link nodes (SE(3) + BPS + kinematic/position footprints) attend to frozen VQ-VAE object and environment patch tokens across 20 DDIM denoising steps before PyRoKi IK retargeting.',
                contain: true,
              },
            ],
          },
          {
            layout: 'trio',
            items: [
              {
                type: 'image',
                src: '/images/tro-denoise-early.png',
                label: 'Early DDIM Step',
                caption: 'Scattered link SE(3) meshes early in reverse denoising.',
              },
              {
                type: 'image',
                src: '/images/tro-denoise-mid.png',
                label: 'Mid DDIM Step',
                caption: 'Links self-assemble into an articulated hand around the object.',
              },
              {
                type: 'image',
                src: '/images/tro-raw-vs-ik-power.png',
                label: 'Converged: Raw (Tan) vs. IK (Blue)',
                caption: 'Final diffused links and PyRoKi IK mesh coincide tightly on an irregular object.',
              },
            ],
          },
          {
            layout: 'single',
            items: [
              {
                type: 'video',
                src: '/videos/roboscience-cross-embodiment-reel.mp4',
                poster: '/images/roboscience-6hand-grid.png',
                label: 'Six-embodiment archived grasp reel',
                caption:
                  'Archived grasps rendered across XHand, Allegro Hand, BarrettHand, LEAP Hand, Shadow Hand, and Schunk SVH (2,048 object points each, 0.17 to 1.63 mm closest mesh-to-cloud separation), ending with five distinct BarrettHand poses on one object.',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/tro-dro-lineage.png',
                label: 'Lineage · D(R,O) Grasp (ICRA 2025 Best Paper)',
                caption: 'Interaction-centric foundation motivating compact link-level graph diffusion.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/tro-raw-vs-ik-pinch.png',
                label: 'Low-Profile Tabletop Pinch',
                caption: 'Sub-millimeter raw-vs-IK overlap without penetrating the support plane.',
              },
            ],
          },
        ],
      },
      {
        id: 'scaling-and-sim2real',
        kicker: 'CHAPTER 02 · CLOSED-LOOP SCALING & SIM-TO-REAL',
        heading: 'Scaling to 12 Embodiments and Closing the Single-View Perception Gap',
        paragraphs: [
          'Turning a research architecture into a single production checkpoint across **12 embodiments** (`ability`, `allegro`, `barrett`, `dclaw`, `leaphand`, `shadow`, `schunk`, `xhand`, `wuji`, `xhandV2 / XHand Pro`, `xhand-3eye`, and `xarm_gripper`) required closing a tight loop of per-hand audits, sampling discipline, and real-camera failure replay—because training loss alone never predicted real-robot success.',
          'First, our standardized 10-hand Isaac lift + collision audit (`1,000` objects × `20` grasps/hand) exposed severe imbalance: **XHand Pro (`xhandV2`)** trailed at `43.65%` while mature hands reached `72.8%–85.4%`. To onboard uneven new shards (tiny, tall, single-view) without catastrophic forgetting, I built a checkpointable two-phase **`FullCoverageReplaySampler`** (100% no-replacement population coverage before balanced replay) and ran capacity sweeps from `10M → 1B`, locking production at **200M** (matching 1B accuracy at `87.96%` sim while achieving peak diversity `0.413 rad` and ~3 FPS on one GPU).',
          'Second, because link poses are diffused independently, **raw-diffusion vs. PyRoKi-IK discrepancy** in our Viser diagnostic viewer served as an instant, label-free detector for real-world OOD perception failures. It exposed two critical sim-to-real root causes: (1) noisy real single-view crops collapsing to duplicated points—fixed by a `< 65` unique-point collapse filter, train/deploy preprocessing alignment, and single-view fine-tuning, dropping real oolong-bottle raw-vs-IK gap from **`72.6 mm / 115.91°` to `6.2 mm / 6.86°`**; and (2) overly sparse inference environment clouds exploding the 12th embodiment (`xarm_gripper`) at **`91.9 mm / 19.41°`**—eliminated down to **`1.2 mm / 1.28°`** after standardizing environment cloud density and switching deployment to position-only higher-iteration PyRoKi IK.',
        ],
        table: {
          title: 'Capacity Scaling & Multi-Embodiment Production Benchmarks',
          headers: ['Model / Milestone', 'Scope', 'Success Rate', 'Diversity / Notes'],
          rows: [
            ['10M (4L / 256-D)', '8 hands, clutter sim', '79.63%', '0.365 rad · under-parameterized'],
            ['50M (8L / 384-D)', '8 hands, clutter sim', '86.77%', '0.374 rad · +7.14 pp jump'],
            ['200M Production (8L / 768-D)', '8 hands, clutter sim', '87.96%', '0.413 rad (Pareto peak · ~3 FPS)'],
            ['1B / 1B-New (12L / 1536-D)', '8 hands, clutter sim', '87.52% / 88.07%', '0.376–0.397 rad · 5× heavier'],
            ['200M Unified (Sep Peak, 313.8k)', 'xHand (988 obj × 20)', '88.09% (88.52% lift)', 'Post-flywheel + FullCoverageReplay'],
            ['200M Unified (Real Hardware)', '12 embodiments deployed', '89% mean (>90% XHand Pro)', '60 real objects + WAIC open-set'],
          ],
        },
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/tro-oolong-before.png',
                label: 'Before Alignment · xHand (132.5k, Real Oolong)',
                caption: 'Unaligned real single-view capture: 72.6 mm / 115.91° raw-vs-IK conflict and palm penetration.',
              },
              {
                type: 'image',
                src: '/images/tro-oolong-after.png',
                label: 'After Alignment · Wuji (235k, Real Oolong)',
                caption: 'Same real bottle capture after collapse filtering & alignment: 6.2 mm / 6.86° clean wrap.',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/tro-xarm-before.png',
                label: 'Env Cloud OOD · xArm Gripper (91.9 mm)',
                caption: 'Overly sparse inference environment cloud exploded raw gripper links (91.9 mm / 19.41°).',
              },
              {
                type: 'image',
                src: '/images/tro-xarm-after.png',
                label: 'After Env Alignment · xArm Gripper (1.2 mm)',
                caption: 'Standardized environment cloud density restores 1.2 mm / 1.28° antipodal precision.',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/tro-loss-curve.png',
                label: 'July 200M Continuation Loss (120k → 215k)',
                caption: 'Smooth SE(3) denoising loss decay during low-LR multi-hand continuation on A100 80GB.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/tro-multi-obj.png',
                label: 'Real Multi-Object Tabletop Scene',
                caption: 'Aligned single-view pipeline predicting collision-aware grasps across ~10 segmented objects.',
              },
            ],
          },
        ],
      },
      {
        id: 'palm-conditioned',
        kicker: 'CHAPTER 03 · DEPLOYMENT CONTROLLABILITY',
        heading: 'Training-Free Palm-Normal + Yaw Conditioned Inference',
        paragraphs: [
          'An unconditioned grasp generator samples valid poses across the full sphere of orientations—but on a physical workcell, **a force-closure grasp is unusable if the arm cannot reach it**. Tabletop scenes need top-down or oblique approaches to clear the table, shelves demand horizontal side approaches, and wrist cable routing constrains in-plane **yaw**. Retraining a 200M multi-hand checkpoint per workcell constraint was a non-starter.',
          'Instead, I built **training-free geometric guidance directly inside the 20-step DDIM sampling loop** (`RobotGraph.inference_cond`), requiring zero retraining and zero extra parameters. At every DDIM step `i / M` (progress `p = i / M`), we decode the predicted clean link poses `x̂₀`, construct a singularity-safe orthonormal target frame `R_target(n, yaw)`, apply a **sine-ramped rigid rotation `exp(η · sin(π/2 · p) · r_err)` to all links simultaneously**—preserving early diffusion diversity while locking the approach cone late—and **re-derive the consistent implied noise `ε̃_t`** so subsequent DDIM steps stay on-manifold. (We also implemented a zero-initialized 5-D learned adapter branch `[n_x, n_y, n_z, sin(yaw), cos(yaw)]` as an extension for amortized conditioning.)',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/tro-ddim-guidance.svg',
                caption:
                  'One training-free DDIM guidance step: decode clean x̂₀ → build canonical R_target(n, yaw) → rigidly steer all links with a sine progress ramp → re-derive consistent noise ε̃_t.',
                contain: true,
              },
            ],
          },
          {
            layout: 'trio',
            items: [
              {
                type: 'image',
                src: '/images/tro-palm-top.png',
                label: 'Top Grasp (Yaw +90°)',
                caption: 'Red palm-normal vector + green yaw dial steering a top-down approach.',
              },
              {
                type: 'image',
                src: '/images/tro-palm-oblique.png',
                label: 'Oblique 45° · Mirrored Left Hand',
                caption: 'Same frozen checkpoint steering xhand_left along [0.707, 0, −0.707] on a real cloud.',
              },
              {
                type: 'image',
                src: '/images/tro-palm-side.png',
                label: 'Side Grasp (Flat Object)',
                caption: 'Horizontal side approach with tight raw-vs-IK overlap and zero table penetration.',
              },
            ],
            groupCaption:
              'One frozen 200M checkpoint steered across top, oblique (45°), and side approaches without retraining—powering 89% mean real-world success across 12 hands, >90% XHand Pro across 60 real objects, and live WAIC open-set tests.',
          },
        ],
      },
      {
        id: 'epilogue-closed-loop',
        kicker: 'EPILOGUE · BEYOND OPEN-LOOP GRASP POSES',
        heading: 'From Single-Snapshot Grasping Toward Closed-Loop Execution',
        paragraphs: [
          'Even an 89% accurate grasp pose is still **open-loop**: computed once from a single snapshot, the approach runs blind while the approaching hand occludes the object. As a first bridge toward closed-loop execution atop frozen `T(R,O)` scene tokens, I prototyped recurrent GRU and stateless 768-D graph action decoders trained on **435 real execution logs** (321 xHand / 117,687 frames; 114 Wuji / 13,681 frames). Truly closing the final millimeter of contact requires in-hand vision and tactile feedback—directly motivating my ongoing SharpaWave Real2Sim & tactile research.',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'video',
                src: '/videos/tro-sim-closed-loop.mp4',
                poster: '/images/tro-sim-closed-loop-poster.jpg',
                label: 'Closed-Loop Sim Teacher Rollout (xArm 7 + XHand)',
                caption:
                  'Three-panel Isaac simulation rollout of the privileged-state closed-loop PPO teacher (xArm 7 plus XHand, 65 steps over 4.27 s, distinct from the open-loop snapshot pose predictor). The rollout achieves grasp-phase success with zero arm contact and zero support penetration before episode termination (0.34 m lift vs. 0.52 m full-episode threshold), shown beside a synchronized single-view depth point cloud (top right) and rendered wrist mask view (bottom right).',
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'video',
                src: '/videos/tro-graph-decoder.mp4',
                poster: '/images/tro-real-lift.jpg',
                label: 'Stateless Graph Action Decoder',
                caption: 'Open-loop trajectory replay decoded from frozen T(R,O) scene tokens over real point clouds.',
              },
              {
                type: 'image',
                src: '/images/tro-real-lift.jpg',
                label: 'Physical Table Clearing',
                caption: 'xArm + XHand lifting real tabletop objects using the unified production checkpoint.',
              },
            ],
          },
        ],
      },
    ],
  },

  'prism-lingbot': {
    subtitle:
      'A 12-day competition engineering postmortem: how clean-only rules, paired-seed diagnostics, and deadline constraints shaped our VLA + world-model fusion bet—and why we stopped well short of its ceiling.',
    tldr:
      'Built for Round 1 of the LingBot Embodied AI Competition (on Alibaba Cloud Tianchi, evaluated via RoboTwin 2), where teams had 12 days to maximize clean and randomized generalization from robbyant/lingbot-vla-v2-6b using strictly 2,500 clean-scene demonstrations. After paired diagnostics killed three standalone VLA upgrades, we bet on PrismLingBot—grafting our fine-tuned LingBot VLM prefix into PrismWAM-Star’s depth-and-action world model. With only 905 fusion updates before the cutoff, PrismLingBot hit 92.4% clean / 69.2% randomized / 80.8% overall (+17.0 pp randomized over our 10,000-ep standalone fallback D16250), packaged alongside that compliant fallback under tight rule, compute, and clock constraints.',
    heroMedia: {
      type: 'video',
      src: '/videos/lingbot-real-hardware-demo.mp4',
      poster: '/images/lingbot-real-demo-poster.jpg',
      caption:
        'LingBot VLA 2 real-hardware demonstration on dual UR5e arms with metallic 22-DoF Sharpa dexterous hands above a test-tube rack (real-robot showcase footage from our Embodio-NTU sprint, distinct from the RoboTwin 2 simulator evaluation below).',
    },
    chapters: [
      {
        id: 'competition-arena',
        kicker: 'CHAPTER 01 · THE COMPETITION ARENA & HARD CONSTRAINTS',
        heading: 'Why This Was a Competition Engineering Sprint, Not an Academic Paper',
        paragraphs: [
          'RoboTwin 2 was not a hand-picked academic benchmark—it was simply the official Round-1 evaluation harness for the **LingBot Embodied AI Competition**. Every architectural choice our **Embodio-NTU** team made (226 of 321 commits in the final 7-day sprint) was dictated by four hard rules and clock constraints:',
        ],
        bullets: [
          {
            lead: 'Clean-only data lock-in vs. randomized scoring:',
            text: 'We had to start from `robbyant/lingbot-vla-v2-6b` and train strictly on the 50-task clean release (`2,500` episodes / `549,787` frames), yet half the leaderboard score comes from heavily **randomized scenes with unseen instructions**.',
          },
          {
            lead: '12-day clock (Oct 15–26):',
            text: 'Every training bet had to prove itself in hours, not weeks. Slow speculative research ideas were killed immediately.',
          },
          {
            lead: '10,000-episode official verification budget:',
            text: 'Full scoring runs 50 tasks × 2 settings × 100 episodes (`10,000` total) on shared GPUs, directly competing with training time—though rule §4.2 permitted submitting a smaller completed eval budget before official organizer re-evaluation.',
          },
          {
            lead: 'Compliance boundary (§2.2 vs. §2.5 / §3.4④⑤):',
            text: '§2.2 allowed major architectural changes, but §2.5 / §3.4④⑤ restricted external RoboTwin-trained policy teachers. Shipping *only* an aggressive fusion model risked disqualification; shipping *only* a conservative standalone VLA left 13+ points on the table—so we ran a **dual-track submission strategy**.',
          },
        ],
      },
      {
        id: 'paired-diagnostics',
        kicker: 'CHAPTER 02 · MATCHED-SEED DIAGNOSTICS & KILLED BETS',
        heading: 'Exposing Hidden Flips and Killing Three Plausible Bets Fast',
        paragraphs: [
          'Early standalone LingBot fine-tuning plateaued on randomized scenes (`34.2% → 37.6% → 37.0%` across 7k/8k/9k). Locking scenes, instructions, and policy noise across **3,000 paired episodes** revealed why flat aggregate numbers lied: between 8k and 9k, **66 clean episodes** (43 regressed, 23 recovered) and **75 randomized episodes** (39 vs. 36) flipped invisibly beneath a `−0.6 pp` net move. From then on, every bet faced a strict matched-seed gate.',
          'That discipline quickly separated real gains from dead ends: **Target-Trajectory History v1** dropped randomized success by `−3.6 pp` (`31.8%` vs. `35.4%`, exact McNemar `p = 0.0474`); **History v2** (sparse URDF FK memory + FP32 gates) collapsed its action gate to `~0`, leaving ~100% of BF16 action elements untouched; **Depth-Loss Ramps** past 16k regressed overall success (`70.9% → 68.1%–70.5%`); and **ΠGDM Real-Time Chunking (RTC)** ran `2.2×` slower (`~2.6 s` vs. `1.18 s`) without beating our zero-overhead **`combined k35`** (fixed per-episode noise + 15-step linear crossfade, `31.67%` vs. `30.83%` RTC vs. `27.50%` raw on 6 randomized tasks).',
        ],
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/lingbot-paired-flips.png',
                label: 'Matched-Seed Flip Discovery (8k vs. 9k)',
                caption: '66 clean flips and 75 randomized flips hidden beneath nearly flat aggregate scores.',
                contain: true,
              },
              {
                type: 'image',
                src: '/images/lingbot-horizon-sweep.png',
                label: 'Horizon Sweep (k=10 / 35 / 50)',
                caption: 'Matched-seed 3-camera visual diagnosis on grab_roller exposing replan-boundary sensitivity.',
                contain: true,
              },
            ],
          },
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/lingbot-history-v2.png',
                label: 'Killed Bet · History v2 Gate Collapse',
                caption: 'Learned action gate decayed to ~0 while unchanged BF16 action elements climbed to ~100%.',
                contain: true,
              },
              {
                type: 'video',
                src: '/videos/lingbot-rtc-basket.mp4',
                label: 'Combined k35 Rollout (place_can_basket)',
                caption: 'Zero-overhead fixed-noise + 15-step crossfade packaged as our standalone inference default.',
              },
            ],
          },
        ],
      },
      {
        id: 'prism-bet',
        kicker: 'CHAPTER 03 · THE PRISMLINGBOT ENGINEERING BET',
        heading: 'Grafting LingBot’s VLM Prefix Into a Depth-Aware World Model in 905 Steps',
        paragraphs: [
          'Standalone LingBot’s VLM excelled at instruction grounding, yet its pure RGB-to-action head stalled around `52%` on randomized textures. Meanwhile, our Oct 22 reproduction of `PrismWAM-Star` proved that a three-stream RGB/depth/action world model naturally resisted visual randomization (`92.8%` clean / `76.2%` randomized).',
          'Our competition bet was surgical: **keep Star’s depth-conditioned action machinery intact, and replace its CLIP image port with LingBot’s fine-tuned `step10500` VLM prefix** via four stability guardrails—(1) RMS-matched convex cross-attention initialized at **exact zero-gate parity** (mathematically identical to Star at step 0), (2) per-token `bounded()` residual caps, (3) per-camera metric teacher-depth calibration, and (4) a V3 **rank-8 per-segment residual** allowing joint VLM + adapter tuning. Under the deadline, V2 ran **405 updates** (frozen VLM) and V3 ran **500 joint updates** on 8× B300 (**905 total updates**).',
        ],
        media: [
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/lingbot-arch-lineage.svg',
                caption:
                  'PrismLingBot V3 three-stream fusion architecture (top) and 12-day competition sprint lineage culminating in our dual-track Round-1 submission (bottom).',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'honest-postmortem',
        kicker: 'CHAPTER 04 · HONEST RESULTS, DEADLINE CRUNCH & UNTAPPED CEILING',
        heading: 'Big Gains Under Constraint—and Why Its Full Potential Stayed Untapped',
        paragraphs: [
          'Against our 10,000-episode standalone fallback (`D16250`, `67.88%` overall), **PrismLingBot V3 step500** jumped **+12.9 pp overall** and **+17.0 pp randomized** (`92.4%` clean / `69.2%` randomized / `80.8%` overall), with massive randomized swings on precision tasks like `turn_switch` (`90%` vs `18%`), `put_bottles_dustbin` (`80%` vs `19%`), `handover_mic` (`90%` vs `31%`), and `lift_pot` (`60%` vs `4%`).',
        ],
        table: {
          title: 'Round-1 Competition Sprint Results (Explicit Budgets & Protocols)',
          headers: ['Model / Variant', 'Sprint Role', 'Eval Budget', 'Clean', 'Randomized', 'Overall'],
          rows: [
            ['LingBot 8k Baseline (Oct 17)', 'Early matched control', '10 ep/task (1,000)', '79.0% (395/500)', '37.6% (188/500)', '58.3%'],
            ['Standalone LingBot D16250', 'Round-1 Compliant Fallback', '100 ep/task (10,000)', '83.54% (4177/5000)', '52.22% (2611/5000)', '67.88%'],
            ['PrismWAM-Star Repro (Oct 22)', 'External world-model ref', '10 ep/task (1,000)', '92.8% (464/500)', '76.2% (381/500)', '84.5%'],
            ['Calibrated Probe step100 (Oct 24)', 'Early 3-ep ceiling probe', '3 ep/task (300)', '92.0% (138/150)', '81.3% (122/150)', '86.7%'],
            ['PrismLingBot V3 step500', 'Round-1 Default Package', '10 ep/task (1,000)', '92.4% (462/500)', '69.2% (346/500)', '80.8%'],
          ],
        },
        callout: {
          title: 'Honest Postmortem: Three Constraints That Capped Our Ceiling',
          body: '1) Under-trained V3 (only 500 joint updates): unfreezing a 6B VLM into a world model needed far longer warmup/co-training than the final 24 hours allowed—explaining why V3 landed at 69.2% randomized while our calibrated step100 probe hinted at 81.3% and fine-grained size sorting (blocks_ranking_size, 10%) still lagged. 2) Eval crunch: at 64.33 GiB peak VRAM per 80 GB A100, 38 active GPUs sustained ~428 ep/hr; with ~2h40m left on Oct 26, we intentionally cut PrismLingBot eval from 10,000 to 1,000 episodes under §4.2. 3) Compliance dual-track: because Star’s RoboTwin-pretrained backbone triggered §2.5/§3.4④⑤ review risk, we packaged standalone D16250 (full 10,000-ep receipt) as an explicit fallback—while also proving bit-exact 8×A100 FSDP2 resume (0.0 diff across 13,412 model + 19,973 optimizer chunks via fork_rng) on our parallel UR5e + Sharpa real-robot transfer branch.',
          tone: 'warm',
        },
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'image',
                src: '/images/lingbot-results.png',
                label: 'Round-1 Headline Comparison',
                caption: 'PrismLingBot V3 step500 (80.8%, 1k ep) vs. Standalone LingBot D16250 (67.88%, 10k ep).',
                contain: true,
              },
              {
                type: 'video',
                src: '/videos/lingbot-stack-blocks.mp4',
                label: 'Randomized Unseen-Instruction Rollout',
                caption: 'Synchronized head + dual-wrist views executing stack_blocks_three in randomized clutter.',
              },
            ],
          },
          {
            layout: 'single',
            items: [
              {
                type: 'image',
                src: '/images/lingbot-by-task.png',
                caption:
                  'Per-task clean vs. randomized success rates across all 50 RoboTwin 2 tasks for PrismLingBot V3 step500 (10 ep/task/setting).',
                contain: true,
              },
            ],
          },
        ],
      },
      {
        id: 'real-robot-demos',
        kicker: 'CHAPTER 05 · REAL-ROBOT FINE-TUNING DEMOS',
        heading: 'Fine-tuning LingBot-VLA-2.0 on portable bimanual and low-cost hardware',
        paragraphs: [
          'As separate physical-hardware fine-tuning pilots distinct from the clean-only RoboTwin 2 Round-1 submission, our Embodio team fine-tuned `LingBot-VLA-2.0 (6B)` on real tabletop platforms without changing upstream model code. The two videos below show portable bimanual arms with an overhead camera executing multi-stage tasks in physical rooms: opening a microwave door to handle a bowl and closing it, and clearing a spoon and sauce dish onto a dining tray.',
          'We also validated full fine-tuning on a low-cost **SO-101** single arm (5-DoF arm plus 1-DoF parallel gripper) on a three-stage language-conditioned task: `"Put the blue cube on the table into the open drawer, then close the drawer."` We collected 100 leader-follower teleoperation demos (`38,687` frames, averaging about 13 s per demo) at 30 Hz in LeRobot v3.0 with `640×480` front and wrist RGB cameras.',
          'At training and inference time, images are resized to `224×224`, and the 6-D arm and gripper state and action map directly into LingBot’s native 55-D slots (zero-padding unused groups, relative delta arm joints, absolute gripper). We trained for 20k steps in FP32 with Muon (`lr = 5e-5`, global batch 16), keeping the depth-alignment and future-video auxiliary losses.',
        ],
        media: [
          {
            layout: 'pair',
            items: [
              {
                type: 'video',
                src: '/videos/lingbot-real-microwave.mp4',
                poster: '/images/lingbot-real-microwave-poster.jpg',
                label: 'Real hardware · Microwave open, bowl handling, and close',
                caption:
                  'Fine-tuned LingBot-VLA-2.0 controlling portable bimanual arms to pull open a microwave door, handle the red bowl, and push the door closed.',
                aspect: 'portrait',
              },
              {
                type: 'video',
                src: '/videos/lingbot-real-table-clear.mp4',
                poster: '/images/lingbot-real-table-clear-poster.jpg',
                label: 'Real hardware · Open-space table clearing',
                caption:
                  'Same portable bimanual platform running fine-tuned LingBot-VLA-2.0 to gather a spoon and sauce dish onto a dining tray in a real dining space.',
                aspect: 'portrait',
              },
            ],
          },
        ],
        bullets: [
          {
            lead: 'SO-101 20k-step checkpoint evaluation (14/25 successes).',
            text: 'The policy completed cube picking, drawer placement, and non-prehensile drawer closing under minor cube and drawer perturbations.',
          },
          {
            lead: 'Honest failure modes on SO-101.',
            text: 'Swapping the blue, white, and red cubes occasionally triggered wrong-color grasps, showing partial reliance on spatial priors over color semantics. Opening the left or right drawer instead of the trained middle drawer failed almost every time, pointing directly to balanced spatial randomization and human-in-the-loop DAgger corrections as the next data iteration.',
          },
        ],
      },
    ],
  },
};
