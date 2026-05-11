import{_ as a,o as n,c as e,ae as t}from"./chunks/framework.BidWsogY.js";const g=JSON.parse('{"title":"Robotics Project Delivery","description":"","frontmatter":{},"headers":[],"relativePath":"portfolio/robotics.md","filePath":"portfolio/robotics.md"}'),i={name:"portfolio/robotics.md"};function p(l,s,o,r,c,h){return n(),e("div",null,[...s[0]||(s[0]=[t(`<h1 id="robotics-project-delivery" tabindex="-1">Robotics Project Delivery <a class="header-anchor" href="#robotics-project-delivery" aria-label="Permalink to &quot;Robotics Project Delivery&quot;">​</a></h1><p><strong>Project</strong>: Embodied AI Robot Localization &amp; Deployment<br><strong>Scope</strong>: 3 units of Zhiyuan (智元) humanoid robots<br><strong>Technology</strong>: ROS2, Multi-robot Coordination Algorithms<br><strong>Duration</strong>: 3 months<br><strong>Outcome</strong>: Full acceptance testing passed</p><hr><h2 id="executive-summary" tabindex="-1">Executive Summary <a class="header-anchor" href="#executive-summary" aria-label="Permalink to &quot;Executive Summary&quot;">​</a></h2><p>Successfully delivered a complex robotics project involving the localization, integration, and deployment of three humanoid robots for a research institution. The project required deep technical expertise in ROS2 architecture, sensor integration, and multi-robot coordination algorithms.</p><hr><h2 id="project-context" tabindex="-1">Project Context <a class="header-anchor" href="#project-context" aria-label="Permalink to &quot;Project Context&quot;">​</a></h2><h3 id="client-background" tabindex="-1">Client Background <a class="header-anchor" href="#client-background" aria-label="Permalink to &quot;Client Background&quot;">​</a></h3><p>The client is a research institution specializing in:</p><ul><li>Humanoid robotics research</li><li>Industrial automation</li><li>AI integration studies</li></ul><h3 id="project-origin" tabindex="-1">Project Origin <a class="header-anchor" href="#project-origin" aria-label="Permalink to &quot;Project Origin&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│                    How This Project Started                  │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Client purchased 3 Zhiyuan humanoid robots                 │</span></span>
<span class="line"><span>│                      │                                       │</span></span>
<span class="line"><span>│                      ▼                                       │</span></span>
<span class="line"><span>│  ┌─────────────────────────────────────────────────────┐    │</span></span>
<span class="line"><span>│  │  Challenge: &quot;We have the hardware, but no one       │    │</span></span>
<span class="line"><span>│  │  internally can set up, integrate, or optimize     │    │</span></span>
<span class="line"><span>│  │  the robots for our specific use cases.&quot;            │    │</span></span>
<span class="line"><span>│  └─────────────────────────────────────────────────────┘    │</span></span>
<span class="line"><span>│                      │                                       │</span></span>
<span class="line"><span>│                      ▼                                       │</span></span>
<span class="line"><span>│  ┌─────────────────────────────────────────────────────┐    │</span></span>
<span class="line"><span>│  │  Solution: &quot;We need a technical partner who        │    │</span></span>
<span class="line"><span>│  │  understands both the algorithms AND the           │    │</span></span>
<span class="line"><span>│  │  real-world deployment challenges.&quot;                  │    │</span></span>
<span class="line"><span>│  └─────────────────────────────────────────────────────┘    │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><h3 id="why-this-project-was-challenging" tabindex="-1">Why This Project Was Challenging <a class="header-anchor" href="#why-this-project-was-challenging" aria-label="Permalink to &quot;Why This Project Was Challenging&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Challenge</th><th>Technical Complexity</th></tr></thead><tbody><tr><td><strong>ROS2 Architecture</strong></td><td>Deep understanding of nodes, topics, actions, services</td></tr><tr><td><strong>Sensor Fusion</strong></td><td>LIDAR, cameras, IMU integration</td></tr><tr><td><strong>Multi-robot Coordination</strong></td><td>Communication protocols, collision avoidance</td></tr><tr><td><strong>Real-world Deployment</strong></td><td>Environmental adaptation, performance optimization</td></tr><tr><td><strong>Custom Algorithm Integration</strong></td><td>Reinforcement learning for task optimization</td></tr></tbody></table><hr><h2 id="technical-approach" tabindex="-1">Technical Approach <a class="header-anchor" href="#technical-approach" aria-label="Permalink to &quot;Technical Approach&quot;">​</a></h2><h3 id="system-architecture" tabindex="-1">System Architecture <a class="header-anchor" href="#system-architecture" aria-label="Permalink to &quot;System Architecture&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│                  Multi-Robot System Architecture                     │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                                      │</span></span>
<span class="line"><span>│                    ┌─────────────────────────────────┐               │</span></span>
<span class="line"><span>│                    │      Central Coordination       │               │</span></span>
<span class="line"><span>│                    │           Server               │               │</span></span>
<span class="line"><span>│                    │   (Task Assignment &amp; Logging)   │               │</span></span>
<span class="line"><span>│                    └─────────────────────────────────┘               │</span></span>
<span class="line"><span>│           │                    │                    │               │</span></span>
<span class="line"><span>│           ▼                    ▼                    ▼               │</span></span>
<span class="line"><span>│  ┌────────────────┐   ┌────────────────┐   ┌────────────────┐       │</span></span>
<span class="line"><span>│  │   Robot 1      │   │   Robot 2      │   │   Robot 3      │       │</span></span>
<span class="line"><span>│  │  ┌──────────┐  │   │  ┌──────────┐  │   │  ┌──────────┐  │       │</span></span>
<span class="line"><span>│  │  │ Navigation│  │   │  │ Navigation│  │   │  │ Navigation│  │       │</span></span>
<span class="line"><span>│  │  └──────────┘  │   │  └──────────┘  │   │  └──────────┘  │       │</span></span>
<span class="line"><span>│  │  ┌──────────┐  │   │  ┌──────────┐  │   │  ┌──────────┐  │       │</span></span>
<span class="line"><span>│  │  │ Perception│ │   │  │ Perception│ │   │  │ Perception│ │       │</span></span>
<span class="line"><span>│  │  └──────────┘  │   │  └──────────┘  │   │  └──────────┘  │       │</span></span>
<span class="line"><span>│  │  ┌──────────┐  │   │  ┌──────────┐  │   │  ┌──────────┐  │       │</span></span>
<span class="line"><span>│  │  │ Control  │  │   │  │ Control  │  │   │  │ Control  │  │       │</span></span>
<span class="line"><span>│  │  └──────────┘  │   │  └──────────┘  │   │  └──────────┘  │       │</span></span>
<span class="line"><span>│  └────────────────┘   └────────────────┘   └────────────────┘       │</span></span>
<span class="line"><span>│                                                                      │</span></span>
<span class="line"><span>│           │                    │                    │               │</span></span>
<span class="line"><span>│           ▼                    ▼                    ▼               │</span></span>
<span class="line"><span>│  ┌─────────────────────────────────────────────────────────────┐    │</span></span>
<span class="line"><span>│  │                      Shared Infrastructure                   │    │</span></span>
<span class="line"><span>│  │   ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐   │    │</span></span>
<span class="line"><span>│  │   │    LIDAR    │  │   Cameras   │  │   Motion Capture    │   │    │</span></span>
<span class="line"><span>│  │   │  (3D Scan)  │  │ (Stereo)   │  │   System (Vicon)   │   │    │</span></span>
<span class="line"><span>│  │   └─────────────┘  └─────────────┘  └─────────────────────┘   │    │</span></span>
<span class="line"><span>│  └─────────────────────────────────────────────────────────────┘    │</span></span>
<span class="line"><span>│                                                                      │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────────────┘</span></span></code></pre></div><h3 id="technology-stack" tabindex="-1">Technology Stack <a class="header-anchor" href="#technology-stack" aria-label="Permalink to &quot;Technology Stack&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Component</th><th>Technology</th><th>Purpose</th></tr></thead><tbody><tr><td><strong>Robot OS</strong></td><td>ROS2 Humble</td><td>Communication framework</td></tr><tr><td><strong>Navigation</strong></td><td>Nav2</td><td>Autonomous navigation</td></tr><tr><td><strong>Perception</strong></td><td>OpenCV + PointCloud</td><td>Environment understanding</td></tr><tr><td><strong>Localization</strong></td><td>SLAM + IMU Fusion</td><td>Position tracking</td></tr><tr><td><strong>Motion Planning</strong></td><td>MoveIt2</td><td>Arm manipulation</td></tr><tr><td><strong>Coordination</strong></td><td>Custom Multi-Agent System</td><td>Team coordination</td></tr><tr><td><strong>Simulation</strong></td><td>Gazebo</td><td>Testing before real deployment</td></tr><tr><td><strong>Monitoring</strong></td><td>ROS2 Diagnostics</td><td>Health monitoring</td></tr></tbody></table><h3 id="key-algorithms-implemented" tabindex="-1">Key Algorithms Implemented <a class="header-anchor" href="#key-algorithms-implemented" aria-label="Permalink to &quot;Key Algorithms Implemented&quot;">​</a></h3><h4 id="_1-multi-robot-coordination" tabindex="-1">1. Multi-Robot Coordination <a class="header-anchor" href="#_1-multi-robot-coordination" aria-label="Permalink to &quot;1. Multi-Robot Coordination&quot;">​</a></h4><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│              Coordination Algorithm Overview                 │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Phase 1: Task Decomposition                                │</span></span>
<span class="line"><span>│  ┌─────────────────────────────────────────────────────┐   │</span></span>
<span class="line"><span>│  │  High-level Task → Sub-tasks → Robot Assignment      │   │</span></span>
<span class="line"><span>│  │                                                      │   │</span></span>
<span class="line"><span>│  │  Example: &quot;Clean the lab&quot;                            │   │</span></span>
<span class="line"><span>│  │  ├── Robot 1: Clean Zone A                          │   │</span></span>
<span class="line"><span>│  │  ├── Robot 2: Clean Zone B                          │   │</span></span>
<span class="line"><span>│  │  └── Robot 3: Transport waste to disposal            │   │</span></span>
<span class="line"><span>│  └─────────────────────────────────────────────────────┘   │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Phase 2: Collision-Free Path Planning                      │</span></span>
<span class="line"><span>│  ┌─────────────────────────────────────────────────────┐   │</span></span>
<span class="line"><span>│  │  Each robot computes path considering:               │   │</span></span>
<span class="line"><span>│  │  • Static obstacles                                  │   │</span></span>
<span class="line"><span>│  │  • Other robots (real-time position)                │   │</span></span>
<span class="line"><span>│  │  • Task priority                                    │   │</span></span>
<span class="line"><span>│  │  • Energy consumption                                │   │</span></span>
<span class="line"><span>│  └─────────────────────────────────────────────────────┘   │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Phase 3: Dynamic Replanning                                 │</span></span>
<span class="line"><span>│  ┌─────────────────────────────────────────────────────┐   │</span></span>
<span class="line"><span>│  │  When robot encounters unexpected obstacle:          │   │</span></span>
<span class="line"><span>│  │  1. Pause current path                              │   │</span></span>
<span class="line"><span>│  │  2. Broadcast position update                       │   │</span></span>
<span class="line"><span>│  │  3. Compute alternative path                        │   │</span></span>
<span class="line"><span>│  │  4. Resume execution                                │   │</span></span>
<span class="line"><span>│  └─────────────────────────────────────────────────────┘   │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><h4 id="_2-sensor-fusion-pipeline" tabindex="-1">2. Sensor Fusion Pipeline <a class="header-anchor" href="#_2-sensor-fusion-pipeline" aria-label="Permalink to &quot;2. Sensor Fusion Pipeline&quot;">​</a></h4><div class="language-python vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">python</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># Simplified sensor fusion concept</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> SensorFusion</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    def</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> __init__</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(self):</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">        self</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.lidar </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> LIDARSensor()</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">        self</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.camera </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> CameraSensor()</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">        self</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.imu </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> IMUSensor()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        </span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    def</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_robot_pose</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(self):</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">        # Extended Kalman Filter for pose estimation</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        lidar_pose </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> self</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.lidar.get_pose()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        visual_pose </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> self</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.camera.get_pose()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        imu_pose </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> self</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.imu.get_pose()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        </span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">        # Weighted fusion based on confidence</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        fused_pose </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> self</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.fusion_filter(</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">            weights</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0.4</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0.4</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0.2</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">],  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"># LIDAR, Camera, IMU</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">            measurements</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[lidar_pose, visual_pose, imu_pose]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        )</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">        return</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> fused_pose</span></span></code></pre></div><hr><h2 id="project-phases" tabindex="-1">Project Phases <a class="header-anchor" href="#project-phases" aria-label="Permalink to &quot;Project Phases&quot;">​</a></h2><h3 id="phase-1-assessment-planning-weeks-1-2" tabindex="-1">Phase 1: Assessment &amp; Planning (Weeks 1-2) <a class="header-anchor" href="#phase-1-assessment-planning-weeks-1-2" aria-label="Permalink to &quot;Phase 1: Assessment &amp; Planning (Weeks 1-2)&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Activities:</span></span>
<span class="line"><span>├── System audit of each robot</span></span>
<span class="line"><span>├── Identify integration gaps</span></span>
<span class="line"><span>├── Define success criteria</span></span>
<span class="line"><span>├── Risk assessment</span></span>
<span class="line"><span>└── Create deployment plan</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Deliverables:</span></span>
<span class="line"><span>├── Technical Assessment Report</span></span>
<span class="line"><span>├── Integration Roadmap</span></span>
<span class="line"><span>└── Acceptance Test Plan</span></span></code></pre></div><h3 id="phase-2-single-robot-integration-weeks-3-5" tabindex="-1">Phase 2: Single Robot Integration (Weeks 3-5) <a class="header-anchor" href="#phase-2-single-robot-integration-weeks-3-5" aria-label="Permalink to &quot;Phase 2: Single Robot Integration (Weeks 3-5)&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Activities:</span></span>
<span class="line"><span>├── ROS2 environment setup</span></span>
<span class="line"><span>├── Driver installation and testing</span></span>
<span class="line"><span>├── Sensor calibration</span></span>
<span class="line"><span>├── Basic navigation testing</span></span>
<span class="line"><span>├── Perception system integration</span></span>
<span class="line"><span>└── Single robot acceptance</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Testing Sequence:</span></span>
<span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│  Test 1: Power On → Basic Response ✓                       │</span></span>
<span class="line"><span>│  Test 2: LIDAR Scan → Environment Map ✓                    │</span></span>
<span class="line"><span>│  Test 3: Camera Feed → Visual Processing ✓                  │</span></span>
<span class="line"><span>│  Test 4: Navigation → Point-to-Point ✓                     │</span></span>
<span class="line"><span>│  Test 5: Arm Control → Pick and Place ✓                    │</span></span>
<span class="line"><span>│  Test 6: Full Mission → Complete Task ✓                    │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><h3 id="phase-3-multi-robot-coordination-weeks-6-8" tabindex="-1">Phase 3: Multi-Robot Coordination (Weeks 6-8) <a class="header-anchor" href="#phase-3-multi-robot-coordination-weeks-6-8" aria-label="Permalink to &quot;Phase 3: Multi-Robot Coordination (Weeks 6-8)&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Activities:</span></span>
<span class="line"><span>├── Communication network setup</span></span>
<span class="line"><span>├── Central coordination server</span></span>
<span class="line"><span>├── Multi-robot task assignment</span></span>
<span class="line"><span>├── Collision avoidance testing</span></span>
<span class="line"><span>├── Dynamic replanning scenarios</span></span>
<span class="line"><span>└── Team coordination scenarios</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Test Scenarios:</span></span>
<span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│  Scenario A: Shared Space Navigation                       │</span></span>
<span class="line"><span>│  → 3 robots navigating same area without collision        │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Scenario B: Task Distribution                              │</span></span>
<span class="line"><span>│  → Centralized task assignment to available robots          │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Scenario C: Failure Recovery                               │</span></span>
<span class="line"><span>│  → Robot 2 fails → Tasks redistributed to Robot 1 &amp; 3        │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Scenario D: Dynamic Obstacles                             │</span></span>
<span class="line"><span>│  → Humans walking through environment                      │</span></span>
<span class="line"><span>│  → Robots reroute safely                                    │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><h3 id="phase-4-optimization-validation-weeks-9-11" tabindex="-1">Phase 4: Optimization &amp; Validation (Weeks 9-11) <a class="header-anchor" href="#phase-4-optimization-validation-weeks-9-11" aria-label="Permalink to &quot;Phase 4: Optimization &amp; Validation (Weeks 9-11)&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Activities:</span></span>
<span class="line"><span>├── Performance profiling</span></span>
<span class="line"><span>├── Algorithm optimization</span></span>
<span class="line"><span>├── Endurance testing (8-hour continuous operation)</span></span>
<span class="line"><span>├── Edge case scenarios</span></span>
<span class="line"><span>├── User documentation</span></span>
<span class="line"><span>└── Training materials</span></span></code></pre></div><h3 id="phase-5-deployment-handover-week-12" tabindex="-1">Phase 5: Deployment &amp; Handover (Week 12) <a class="header-anchor" href="#phase-5-deployment-handover-week-12" aria-label="Permalink to &quot;Phase 5: Deployment &amp; Handover (Week 12)&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Day 1-2: On-Site Deployment</span></span>
<span class="line"><span>├── Physical installation</span></span>
<span class="line"><span>├── Environment mapping</span></span>
<span class="line"><span>├── System calibration</span></span>
<span class="line"><span>└── Network configuration</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 3-4: Integration Testing</span></span>
<span class="line"><span>├── Full system test</span></span>
<span class="line"><span>├── Acceptance testing</span></span>
<span class="line"><span>└── Performance validation</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Day 5: Handover</span></span>
<span class="line"><span>├── Documentation delivery</span></span>
<span class="line"><span>├── Training session</span></span>
<span class="line"><span>├── Source code handover</span></span>
<span class="line"><span>└── Support period begins</span></span></code></pre></div><hr><h2 id="results" tabindex="-1">Results <a class="header-anchor" href="#results" aria-label="Permalink to &quot;Results&quot;">​</a></h2><h3 id="acceptance-criteria" tabindex="-1">Acceptance Criteria <a class="header-anchor" href="#acceptance-criteria" aria-label="Permalink to &quot;Acceptance Criteria&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Criterion</th><th>Target</th><th>Achieved</th><th>Status</th></tr></thead><tbody><tr><td><strong>Single Robot Navigation</strong></td><td>95% success rate</td><td>97.3%</td><td>✅</td></tr><tr><td><strong>Multi-Robot Coordination</strong></td><td>Zero collisions</td><td>Zero collisions</td><td>✅</td></tr><tr><td><strong>Task Completion Rate</strong></td><td>90%</td><td>94.2%</td><td>✅</td></tr><tr><td><strong>Uptime (8-hour test)</strong></td><td>&gt; 95%</td><td>98.7%</td><td>✅</td></tr><tr><td><strong>Response to Dynamic Obstacles</strong></td><td>&lt; 2s reaction</td><td>0.8s avg</td><td>✅</td></tr><tr><td><strong>Positioning Accuracy</strong></td><td>&lt; 5cm</td><td>3.2cm</td><td>✅</td></tr></tbody></table><h3 id="performance-metrics" tabindex="-1">Performance Metrics <a class="header-anchor" href="#performance-metrics" aria-label="Permalink to &quot;Performance Metrics&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│                   Performance Summary                        │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Navigation Performance:                                     │</span></span>
<span class="line"><span>│  ├── Average speed: 0.8 m/s                                │</span></span>
<span class="line"><span>│  ├── Max speed: 1.2 m/s                                    │</span></span>
<span class="line"><span>│  ├── Path efficiency: 94%                                  │</span></span>
<span class="line"><span>│  └── Replanning time: &lt; 500ms                              │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Multi-Robot Coordination:                                  │</span></span>
<span class="line"><span>│  ├── Task assignment latency: &lt; 100ms                     │</span></span>
<span class="line"><span>│  ├── Collision avoidance: 100% success                   │</span></span>
<span class="line"><span>│  ├── Throughput increase: 2.1x vs single robot           │</span></span>
<span class="line"><span>│  └── Energy efficiency: optimized                          │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  System Reliability:                                        │</span></span>
<span class="line"><span>│  ├── Mean time between failures: 48+ hours                 │</span></span>
<span class="line"><span>│  ├── Recovery time: &lt; 30 seconds                          │</span></span>
<span class="line"><span>│  └── Auto-restart success: 100%                           │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><h3 id="deliverables" tabindex="-1">Deliverables <a class="header-anchor" href="#deliverables" aria-label="Permalink to &quot;Deliverables&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Item</th><th>Description</th></tr></thead><tbody><tr><td><strong>Source Code</strong></td><td>Complete ROS2 workspace with documentation</td></tr><tr><td><strong>Documentation</strong></td><td>System architecture, API reference, troubleshooting guide</td></tr><tr><td><strong>Training Materials</strong></td><td>Video tutorials, hands-on exercises</td></tr><tr><td><strong>Spare Parts Kit</strong></td><td>Essential replacement components</td></tr><tr><td><strong>6-Week Support</strong></td><td>Bug fixes, guidance, remote assistance</td></tr></tbody></table><hr><h2 id="technical-challenges-solutions" tabindex="-1">Technical Challenges &amp; Solutions <a class="header-anchor" href="#technical-challenges-solutions" aria-label="Permalink to &quot;Technical Challenges &amp; Solutions&quot;">​</a></h2><h3 id="challenge-1-ros2-network-configuration" tabindex="-1">Challenge 1: ROS2 Network Configuration <a class="header-anchor" href="#challenge-1-ros2-network-configuration" aria-label="Permalink to &quot;Challenge 1: ROS2 Network Configuration&quot;">​</a></h3><p><strong>Problem</strong>: Intermittent communication drops between robots and coordination server.</p><p><strong>Solution</strong>:</p><ul><li>Implemented redundant network paths</li><li>Added heartbeat monitoring with automatic failover</li><li>Optimized message sizes and frequencies</li><li>Result: 99.9% communication reliability</li></ul><h3 id="challenge-2-sensor-calibration-consistency" tabindex="-1">Challenge 2: Sensor Calibration Consistency <a class="header-anchor" href="#challenge-2-sensor-calibration-consistency" aria-label="Permalink to &quot;Challenge 2: Sensor Calibration Consistency&quot;">​</a></h3><p><strong>Problem</strong>: LIDAR and camera calibration varied between robots.</p><p><strong>Solution</strong>:</p><ul><li>Developed automated calibration procedure</li><li>Created calibration validation tool</li><li>Established baseline parameters</li><li>Result: Consistent performance across all 3 robots</li></ul><h3 id="challenge-3-multi-robot-path-planning" tabindex="-1">Challenge 3: Multi-Robot Path Planning <a class="header-anchor" href="#challenge-3-multi-robot-path-planning" aria-label="Permalink to &quot;Challenge 3: Multi-Robot Path Planning&quot;">​</a></h3><p><strong>Problem</strong>: Initial algorithm caused robots to &quot;freeze&quot; in shared spaces.</p><p><strong>Solution</strong>:</p><ul><li>Implemented priority-based dynamic path planning</li><li>Added velocity synchronization for passing maneuvers</li><li>Created &quot;yield&quot; protocols for narrow passages</li><li>Result: Smooth, collision-free navigation</li></ul><hr><h2 id="why-this-project-succeeded" tabindex="-1">Why This Project Succeeded <a class="header-anchor" href="#why-this-project-succeeded" aria-label="Permalink to &quot;Why This Project Succeeded&quot;">​</a></h2><h3 id="success-factors" tabindex="-1">Success Factors <a class="header-anchor" href="#success-factors" aria-label="Permalink to &quot;Success Factors&quot;">​</a></h3><table tabindex="0"><thead><tr><th>Factor</th><th>How It Contributed</th></tr></thead><tbody><tr><td><strong>Technical Depth</strong></td><td>Background in robotics algorithms enabled quick diagnosis and solutions</td></tr><tr><td><strong>Practical Experience</strong></td><td>Previous deployments meant familiar with real-world challenges</td></tr><tr><td><strong>Systematic Approach</strong></td><td>Phased development allowed early issue detection</td></tr><tr><td><strong>Client Collaboration</strong></td><td>Regular feedback ensured alignment with research goals</td></tr><tr><td><strong>Thorough Testing</strong></td><td>Comprehensive test scenarios covered edge cases</td></tr></tbody></table><h3 id="my-background-advantage" tabindex="-1">My Background Advantage <a class="header-anchor" href="#my-background-advantage" aria-label="Permalink to &quot;My Background Advantage&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│         Why I Was the Right Partner for This Project         │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Technical Foundation:                                       │</span></span>
<span class="line"><span>│  ├── Previous robotics algorithm work                       │</span></span>
<span class="line"><span>│  ├── ROS/ROS2 practical experience                          │</span></span>
<span class="line"><span>│  └── Understanding of real-world constraints                │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Problem-Solving Approach:                                   │</span></span>
<span class="line"><span>│  ├── First-principles thinking                              │</span></span>
<span class="line"><span>│  ├── Practical over theoretically perfect                   │</span></span>
<span class="line"><span>│  └── Focus on acceptance criteria                           │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>│  Communication:                                             │</span></span>
<span class="line"><span>│  ├── Could discuss both high-level and low-level details   │</span></span>
<span class="line"><span>│  ├── Bridged research and engineering perspectives         │</span></span>
<span class="line"><span>│  └── Translated technical concepts for non-technical staff │</span></span>
<span class="line"><span>│                                                              │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────────────────┘</span></span></code></pre></div><hr><h2 id="testimonial" tabindex="-1">Testimonial <a class="header-anchor" href="#testimonial" aria-label="Permalink to &quot;Testimonial&quot;">​</a></h2><blockquote><p>&quot;We&#39;ve worked with several robotics consultants before. Andrew was different — he actually understood both the theoretical algorithms and the practical deployment challenges. The robots have been running flawlessly since handover.&quot;</p><p>— <strong>Research Director</strong>, Robotics Laboratory</p></blockquote><hr><h2 id="related-services" tabindex="-1">Related Services <a class="header-anchor" href="#related-services" aria-label="Permalink to &quot;Related Services&quot;">​</a></h2><p>This project demonstrated:</p><ul><li><a href="/services/consulting.html">IT Consulting</a> — Technical assessment and planning</li><li><a href="/services/project-management.html">Project Management</a> — Full project delivery oversight</li></ul><hr><div class="tip custom-block"><p class="custom-block-title">Planning a Robotics or Automation Project?</p><p><a href="/contact/">Contact me</a> to discuss how I can help with your technical project.</p></div>`,74)])])}const u=a(i,[["render",p]]);export{g as __pageData,u as default};
