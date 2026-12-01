/* =========================================================================
   1. PRESENTATION CONTENT & NARRATIVE ARCHITECTURE (KTU GNEST305 MODULE 4)
   ========================================================================= */
const SCENES = [
  {
    id: 'scene-1',
    number: 1,
    title: 'The Data Science Prism',
    shortDesc: 'Extracting insight from raw data: 5 core steps and transformative industry benefits.',
    camera: { pos: [0, 2.0, 11.8], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'Raw Data to Actionable Insight',
        duration: 16,
        heading: 'What Is Data Science?',
        summary: 'Data Science is a multidisciplinary field combining mathematics, statistics, artificial intelligence, and computer engineering to extract meaningful insights from raw data.',
        highlights: [
          { label: '5 Core Steps', text: '1. Data Collection → 2. Data Cleaning → 3. Data Analysis → 4. Visualization → 5. Decision-Making.', color: 'teal' },
          { label: 'Core Questions', text: 'What do customers want? How can we improve services? What are upcoming sales trends?', color: 'amber' }
        ],
        formula: 'Raw Data  ⟶  [ Data Science Prism ]  ⟶  Actionable Business Insights',
        narration: 'Welcome to G N E S T 305, Module Four: Introduction to Data Science. Raw data alone is meaningless noise. Data Science acts as an analytical prism—combining mathematics, statistics, artificial intelligence, and computer engineering across five essential steps: data collection, data cleaning, statistical analysis, visualization, and strategic decision-making.',
        notes: 'Point to the 3D crystal prism refracting incoming raw data particles into five distinct insight beams.'
      },
      {
        title: 'Benefits Across Six Industries',
        duration: 15,
        heading: 'Transforming Global Operations',
        summary: 'From diagnosing diseases earlier to preventing financial fraud and optimizing city traffic, Data Science drives efficiency, personalization, and smarter decisions.',
        highlights: [
          { label: 'Healthcare & Finance', text: 'Disease prediction, drug discovery, fraud detection, and risk management.', color: 'teal' },
          { label: 'Retail & Marketing', text: 'Personalized recommendations (Amazon, Netflix), segmentation, and ROI optimization.', color: 'amber' },
          { label: 'Transport & Mfg', text: 'Route optimization, traffic management, predictive maintenance, and quality control.', color: 'cyan' }
        ],
        formula: 'Decision-Making + Efficiency + Personalization + Societal Impact',
        narration: 'Across society, those refracted insights transform six major sectors: personalized diagnostics in healthcare, real-time fraud detection in finance, tailored recommendations in retail, targeted campaigns in marketing, route optimization in transportation, and predictive maintenance in manufacturing.',
        notes: 'Highlight the six orbiting industry benefit nodes around the prism.'
      }
    ]
  },
  {
    id: 'scene-2',
    number: 2,
    title: 'The Dual Engines: Statistics & ML',
    shortDesc: 'How Statistics and Machine Learning work together as the analytical core of Data Science.',
    camera: { pos: [0, 2.4, 11.6], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'Statistics: The Analytical Backbone',
        duration: 15,
        heading: 'Understanding, Testing & Validating Data',
        summary: 'Statistics provides the mathematical rigor to summarize datasets, clean anomalies, test hypotheses, model uncertainty, and evaluate predictive reliability.',
        highlights: [
          { label: 'Exploration & Prep', text: 'Mean, median, mode, variance, handling missing values, and feature scaling.', color: 'amber' },
          { label: 'Inference & Testing', text: 'Hypothesis testing, probability theory, and regression/correlation analysis.', color: 'teal' },
          { label: 'Model Evaluation', text: 'Cross-validation and residual analysis to verify generalization.', color: 'cyan' }
        ],
        formula: 'Statistics = Summarization + Hypothesis Testing + Bayesian & Residual Validation',
        narration: 'At the heart of Data Science sit two coupled engines. The first is Statistics—the golden analytical backbone. Statistics summarizes raw distributions, guides preprocessing, validates assumptions through hypothesis testing, and verifies model reliability using cross-validation and residual analysis.',
        notes: 'Point to the golden statistical distribution engine on the left side of the 3D scene.'
      },
      {
        title: 'Machine Learning: The Algorithmic Engine',
        duration: 15,
        heading: 'Pattern Recognition & Automation',
        summary: 'Machine Learning acts as an algorithmic model—allowing data itself to shape predictive systems for forecasting, NLP, vision, recommendations, and anomaly detection.',
        highlights: [
          { label: 'Core Roles', text: 'Pattern recognition, prediction & forecasting, and automated decision-making.', color: 'teal' },
          { label: 'Key Applications', text: 'Predictive analytics, image & object recognition, NLP (chatbots), recommenders, and anomaly detection.', color: 'cyan' }
        ],
        formula: 'Machine Learning = Data-Driven Pattern Recognition + Automated Forecasting',
        narration: 'Coupled directly to Statistics is the cyan Machine Learning engine. Rather than relying on static rules, algorithmic models let historical data shape the decision boundary—powering predictive analytics, self-driving object recognition, natural language chatbots, streaming recommendations, and banking anomaly detection.',
        notes: 'Point to the cyan ML pattern-recognition lattice coupled to the golden statistical engine.'
      }
    ]
  },
  {
    id: 'scene-3',
    number: 3,
    title: 'The Data Science Lifecycle',
    shortDesc: 'The 7-stage iterative workflow from Business Understanding to Deployment & Automation.',
    camera: { pos: [0, 3.6, 11.5], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'From Research Goal to EDA',
        duration: 16,
        heading: 'Stages 1 to 4: Preparing the Foundation',
        summary: 'A structured Data Science project begins with a clear project charter, ethical data retrieval, rigorous cleansing/integration/transformation, and visual Exploratory Data Analysis.',
        highlights: [
          { label: '1. Business Goal', text: 'Define objectives, scope, and project charter.', color: 'amber' },
          { label: '2. Data Retrieval', text: 'Collect internal/external data with legal & ethical ownership checks.', color: 'teal' },
          { label: '3. Preparation & 4. EDA', text: 'Cleansing, integration, transformation; scatter plots, histograms & box plots.', color: 'cyan' }
        ],
        formula: 'Goal → Retrieve → Cleanse / Integrate / Transform → EDA',
        narration: 'Executing Data Science reliably requires a structured seven-stage lifecycle. It begins by setting a clear business goal and project charter, followed by ethical data retrieval. Next, data preparation cleanses errors, integrates sources, and transforms features. In stage four, Exploratory Data Analysis uses histograms, box plots, and scatter plots to uncover hidden trends.',
        notes: 'Follow the glowing data packets orbiting through nodes 1 to 4 of the 3D ring.'
      },
      {
        title: 'Modeling, Evaluation, Deployment & Tools',
        duration: 15,
        heading: 'Stages 5 to 7: Production & Ecosystem',
        summary: 'Once explored, teams build predictive models, validate metrics, present findings to stakeholders, and automate deployment using industry-standard tools.',
        highlights: [
          { label: '5. Modeling & 6. Eval', text: 'Build ML/DL models and evaluate accuracy, precision, recall, and interpretability.', color: 'teal' },
          { label: '7. Deploy & Automate', text: 'Present graphs/reports to stakeholders and automate continuous pipelines.', color: 'amber' },
          { label: 'Core Tool Stack', text: 'Python · R · SQL · SAS · MATLAB · Java', color: 'cyan' }
        ],
        formula: 'Data Modeling → Model Evaluation → Presentation, Deployment & Automation',
        narration: 'In stages five and six, we build predictive models and rigorously evaluate their accuracy and interpretability. Finally, stage seven presents clear findings to stakeholders and automates the model in production. Across this entire lifecycle, practitioners rely on six core tools: Python, R, SQL, SAS, MATLAB, and Java.',
        notes: 'Point out that the lifecycle is iterative—insights from Deployment loop back into Business Understanding.'
      }
    ]
  },
  {
    id: 'scene-4',
    number: 4,
    title: 'Data Science Modelling & Loan Default Lab',
    shortDesc: 'The 10-step modelling workflow and interactive Bank Loan Default Logistic Regression Lab.',
    camera: { pos: [2.4, 2.5, 11.0], lookAt: [0, 0.2, 0] },
    hasSim: true,
    beats: [
      {
        title: 'The 10-Step Modelling Process',
        duration: 16,
        heading: 'Engineering Reliable Predictive Models',
        summary: 'Modelling translates clean data into tested predictions through ten disciplined steps—highlighted by the standard 80/20 train-test split, cross-validation, and hyperparameter tuning.',
        highlights: [
          { label: 'Steps 1–5', text: '1. Define → 2. Collect → 3. Clean → 4. Explore (EDA) → 5. Split (e.g., 80% Train / 20% Test).', color: 'teal' },
          { label: 'Steps 6–10', text: '6. Choose Model → 7. Train → 8. Evaluate → 9. Improve (Tune) → 10. Deploy.', color: 'amber' }
        ],
        formula: 'Standard Split: 80% Training Set  |  20% Testing Set',
        narration: 'Let us zoom into the ten-step Data Science Modelling process. After defining the problem, collecting, cleaning, and exploring data, we split the dataset—typically eighty percent for training and twenty percent for testing unseen performance. We then select a baseline model, train parameters, evaluate metrics, iteratively improve via tuning, and deploy.',
        notes: 'Adjust the Train/Test split slider in the right-hand lab to demonstrate 80/20 partitioning.'
      },
      {
        title: 'KTU Case Study: Bank Loan Default',
        duration: 17,
        heading: 'Why Logistic Regression Wins',
        summary: 'A bank predicts Loan Default (Yes/No) using Age, Income, Loan Amount, and Previous Default. Feature engineering adds Debt Ratio = Loan Amount / Income.',
        highlights: [
          { label: 'Feature Engineering', text: 'Debt Ratio = Loan Amount / Income; stratified k-fold cross-validation.', color: 'cyan' },
          { label: 'Why Logistic Reg?', text: 'Binary target (Yes/No), calibrated probability outputs, and high interpretability for banking ethics.', color: 'teal' }
        ],
        formula: 'Debt Ratio = Loan / Income   |   P(Default) = 1 / (1 + e⁻ᶻ)',
        narration: 'Consider the classic K T U banking case study: predicting whether a loan applicant will default. We engineer a crucial feature—Debt Ratio, equal to Loan Amount divided by Income—and select Logistic Regression as our baseline because the target is binary, it outputs calibrated risk probabilities, and its coefficients are transparent for fairness audits. Test applicant profiles live in the simulator.',
        notes: 'Drag the Loan Amount, Income, and Previous Default controls in the right panel to watch the 3D risk gauge shift between Safe (Teal) and Default (Amber/Rose).'
      }
    ]
  },
  {
    id: 'scene-5',
    number: 5,
    title: 'Big Data: The 5 V\'s & Distributed Stack',
    shortDesc: 'Volume, Velocity, Variety, Veracity, Value, 3-layer architecture, and Bank Daily Data Lab.',
    camera: { pos: [0, 2.6, 11.8], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'The 5 V\'s of Big Data',
        duration: 16,
        heading: 'Beyond Traditional Processing Tools',
        summary: 'Big Data encompasses structured (tables), semi-structured (JSON, XML), and unstructured (text, images, video) datasets characterized by five defining dimensions.',
        highlights: [
          { label: 'Volume & Velocity', text: 'Terabytes to petabytes (YouTube: 500+ hrs/min) streaming in real time.', color: 'teal' },
          { label: 'Variety & Veracity', text: 'Multiple formats (text, audio, video, logs) requiring cleansing of noise & errors.', color: 'amber' },
          { label: 'Value', text: 'Extracting relevant business insights—fraud detection, personalization, efficiency.', color: 'cyan' }
        ],
        formula: 'Big Data = Volume + Velocity + Variety + Veracity + Value',
        narration: 'When datasets grow too vast and fast for traditional databases, we enter the realm of Big Data—defined by five Vs. Volume measures massive scale, like five hundred hours of video uploaded to YouTube every minute. Velocity captures real-time streaming speed. Variety spans structured tables, semi-structured JSON, and unstructured video. Veracity ensures trustworthiness, and Value turns analytics into business impact.',
        notes: 'Use the 5 V\'s Simulator on the right to load the Bank Daily Big Data Case Study preset.'
      },
      {
        title: '3-Layer Architecture & Bank Daily Case',
        duration: 16,
        heading: 'Integration → Storage → Analytics',
        summary: 'Big Data pipelines ingest multi-source streams, store them in distributed data lakes, and run parallel analytics. A bank’s 500k transactions, 50k texts, and ATM videos exhibit all 5 V\'s.',
        highlights: [
          { label: '1. Integration', text: 'Apache NiFi, Flume, Sqoop (collecting apps, sensors, logs).', color: 'teal' },
          { label: '2. Storage', text: 'Hadoop HDFS, Amazon S3, Google Cloud Storage, Hive, NoSQL.', color: 'amber' },
          { label: '3. Analysis & Viz', text: 'Apache Spark, Python (Pandas, NumPy), Tableau, Power BI.', color: 'cyan' }
        ],
        formula: 'NiFi / Flume / Sqoop  →  HDFS / S3 / NoSQL  →  Spark / Tableau / Power BI',
        narration: 'Big Data operates across three distributed layers: Integration tools like Apache NiFi, Flume, and Sqoop collect streams; Storage layers like Hadoop HDFS, Amazon S3, and NoSQL hold petabytes reliably; and Analytics tools like Apache Spark, Python, Tableau, and Power BI extract insights. Click the Bank Daily Data preset to inspect all five Vs in action.',
        notes: 'Highlight the Bank Daily Case Study: 500,000 numerical transactions, 50,000 text feedback forms, and ATM surveillance video.'
      }
    ]
  },
  {
    id: 'scene-6',
    number: 6,
    title: 'Module 4 Solved Case Studies & Vault',
    shortDesc: 'Searchable reference vault with complete KTU exam solutions, checklists, and tool stacks.',
    camera: { pos: [0, 2.0, 12.2], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Complete Module 4 Revision Vault',
        duration: 14,
        heading: 'Exam-Ready Solutions & Reference',
        summary: 'Review the complete 8-step Bank Loan Default solution, the Bank Daily Big Data 5 V\'s breakdown, Statistics vs. ML comparison, and the 10-Step Modelling Checklist.',
        highlights: [
          { label: 'Case Study 1', text: 'Bank Loan Default (8-step pipeline + Logistic Regression justification).', color: 'teal' },
          { label: 'Case Study 2', text: 'Bank Daily Data (500k txns, 50k text, ATM video → all 5 V\'s).', color: 'amber' },
          { label: 'Quick Reference', text: 'Statistics vs. ML, 10-Step Modelling Checklist & Big Data Ecosystem.', color: 'cyan' }
        ],
        formula: 'KTU GNEST305 · Module 4 Complete · Introduction to Data Science',
        narration: 'We conclude Module Four with the interactive Solved Case Studies and Reference Vault. Filter by Case Studies, Lifecycle, or Big Data on the right panel to review every exam-ready solution, including the Bank Loan Default workflow and the five Vs banking breakdown. Thank you for completing GNEST305 Module Four.',
        notes: 'Invite students to explore the Vault or export the full transcript in TXT, SRT, or WebVTT format.'
      }
    ]
  }
];

/* =========================================================================
   2. GLOBAL STATE & TIMELINE ENGINE (ZERO BACKGROUND NOISE — VOICE ONLY)
   ========================================================================= */
const state = {
  sceneIdx: 0,
  beatIdx: 0,
  mode: 'documentary',
  isPlaying: false,
  autoPlay: true,
  speed: 1.0,
  voiceEnabled: true,
  subtitlesEnabled: true,
  beatElapsed: 0,
  totalPresentationSeconds: 0,
  presenterElapsed: 0,
  hudTimeout: null,
  presenterWin: null,
  isSpeaking: false
};

const FLAT_BEATS = [];
let accTime = 0;
SCENES.forEach((sc, sIdx) => {
  sc.startTime = accTime;
  sc.beats.forEach((bt, bIdx) => {
    bt.startTime = accTime;
    bt.endTime = accTime + bt.duration;
    FLAT_BEATS.push({ sIdx, bIdx, scene: sc, beat: bt });
    accTime += bt.duration;
  });
});
state.totalPresentationSeconds = accTime;

/* =========================================================================
   3. CLEAN VOICE-ONLY NARRATOR (WEB SPEECH API — NO WEB AUDIO NOISE)
   ========================================================================= */
const narrator = {
  stop() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    state.isSpeaking = false;
  },
  speak(text, onEnd) {
    this.stop();
    if (!state.voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = state.speed;
      u.pitch = 1.0;
      u.volume = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const pref = voices.find(v => /en(-|_)(US|GB|IN)/i.test(v.lang) && /Natural|Google|Samantha|Daniel|Microsoft/i.test(v.name))
                || voices.find(v => /^en/i.test(v.lang));
      if (pref) u.voice = pref;
      u.onstart = () => { state.isSpeaking = true; };
      u.onend = () => {
        state.isSpeaking = false;
        if (onEnd) onEnd();
      };
      u.onerror = () => { state.isSpeaking = false; };
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
};

/* =========================================================================
   4. THREE.JS & CUSTOM GLSL SHADER CINEMATIC GRAPHICS ENGINE
   ========================================================================= */
let renderer, threeScene, camera, bgUniforms;
let sceneGroups = [];
let cameraTargetPos = new THREE.Vector3(0, 2.0, 11.8);
let cameraTargetLook = new THREE.Vector3(0, 0, 0);
let currentLook = new THREE.Vector3(0, 0, 0);
let mouseNorm = { x: 0, y: 0 };
let isDragging = false, prevPointer = { x: 0, y: 0 };
let orbitOffset = { theta: 0, phi: 0 };

// Dynamic 3D references
let prismGroup, dualEnginesGroup, lifecyclePackets = [], loanGaugeMesh, bigDataTowers = [], vaultLattice;

function initThree() {
  const canvas = document.getElementById('webgl-canvas');
  if (typeof THREE === 'undefined') { initCanvas2DFallback(canvas); return; }
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    initCanvas2DFallback(canvas);
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  threeScene = new THREE.Scene();
  threeScene.fog = new THREE.FogExp2(0x05080f, 0.026);

  camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 2.0, 11.8);

  threeScene.add(new THREE.AmbientLight(0x94a3b8, 0.6));
  const keyLight = new THREE.DirectionalLight(0x14b8a6, 1.45);
  keyLight.position.set(8, 12, 10);
  threeScene.add(keyLight);
  const rimLight = new THREE.PointLight(0xf59e0b, 1.8, 32);
  rimLight.position.set(-8, 5, -6);
  threeScene.add(rimLight);
  const fillLight = new THREE.PointLight(0x06b6d4, 1.2, 26);
  fillLight.position.set(6, -4, 6);
  threeScene.add(fillLight);

  // Custom GLSL Atmospheric Backdrop Shader (Obsidian-Slate to Teal/Amber)
  bgUniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uAccent: { value: new THREE.Color(0x14b8a6) }
  };
  const bgMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 80, 64, 64),
    new THREE.ShaderMaterial({
      uniforms: bgUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElev;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float wave = sin(pos.x * 0.13 + uTime * 0.4) * cos(pos.y * 0.13 + uTime * 0.35) * 1.3;
          pos.z += wave + uMouse.x * 0.5;
          vElev = wave;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uAccent;
        varying vec2 vUv;
        varying float vElev;
        void main() {
          vec2 grid = abs(fract(vUv * 26.0 - 0.5) - 0.5) / fwidth(vUv * 26.0);
          float line = 1.0 - min(min(grid.x, grid.y), 1.0);
          float radial = smoothstep(0.85, 0.12, length(vUv - 0.5));
          vec3 col = mix(vec3(0.02, 0.04, 0.08), uAccent, line * 0.22 * radial + max(0.0, vElev) * 0.04);
          gl_FragColor = vec4(col, 0.54 * radial);
        }
      `
    })
  );
  bgMesh.position.set(0, -4, -22);
  bgMesh.rotation.x = -0.35;
  threeScene.add(bgMesh);

  // Ambient Starfield
  const pCount = 420;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 45;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 35 - 5;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  threeScene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.08, transparent: true, opacity: 0.48 })));

  sceneGroups = [
    buildScene1Prism(),
    buildScene2DualEngines(),
    buildScene3Lifecycle(),
    buildScene4Modelling(),
    buildScene5BigData(),
    buildScene6Vault()
  ];
  sceneGroups.forEach((g, idx) => { g.visible = idx === 0; threeScene.add(g); });

  window.addEventListener('resize', () => {
    if (!renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  canvas.addEventListener('mousedown', (e) => { isDragging = true; prevPointer = { x: e.clientX, y: e.clientY }; });
  window.addEventListener('mouseup', () => { isDragging = false; });
  window.addEventListener('mousemove', (e) => {
    mouseNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseNorm.y = -(e.clientY / window.innerHeight) * 2 + 1;
    if (isDragging) {
      orbitOffset.theta += (e.clientX - prevPointer.x) * 0.005;
      orbitOffset.phi = Math.max(-0.5, Math.min(0.6, orbitOffset.phi + (e.clientY - prevPointer.y) * 0.004));
      prevPointer = { x: e.clientX, y: e.clientY };
    }
  });
}

function initCanvas2DFallback(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);
  const draw = () => {
    const grad = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 40, canvas.width/2, canvas.height/2, canvas.width*0.7);
    grad.addColorStop(0, '#0f2933');
    grad.addColorStop(1, '#05080f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    requestAnimationFrame(draw);
  };
  draw();
}

// Scene 1: 3D Crystal Prism + 5 Insight Beams + 6 Orbiting Industry Nodes
function buildScene1Prism() {
  const g = new THREE.Group();
  prismGroup = new THREE.Group();
  prismGroup.position.set(1.0, 0, 0);

  // Triangular Crystal Prism
  const prism = new THREE.Mesh(
    new THREE.CylinderGeometry(1.3, 1.3, 2.2, 3),
    new THREE.MeshStandardMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.42, roughness: 0.12, metalness: 0.65 })
  );
  prism.rotation.z = Math.PI / 6;
  const prismWire = new THREE.Mesh(
    new THREE.CylinderGeometry(1.34, 1.34, 2.24, 3),
    new THREE.MeshBasicMaterial({ color: 0x5eead4, wireframe: true, transparent: true, opacity: 0.5 })
  );
  prismWire.rotation.z = Math.PI / 6;
  prismGroup.add(prism, prismWire);

  // Incoming raw data beam + 5 refracted insight beams
  g.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-3.8, 0, 0), new THREE.Vector3(0.2, 0, 0)]),
    new THREE.LineBasicMaterial({ color: 0x94a3b8 })
  ));
  const beamColors = [0x14b8a6, 0x06b6d4, 0xf59e0b, 0x10b981, 0x38bdf8];
  beamColors.forEach((col, i) => {
    const y = (i - 2) * 0.75;
    g.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(1.6, 0, 0), new THREE.Vector3(5.2, y, 0)]),
      new THREE.LineBasicMaterial({ color: col })
    ));
  });

  // 6 Industry Benefit Nodes
  const orbit = new THREE.Group();
  orbit.name = 'industryOrbit';
  orbit.position.set(1.0, 0, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.26),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xf59e0b : 0x14b8a6, emissive: i % 2 === 0 ? 0xf59e0b : 0x14b8a6, emissiveIntensity: 0.4 })
    );
    node.position.set(Math.cos(a) * 3.1, Math.sin(a * 2) * 0.5, Math.sin(a) * 3.1);
    orbit.add(node);
  }
  g.add(prismGroup, orbit);
  return g;
}

// Scene 2: Dual Coupled Engines (Golden Statistics + Cyan ML Lattice)
function buildScene2DualEngines() {
  const g = new THREE.Group();
  dualEnginesGroup = new THREE.Group();

  const statEngine = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.1, 0.24, 72, 12),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.75, emissive: 0x78350f, emissiveIntensity: 0.35 })
  );
  statEngine.position.set(-1.7, 0, 0);
  statEngine.name = 'statEngine';

  const mlEngine = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 1),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true, roughness: 0.2, metalness: 0.6 })
  );
  mlEngine.position.set(2.3, 0, 0);
  mlEngine.name = 'mlEngine';

  const bridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 3.2, 12),
    new THREE.MeshStandardMaterial({ color: 0x14b8a6, emissive: 0x14b8a6, emissiveIntensity: 0.6 })
  );
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0.3, 0, 0);

  dualEnginesGroup.add(statEngine, mlEngine, bridge);
  g.add(dualEnginesGroup);
  return g;
}

// Scene 3: 7-Node Orbital Data Science Lifecycle Ring
function buildScene3Lifecycle() {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.2, 0.04, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.45 })
  );
  ring.rotation.x = Math.PI / 2.4;
  g.add(ring);

  lifecyclePackets = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const x = Math.cos(a) * 3.2;
    const y = Math.sin(a) * 1.1;
    const z = Math.sin(a) * 3.0;
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 18, 18),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x14b8a6 : 0xf59e0b, emissive: i % 2 === 0 ? 0x14b8a6 : 0xf59e0b, emissiveIntensity: 0.45 })
    );
    node.position.set(x, y, z);
    g.add(node);
  }

  for (let k = 0; k < 10; k++) {
    const pkt = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    g.add(pkt);
    lifecyclePackets.push({ mesh: pkt, angle: (k / 10) * Math.PI * 2 });
  }
  return g;
}

// Scene 4: 10-Step Modelling Pipeline + Dynamic Loan Default Risk Sphere
function buildScene4Modelling() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(8, 8, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.8, 0);
  g.add(grid);

  loanGaugeMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.45, 2),
    new THREE.MeshStandardMaterial({ color: 0x14b8a6, wireframe: true, emissive: 0x14b8a6, emissiveIntensity: 0.45 })
  );
  loanGaugeMesh.position.set(-0.2, 0.3, 0);
  g.add(loanGaugeMesh);

  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.75),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.8 })
  );
  core.position.set(-0.2, 0.3, 0);
  core.name = 'loanCore';
  g.add(core);
  return g;
}

// Scene 5: 5 V's Kinetic Monument (5 Dynamic Towers)
function buildScene5BigData() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(9, 9, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.8, 0);
  g.add(grid);

  bigDataTowers = [];
  const colors = [0x14b8a6, 0x06b6d4, 0xf59e0b, 0x10b981, 0x38bdf8];
  for (let i = 0; i < 5; i++) {
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 1, 0.75),
      new THREE.MeshStandardMaterial({ color: colors[i], roughness: 0.25, metalness: 0.6, emissive: colors[i], emissiveIntensity: 0.25 })
    );
    tower.position.set((i - 2) * 1.25 - 0.5, -1.3, 0);
    g.add(tower);
    bigDataTowers.push(tower);
  }
  return g;
}

// Scene 6: Rotating Knowledge Lattice
function buildScene6Vault() {
  const g = new THREE.Group();
  vaultLattice = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), new THREE.MeshStandardMaterial({ color: 0x14b8a6, wireframe: true, transparent: true, opacity: 0.45 }));
  const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.8 }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.03, 12, 64), new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.5 }));
  ring.rotation.x = Math.PI / 3;
  vaultLattice.add(outer, inner, ring);
  g.add(vaultLattice);
  return g;
}

/* =========================================================================
   5. INTERACTIVE SIMULATIONS (LOAN DEFAULT LAB, 5 V'S LAB, SOLVED VAULT)
   ========================================================================= */
// --- Scene 4: Train/Test Split & Bank Loan Default Logistic Regression Lab ---
function renderScene4Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="text-[11px] font-mono uppercase tracking-wider text-teal-400 mb-2">Loan Default &amp; Modelling Lab</div>
    <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 mb-3 text-xs font-mono">
      <div class="flex justify-between mb-1"><span>Train / Test Split</span><span id="split-val" class="text-teal-300 font-bold">80% / 20%</span></div>
      <input id="split-slider" type="range" min="60" max="90" step="5" value="80" class="w-full" oninput="updateSplitSim()" />
    </div>

    <div class="text-[11px] font-mono text-amber-300 mb-2">KTU Case Study: Bank Loan Default (Logistic Regression)</div>
    <div class="space-y-2 text-xs font-mono mb-3">
      <div><div class="flex justify-between"><span>Age (yrs)</span><span id="ld-age-v" class="text-white">32</span></div><input id="ld-age" type="range" min="21" max="65" value="32" class="w-full" oninput="updateLoanSim()" /></div>
      <div><div class="flex justify-between"><span>Annual Income (₹L)</span><span id="ld-inc-v" class="text-white">6.0</span></div><input id="ld-inc" type="range" min="2" max="25" step="0.5" value="6" class="w-full" oninput="updateLoanSim()" /></div>
      <div><div class="flex justify-between"><span>Loan Amount (₹L)</span><span id="ld-loan-v" class="text-white">12.0</span></div><input id="ld-loan" type="range" min="1" max="30" step="0.5" value="12" class="w-full" oninput="updateLoanSim()" /></div>
      <label class="flex items-center justify-between p-2 rounded-lg bg-slate-900/70 border border-slate-800 cursor-pointer">
        <span>Previous Default?</span>
        <input id="ld-prev" type="checkbox" class="accent-amber-500 w-4 h-4" onchange="updateLoanSim()" />
      </label>
    </div>

    <div class="grid grid-cols-3 gap-2 text-center font-mono">
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">Debt Ratio</div><div id="ld-dr" class="text-sm font-bold text-cyan-300">2.00</div></div>
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">P(Default)</div><div id="ld-prob" class="text-sm font-bold text-amber-300">38.2%</div></div>
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">Prediction</div><div id="ld-cls" class="text-sm font-bold text-teal-400">NO</div></div>
    </div>
  `;
  updateSplitSim();
  updateLoanSim();
}

function updateSplitSim() {
  const tr = parseInt(document.getElementById('split-slider')?.value || 80, 10);
  document.getElementById('split-val').textContent = `${tr}% / ${100 - tr}%`;
}

function updateLoanSim() {
  const age = parseFloat(document.getElementById('ld-age')?.value || 32);
  const inc = parseFloat(document.getElementById('ld-inc')?.value || 6);
  const loan = parseFloat(document.getElementById('ld-loan')?.value || 12);
  const prev = document.getElementById('ld-prev')?.checked ? 1 : 0;

  const debtRatio = loan / inc;
  // Interpretable Logistic Regression linear score z
  const z = -2.2 + 0.95 * debtRatio + 1.85 * prev - 0.025 * (age - 25);
  const prob = 1 / (1 + Math.exp(-z));
  const isDefault = prob >= 0.5;

  document.getElementById('ld-age-v').textContent = age;
  document.getElementById('ld-inc-v').textContent = inc.toFixed(1);
  document.getElementById('ld-loan-v').textContent = loan.toFixed(1);
  document.getElementById('ld-dr').textContent = debtRatio.toFixed(2);
  document.getElementById('ld-prob').textContent = (prob * 100).toFixed(1) + '%';
  const clsEl = document.getElementById('ld-cls');
  clsEl.textContent = isDefault ? 'YES (Risk)' : 'NO (Safe)';
  clsEl.className = isDefault ? 'text-sm font-bold text-rose-400' : 'text-sm font-bold text-teal-400';

  if (loanGaugeMesh) {
    loanGaugeMesh.material.color.setHex(isDefault ? 0xf43f5e : 0x14b8a6);
    loanGaugeMesh.material.emissive.setHex(isDefault ? 0xf43f5e : 0x14b8a6);
    loanGaugeMesh.scale.setScalar(0.85 + prob * 0.5);
  }
}

// --- Scene 5: Interactive Big Data 5 V's Simulator ---
function renderScene5Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-2">
      <span class="text-[11px] font-mono uppercase tracking-wider text-amber-400">Big Data 5 V's Simulator</span>
      <button onclick="loadBankBigDataPreset()" class="px-2.5 py-1 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/40 text-[10px] font-mono text-teal-300">Bank Daily Case</button>
    </div>
    <div class="space-y-2 text-xs font-mono mb-3">
      <div><div class="flex justify-between"><span>1. Volume (Scale)</span><span id="v5-0-v" class="text-teal-300">85%</span></div><input id="v5-0" type="range" min="10" max="100" value="85" class="w-full" oninput="update5VSim()" /></div>
      <div><div class="flex justify-between"><span>2. Velocity (Speed)</span><span id="v5-1-v" class="text-cyan-300">90%</span></div><input id="v5-1" type="range" min="10" max="100" value="90" class="w-full" oninput="update5VSim()" /></div>
      <div><div class="flex justify-between"><span>3. Variety (Formats)</span><span id="v5-2-v" class="text-amber-300">80%</span></div><input id="v5-2" type="range" min="10" max="100" value="80" class="w-full" oninput="update5VSim()" /></div>
      <div><div class="flex justify-between"><span>4. Veracity (Quality)</span><span id="v5-3-v" class="text-emerald-300">70%</span></div><input id="v5-3" type="range" min="10" max="100" value="70" class="w-full" oninput="update5VSim()" /></div>
      <div><div class="flex justify-between"><span>5. Value (Insights)</span><span id="v5-4-v" class="text-sky-300">95%</span></div><input id="v5-4" type="range" min="10" max="100" value="95" class="w-full" oninput="update5VSim()" /></div>
    </div>
    <div id="v5-case-note" class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300 leading-relaxed">
      <strong>Bank Daily Case:</strong> 500,000 numerical transactions (Volume/Velocity), 50,000 text feedback forms &amp; ATM video (Variety), noisy logs (Veracity) → Fraud &amp; CX Insights (Value).
    </div>
  `;
  update5VSim();
}

function loadBankBigDataPreset() {
  [92, 95, 88, 74, 96].forEach((val, i) => {
    const el = document.getElementById('v5-' + i);
    if (el) el.value = val;
  });
  update5VSim();
  showToast('Loaded Bank Daily Big Data Case Study');
}

function update5VSim() {
  for (let i = 0; i < 5; i++) {
    const val = parseFloat(document.getElementById('v5-' + i)?.value || 50);
    const lbl = document.getElementById('v5-' + i + '-v');
    if (lbl) lbl.textContent = val + '%';
    if (bigDataTowers[i]) {
      const h = (val / 100) * 3.6;
      bigDataTowers[i].scale.y = h;
      bigDataTowers[i].position.y = -1.8 + h / 2;
    }
  }
}

// --- Scene 6: Module 4 Solved Case Studies & Reference Vault ---
const VAULT_M4 = [
  { cat: 'case', q: 'Case Study 1: Bank Loan Default (8-Step Classification Pipeline)', a: '1. Define target: Default (Yes/No) from Age, Income, Loan Amount, Previous Default. 2. Collect & inspect missing values/class balance. 3. EDA (outliers & correlations). 4. Feature engineering: Debt Ratio = Loan Amount / Income. 5. Baseline model: Logistic Regression (plus Decision Tree/Random Forest). 6. Stratified k-fold cross-validation. 7. Evaluate: Accuracy, Precision, Recall, F1. 8. Ethics & explainability: check age/income bias. Justification: Logistic Regression is ideal for binary targets, outputs calibrated probabilities, and is highly interpretable.' },
  { cat: 'case', q: 'Case Study 2: Bank Daily Big Data (500k Txns, 50k Text, ATM Video)', a: 'All 5 V\'s are present: Volume (hundreds of thousands of daily records + video), Velocity (continuous real-time banking & ATM streams), Variety (numerical records, text feedback, surveillance video), Veracity (incomplete feedback or unclear video noise), and Value (fraud detection & customer satisfaction insights).' },
  { cat: 'theory', q: 'Statistics vs. Machine Learning in Data Science', a: 'Statistics provides summarization (mean/variance), preprocessing, hypothesis testing, probability theory, and residual/cross-validation evaluation. Machine Learning provides automated pattern recognition, forecasting, NLP, image recognition, recommendation systems, and anomaly detection.' },
  { cat: 'theory', q: '10-Step Data Science Modelling Checklist', a: '1. Define Problem → 2. Collect Data → 3. Clean Data → 4. Explore Data (EDA) → 5. Split Data (80% Train / 20% Test) → 6. Choose Model → 7. Train Model → 8. Evaluate Model → 9. Improve / Tune Hyperparameters → 10. Deploy & Maintain.' },
  { cat: 'bigdata', q: 'Big Data 3-Layer Stack & Real-World Applications', a: 'Integration: Apache NiFi, Flume, Sqoop. Storage: Hadoop HDFS, Amazon S3, Google Cloud Storage, Hive, NoSQL. Analytics & Viz: Apache Spark, Python (Pandas/NumPy), Tableau, Power BI. Applications: Amazon/Flipkart retail, real-time banking fraud, hospital diagnostics, and Uber GPS route optimization.' }
];

function renderScene6Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-3">
      <span class="text-[11px] font-mono uppercase tracking-wider text-teal-400">Module 4 Solved Vault</span>
      <div class="flex gap-1 text-[10px] font-mono">
        <button onclick="filterVaultM4('all')" class="px-2 py-1 rounded bg-slate-800 text-white">All</button>
        <button onclick="filterVaultM4('case')" class="px-2 py-1 rounded bg-slate-800 text-amber-300">Cases</button>
        <button onclick="filterVaultM4('theory')" class="px-2 py-1 rounded bg-slate-800 text-teal-300">Process</button>
        <button onclick="filterVaultM4('bigdata')" class="px-2 py-1 rounded bg-slate-800 text-cyan-300">Big Data</button>
      </div>
    </div>
    <div id="vault-m4-list" class="space-y-2"></div>
  `;
  filterVaultM4('all');
}

function filterVaultM4(cat) {
  const items = cat === 'all' ? VAULT_M4 : VAULT_M4.filter(x => x.cat === cat);
  document.getElementById('vault-m4-list').innerHTML = items.map(item => `
    <details class="group rounded-xl bg-slate-900/80 border border-slate-800 open:border-teal-500/40 p-3">
      <summary class="cursor-pointer list-none flex items-center justify-between gap-2 text-xs font-semibold text-white">
        <span>${item.q}</span>
        <span class="text-teal-400 font-mono text-[10px] group-open:rotate-45 transition-transform">+</span>
      </summary>
      <p class="mt-2 pt-2 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">${item.a}</p>
    </details>
  `).join('');
}

/* =========================================================================
   6. NAVIGATION, SYNCHRONIZATION & PRESENTER POPUP
   ========================================================================= */
function goToSceneBeat(sIdx, bIdx, autoSpeak = true) {
  sIdx = Math.max(0, Math.min(SCENES.length - 1, sIdx));
  const sc = SCENES[sIdx];
  bIdx = Math.max(0, Math.min(sc.beats.length - 1, bIdx));

  const sceneChanged = state.sceneIdx !== sIdx;
  state.sceneIdx = sIdx;
  state.beatIdx = bIdx;
  state.beatElapsed = 0;

  history.replaceState(null, '', `#${sc.id}-${bIdx + 1}`);
  sceneGroups.forEach((g, idx) => { g.visible = idx === sIdx; });
  cameraTargetPos.set(...sc.camera.pos);
  cameraTargetLook.set(...sc.camera.lookAt);
  if (sceneChanged) orbitOffset = { theta: 0, phi: 0 };

  const bt = sc.beats[bIdx];
  document.getElementById('hud-scene-badge').textContent = `SCENE 0${sc.number} / 0${SCENES.length}`;
  document.getElementById('hud-scene-title').textContent = sc.title;
  document.getElementById('hud-beat-title').textContent = `Beat ${bIdx + 1} · ${bt.title}`;
  document.getElementById('card-kicker').textContent = `Scene 0${sc.number} · Beat ${bIdx + 1} of ${sc.beats.length}`;
  document.getElementById('card-heading').textContent = bt.heading;
  document.getElementById('card-summary').textContent = bt.summary;

  document.getElementById('beat-dots').innerHTML = sc.beats.map((_, i) => `
    <button onclick="goToSceneBeat(${sIdx}, ${i}, state.isPlaying)" class="w-2 h-2 rounded-full transition-all ${i === bIdx ? 'bg-teal-400 w-4' : 'bg-slate-600 hover:bg-slate-400'}"></button>
  `).join('');

  document.getElementById('card-highlights').innerHTML = bt.highlights.map(h => {
    const cMap = { teal: 'text-teal-300 border-teal-500/30', amber: 'text-amber-300 border-amber-500/30', cyan: 'text-cyan-300 border-cyan-500/30' };
    return `<div class="p-2.5 rounded-xl bg-slate-900/75 border ${cMap[h.color] || 'border-slate-800'}">
      <span class="font-mono text-[10px] uppercase tracking-wider font-semibold ${cMap[h.color]?.split(' ')[0]}">${h.label}:</span>
      <span class="text-slate-200 ml-1">${h.text}</span>
    </div>`;
  }).join('');

  const fEl = document.getElementById('card-formula');
  if (bt.formula) { fEl.textContent = bt.formula; fEl.classList.remove('hidden'); } else { fEl.classList.add('hidden'); }

  document.getElementById('subtitle-box').textContent = bt.narration;
  document.getElementById('notes-content').innerHTML = `<p class="font-semibold text-white">${sc.title} — ${bt.title}</p><p>${bt.notes}</p>`;
  const nextFlat = FLAT_BEATS.findIndex(f => f.sIdx === sIdx && f.bIdx === bIdx) + 1;
  const nextText = nextFlat < FLAT_BEATS.length ? `${FLAT_BEATS[nextFlat].scene.title} · ${FLAT_BEATS[nextFlat].beat.title}` : 'End of Presentation';
  document.getElementById('notes-next-preview').textContent = nextText;

  if (state.presenterWin && !state.presenterWin.closed) {
    state.presenterWin.document.getElementById('pw-title').textContent = `Scene 0${sc.number}: ${sc.title} (${bt.title})`;
    state.presenterWin.document.getElementById('pw-notes').textContent = bt.notes;
    state.presenterWin.document.getElementById('pw-next').textContent = nextText;
  }

  const simPanel = document.getElementById('sim-panel');
  if (sIdx === 3) renderScene4Sim();
  else if (sIdx === 4) renderScene5Sim();
  else if (sIdx === 5) renderScene6Sim();
  else simPanel.classList.add('hidden');

  updateTimelineUI();
  narrator.stop();
  if (autoSpeak && state.isPlaying) {
    narrator.speak(bt.narration, () => {
      if (state.isPlaying && state.autoPlay && state.mode === 'documentary') nextBeat();
    });
  }
}

function openPresenterPopup() {
  const w = window.open('', 'GNEST305_MOD4_Presenter', 'width=520,height=420');
  if (!w) { showToast('Popup blocked by browser'); return; }
  state.presenterWin = w;
  const sc = SCENES[state.sceneIdx], bt = sc.beats[state.beatIdx];
  w.document.write(`<!DOCTYPE html><html><head><title>Presenter View — MOD4</title><style>body{background:#05080f;color:#e2e8f0;font-family:sans-serif;padding:24px;}h2{color:#14b8a6;}p{line-height:1.6;}.next{margin-top:20px;padding-top:12px;border-top:1px solid #1e293b;color:#f59e0b;font-size:13px;}.foot{position:fixed;bottom:12px;right:16px;font-family:monospace;font-size:11px;color:#94a3b8;}</style></head><body><h2 id="pw-title">Scene 0${sc.number}: ${sc.title} (${bt.title})</h2><p id="pw-notes">${bt.notes}</p><div class="next">NEXT: <span id="pw-next">—</span></div><div class="foot">Jane rose,asst prof cse</div></body></html>`);
  w.document.close();
}

function nextBeat() {
  const sc = SCENES[state.sceneIdx];
  if (state.beatIdx < sc.beats.length - 1) goToSceneBeat(state.sceneIdx, state.beatIdx + 1, true);
  else if (state.sceneIdx < SCENES.length - 1) goToSceneBeat(state.sceneIdx + 1, 0, true);
  else { setPlaying(false); showToast('Module 4 Complete'); }
}

function prevBeat() {
  if (state.beatIdx > 0) goToSceneBeat(state.sceneIdx, state.beatIdx - 1, state.isPlaying);
  else if (state.sceneIdx > 0) {
    const prevSc = SCENES[state.sceneIdx - 1];
    goToSceneBeat(state.sceneIdx - 1, prevSc.beats.length - 1, state.isPlaying);
  }
}

function setPlaying(play) {
  state.isPlaying = play;
  document.getElementById('icon-play').classList.toggle('hidden', play);
  document.getElementById('icon-pause').classList.toggle('hidden', !play);
  document.getElementById('label-play').textContent = play ? 'Pause' : 'Play';
  if (play) {
    const bt = SCENES[state.sceneIdx].beats[state.beatIdx];
    narrator.speak(bt.narration, () => {
      if (state.isPlaying && state.autoPlay && state.mode === 'documentary') nextBeat();
    });
  } else {
    narrator.stop();
  }
}

function setMode(mode) {
  state.mode = mode;
  state.autoPlay = mode === 'documentary';
  document.querySelectorAll('.mode-btn').forEach(btn => {
    const active = btn.dataset.mode === mode;
    btn.className = active
      ? 'mode-btn px-2.5 py-1 rounded-lg transition-colors bg-teal-500/20 text-teal-300'
      : 'mode-btn px-2.5 py-1 rounded-lg transition-colors text-slate-400 hover:text-white';
  });
  if (mode === 'presenter') togglePanel('notes-drawer', true);
  showToast(`Mode: ${mode.charAt(0).toUpperCase() + mode.slice(1)}`);
}

function formatTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
}

function updateTimelineUI() {
  const bt = SCENES[state.sceneIdx].beats[state.beatIdx];
  const globalTime = bt.startTime + Math.min(state.beatElapsed, bt.duration);
  document.getElementById('timeline-scrubber').value = (globalTime / state.totalPresentationSeconds) * 100;
  document.getElementById('time-current').textContent = formatTime(globalTime);
  document.getElementById('time-total').textContent = formatTime(state.totalPresentationSeconds);
}

function togglePanel(id, force) {
  const el = document.getElementById(id);
  const show = force !== undefined ? force : el.classList.contains('hidden');
  el.classList.toggle('hidden', !show);
  if (id.includes('modal')) el.classList.toggle('flex', show);
}

function buildOverviewAndTranscript() {
  document.getElementById('overview-grid').innerHTML = SCENES.map((sc, idx) => `
    <button onclick="goToSceneBeat(${idx}, 0, state.isPlaying); togglePanel('overview-modal', false);" class="text-left p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-teal-500/50 transition-all">
      <div class="text-[10px] font-mono text-amber-400 mb-1">SCENE 0${sc.number} · ${sc.beats.length} BEATS</div>
      <div class="font-semibold text-white text-sm mb-1">${sc.title}</div>
      <div class="text-xs text-slate-400">${sc.shortDesc}</div>
    </button>
  `).join('');

  document.getElementById('chapter-markers').innerHTML = SCENES.map(sc => `
    <div class="absolute w-1 h-2.5 bg-amber-400/70 rounded-full" style="left:${(sc.startTime / state.totalPresentationSeconds) * 100}%"></div>
  `).join('');

  renderTranscriptList('');
}

function renderTranscriptList(query) {
  const q = query.trim().toLowerCase();
  const filtered = FLAT_BEATS.filter(item =>
    !q || item.beat.narration.toLowerCase().includes(q) || item.scene.title.toLowerCase().includes(q) || item.beat.title.toLowerCase().includes(q)
  );
  document.getElementById('transcript-list').innerHTML = filtered.map(item => `
    <button onclick="goToSceneBeat(${item.sIdx}, ${item.bIdx}, state.isPlaying); togglePanel('transcript-modal', false);" class="w-full text-left p-3 rounded-xl bg-slate-900/75 hover:bg-slate-800 border border-slate-800 hover:border-teal-500/40 transition-colors">
      <div class="flex items-center justify-between text-[10px] font-mono text-teal-400 mb-1">
        <span>SCENE 0${item.scene.number} · ${item.beat.title}</span>
        <span>${formatTime(item.beat.startTime)}</span>
      </div>
      <p class="text-xs text-slate-300 leading-relaxed">${item.beat.narration}</p>
    </button>
  `).join('');
}

function exportTranscript(format) {
  const fmtSrt = (sec, sep = ',') => {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(Math.floor(sec % 60)).padStart(2, '0');
    return `${h}:${m}:${s}${sep}000`;
  };
  let content = '';
  if (format === 'txt') {
    content = 'GNEST305 AI & DS MOD4 — Narration Transcript\nJane rose,asst prof cse\n\n' +
      FLAT_BEATS.map(f => `[${formatTime(f.beat.startTime)}] Scene ${f.scene.number}: ${f.beat.title}\n${f.beat.narration}\n`).join('\n');
  } else if (format === 'srt') {
    content = FLAT_BEATS.map((f, i) => `${i + 1}\n${fmtSrt(f.beat.startTime, ',')} --> ${fmtSrt(f.beat.endTime, ',')}\n${f.beat.narration}\n`).join('\n');
  } else {
    content = 'WEBVTT\n\n' + FLAT_BEATS.map(f => `${fmtSrt(f.beat.startTime, '.')} --> ${fmtSrt(f.beat.endTime, '.')}\n${f.beat.narration}\n`).join('\n');
  }
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `GNEST305_AI_DS_MOD4.${format}`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${format.toUpperCase()} transcript`);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.opacity = '1';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.opacity = '0'; }, 2000);
}

function resetHudAutoHide() {
  document.getElementById('hud-top').classList.remove('hud-hidden');
  document.getElementById('hud-bottom').classList.remove('hud-hidden');
  clearTimeout(state.hudTimeout);
  if (state.isPlaying && state.mode === 'documentary') {
    state.hudTimeout = setTimeout(() => {
      document.getElementById('hud-top').classList.add('hud-hidden');
      document.getElementById('hud-bottom').classList.add('hud-hidden');
    }, 4200);
  }
}

function parseHashAndJump() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) return;
  const parts = hash.split('-');
  const beatNum = parseInt(parts[parts.length - 1], 10) || 1;
  const id = parts.slice(0, -1).join('-');
  const sIdx = SCENES.findIndex(s => s.id === id);
  if (sIdx !== -1) goToSceneBeat(sIdx, Math.max(0, beatNum - 1), false);
}

/* =========================================================================
   7. ANIMATION LOOP & EVENT BINDING
   ========================================================================= */
let lastFrameTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  const t = now * 0.001;

  if (renderer && threeScene && camera) {
    if (bgUniforms) {
      bgUniforms.uTime.value = t;
      bgUniforms.uMouse.value.lerp(new THREE.Vector2(mouseNorm.x, mouseNorm.y), 0.05);
    }

    const desiredPos = cameraTargetPos.clone();
    const radius = desiredPos.length();
    const baseTheta = Math.atan2(desiredPos.x, desiredPos.z) + orbitOffset.theta + mouseNorm.x * 0.06;
    const basePhi = Math.asin(Math.max(-0.9, Math.min(0.9, desiredPos.y / radius))) + orbitOffset.phi + mouseNorm.y * 0.04;
    desiredPos.x = radius * Math.sin(baseTheta) * Math.cos(basePhi);
    desiredPos.y = radius * Math.sin(basePhi);
    desiredPos.z = radius * Math.cos(baseTheta) * Math.cos(basePhi);

    camera.position.lerp(desiredPos, 0.045);
    currentLook.lerp(cameraTargetLook, 0.05);
    camera.lookAt(currentLook);

    const activeGroup = sceneGroups[state.sceneIdx];
    if (activeGroup) {
      if (state.sceneIdx === 0) {
        if (prismGroup) prismGroup.rotation.y = t * 0.35;
        const orb = activeGroup.getObjectByName('industryOrbit');
        if (orb) orb.rotation.y = -t * 0.3;
      } else if (state.sceneIdx === 1 && dualEnginesGroup) {
        const s = dualEnginesGroup.getObjectByName('statEngine');
        const m = dualEnginesGroup.getObjectByName('mlEngine');
        if (s) s.rotation.y = t * 0.45;
        if (m) m.rotation.y = -t * 0.45;
      } else if (state.sceneIdx === 2) {
        lifecyclePackets.forEach(p => {
          p.angle += dt * 0.6 * state.speed;
          p.mesh.position.set(Math.cos(p.angle) * 3.2, Math.sin(p.angle) * 1.1, Math.sin(p.angle) * 3.0);
        });
      } else if (state.sceneIdx === 3 && loanGaugeMesh) {
        loanGaugeMesh.rotation.y = t * 0.35;
      } else if (state.sceneIdx === 5 && vaultLattice) {
        vaultLattice.rotation.y = t * 0.25;
        vaultLattice.rotation.x = Math.sin(t * 0.3) * 0.12;
      }
    }
    renderer.render(threeScene, camera);
  }

  if (state.isPlaying) {
    state.beatElapsed += dt * state.speed;
    state.presenterElapsed += dt;
    document.getElementById('presenter-timer').textContent = formatTime(state.presenterElapsed);
    updateTimelineUI();
    const curBeat = SCENES[state.sceneIdx].beats[state.beatIdx];
    if (!state.isSpeaking && state.beatElapsed >= curBeat.duration && state.autoPlay && state.mode === 'documentary') {
      nextBeat();
    }
  }
}

function bindEvents() {
  const startExperience = (mode) => {
    const overlay = document.getElementById('start-overlay');
    overlay.style.opacity = '0';
    setTimeout(() => overlay.classList.add('hidden'), 650);
    setMode(mode);
    goToSceneBeat(state.sceneIdx, state.beatIdx, mode === 'documentary');
    if (mode === 'documentary') setPlaying(true);
  };

  document.getElementById('btn-begin').addEventListener('click', () => startExperience('documentary'));
  document.getElementById('btn-begin-explore').addEventListener('click', () => startExperience('exploration'));
  document.getElementById('btn-play-pause').addEventListener('click', () => setPlaying(!state.isPlaying));
  document.getElementById('btn-next-beat').addEventListener('click', nextBeat);
  document.getElementById('btn-prev-beat').addEventListener('click', prevBeat);
  document.getElementById('btn-next-scene').addEventListener('click', () => goToSceneBeat(state.sceneIdx + 1, 0, state.isPlaying));
  document.getElementById('btn-prev-scene').addEventListener('click', () => goToSceneBeat(state.sceneIdx - 1, 0, state.isPlaying));
  document.getElementById('btn-restart-scene').addEventListener('click', () => goToSceneBeat(state.sceneIdx, 0, state.isPlaying));

  document.querySelectorAll('.mode-btn').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
  document.getElementById('btn-overview-top').addEventListener('click', () => togglePanel('overview-modal'));
  document.getElementById('btn-notes-toggle').addEventListener('click', () => togglePanel('notes-drawer'));
  document.getElementById('btn-transcript-toggle').addEventListener('click', () => togglePanel('transcript-modal'));
  document.getElementById('btn-help-toggle').addEventListener('click', () => togglePanel('help-modal'));
  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  document.getElementById('speed-select').addEventListener('change', (e) => {
    state.speed = parseFloat(e.target.value);
    showToast(`Speed: ${state.speed}×`);
    if (state.isPlaying) setPlaying(true);
  });

  document.getElementById('btn-voice-toggle').addEventListener('click', (e) => {
    state.voiceEnabled = !state.voiceEnabled;
    e.target.classList.toggle('opacity-40', !state.voiceEnabled);
    if (!state.voiceEnabled) narrator.stop();
    showToast(state.voiceEnabled ? 'Voice Narration On' : 'Voice Narration Off');
  });

  document.getElementById('btn-sub-toggle').addEventListener('click', (e) => {
    state.subtitlesEnabled = !state.subtitlesEnabled;
    document.getElementById('subtitle-container').classList.toggle('opacity-0', !state.subtitlesEnabled);
    e.target.classList.toggle('opacity-40', !state.subtitlesEnabled);
  });

  document.getElementById('timeline-scrubber').addEventListener('input', (e) => {
    const targetSec = (parseFloat(e.target.value) / 100) * state.totalPresentationSeconds;
    const found = FLAT_BEATS.find(f => targetSec >= f.beat.startTime && targetSec <= f.beat.endTime) || FLAT_BEATS[FLAT_BEATS.length - 1];
    goToSceneBeat(found.sIdx, found.bIdx, state.isPlaying);
  });

  document.getElementById('transcript-search').addEventListener('input', (e) => renderTranscriptList(e.target.value));
  document.getElementById('black-screen').addEventListener('click', () => togglePanel('black-screen', false));
  window.addEventListener('mousemove', resetHudAutoHide);
  window.addEventListener('touchstart', resetHudAutoHide);

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    resetHudAutoHide();
    const k = e.key.toLowerCase();
    if (e.code === 'Space') { e.preventDefault(); setPlaying(!state.isPlaying); }
    else if (e.key === 'ArrowRight') nextBeat();
    else if (e.key === 'ArrowLeft') prevBeat();
    else if (e.key === 'ArrowDown') goToSceneBeat(state.sceneIdx + 1, 0, state.isPlaying);
    else if (e.key === 'ArrowUp') goToSceneBeat(state.sceneIdx - 1, 0, state.isPlaying);
    else if (e.key === 'Home') goToSceneBeat(0, 0, state.isPlaying);
    else if (e.key === 'End') goToSceneBeat(SCENES.length - 1, 0, state.isPlaying);
    else if (k === 'f') document.getElementById('btn-fullscreen').click();
    else if (k === 'a') { state.autoPlay = !state.autoPlay; showToast(state.autoPlay ? 'Auto-Play On' : 'Auto-Play Off'); }
    else if (k === 'v') document.getElementById('btn-voice-toggle').click();
    else if (k === 'c') document.getElementById('btn-sub-toggle').click();
    else if (k === 'n') togglePanel('notes-drawer');
    else if (k === 'p') openPresenterPopup();
    else if (k === 'o') togglePanel('overview-modal');
    else if (k === 't') togglePanel('transcript-modal');
    else if (k === 'r') goToSceneBeat(state.sceneIdx, 0, state.isPlaying);
    else if (k === 'b') { const bs = document.getElementById('black-screen'); bs.classList.toggle('hidden'); bs.classList.toggle('flex'); }
    else if (k === 'h' || e.key === '?') togglePanel('help-modal');
    else if (e.key === 'Escape') ['overview-modal', 'transcript-modal', 'help-modal', 'notes-drawer', 'black-screen'].forEach(id => togglePanel(id, false));
  });
}

window.onload = function () {
  initThree();
  buildOverviewAndTranscript();
  bindEvents();
  parseHashAndJump();
  goToSceneBeat(state.sceneIdx, state.beatIdx, false);
  animate(performance.now());
};
