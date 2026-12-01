/* =========================================================================
   1. PRESENTATION CONTENT & NARRATIVE ARCHITECTURE (KTU GNEST305 MODULE 3)
   ========================================================================= */
const SCENES = [
  {
    id: 'scene-1',
    number: 1,
    title: 'The Architecture of Uncertainty',
    shortDesc: 'Probability foundations, sample spaces, random variables, and ensemble weather forecasting.',
    camera: { pos: [0, 2.2, 11.8], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'Foundations of Probability',
        duration: 15,
        heading: 'Measuring Uncertainty in AI',
        summary: 'Probability quantifies uncertainty on a scale from 0 to 1—powering Naive Bayes, Bayesian Networks, autonomous risk estimation, and classifier confidence.',
        highlights: [
          { label: 'Core Terms', text: 'Experiment, Sample Space (Ω), Outcome, Event (E ⊆ Ω), and Trial.', color: 'cyan' },
          { label: '3 Approaches', text: 'Classical (favorable/total), Empirical (f/n from trials), and Axiomatic (P(A)≥0, P(S)=1).', color: 'amber' },
          { label: 'Random Variables', text: 'Discrete (coin toss, die) vs. Continuous (height, temperature).', color: 'emerald' }
        ],
        formula: '0 ≤ P(E) ≤ 1   |   P̂(error) = 20 / 200 = 0.10 (10%)',
        narration: 'Welcome to G N E S T 305, Module Three: Applied Probability and Statistics for Artificial Intelligence and Data Science. Probability measures uncertainty between zero and one. From classical and empirical ratios to Kolmogorov’s axiomatic rules, it provides the mathematical foundation for Naive Bayes, risk quantification, and measuring model error rates.',
        notes: 'Point to the crystalline probability polyhedron in the center of the 3D scene.'
      },
      {
        title: 'Ensemble Models & Weather Forecasting',
        duration: 15,
        heading: 'Many Weak Learners Form a Strong Learner',
        summary: 'Just as meteorologists run 10 simulations and predict an 80% chance of rain when 8 agree, ML ensembles combine multiple models to reduce error and boost stability.',
        highlights: [
          { label: 'Weather Ensemble', text: '8 out of 10 simulation models predict rain ⇒ P(Rain) = 8/10 = 80%.', color: 'cyan' },
          { label: 'Bagging & Boosting', text: 'Bagging (Random Forest) averages parallel models; Boosting (XGBoost) corrects errors sequentially.', color: 'amber' },
          { label: 'Stacking', text: 'Combines diverse model outputs into a meta-model for final prediction.', color: 'emerald' }
        ],
        formula: 'P(Rain) = 8 / 10 = 0.80 (80%)   |   Bagging · Boosting · Stacking',
        narration: 'Notice the ten orbiting nodes around the core: eight glow cyan for rain and two glow amber for clear skies, representing an eighty percent forecast. Machine learning uses the exact same ensemble principle—combining weak learners via Bagging like Random Forests, sequential Boosting like X G Boost, and Stacking to dramatically reduce prediction error.',
        notes: 'Highlight the 8 cyan vs. 2 amber orbiting ensemble nodes.'
      }
    ]
  },
  {
    id: 'scene-2',
    number: 2,
    title: 'Rules of Probability & Conditional Geometry',
    shortDesc: 'Addition, Multiplication, Independence, Joint Tables, and interactive Conditional Venn Lab.',
    camera: { pos: [2.2, 2.2, 11.0], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Addition, Independence & Inclusion-Exclusion',
        duration: 15,
        heading: 'Combining Events Without Double Counting',
        summary: 'Mutually exclusive events cannot happen together (P(A∩B)=0). Independent events do not affect each other (P(A∩B)=P(A)·P(B)). General unions subtract overlap.',
        highlights: [
          { label: 'Inclusion-Exclusion', text: 'P(A∪B) = P(A) + P(B) − P(A∩B). Sensors: 0.10 + 0.08 − 0.02 = 16%.', color: 'cyan' },
          { label: '3-Set College Sports', text: 'P(A∪B∪C) = 0.5+0.4+0.3−0.2−0.15−0.1+0.05 = 0.80.', color: 'amber' },
          { label: 'Joint Table', text: 'Machine A/B defects (10, 20, 30, 40 / 100) → [0.1, 0.2, 0.3, 0.4].', color: 'emerald' }
        ],
        formula: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        narration: 'When combining events, we distinguish mutually exclusive events—which cannot occur together—from independent events, whose probabilities multiply. For overlapping events, the Inclusion-Exclusion Principle subtracts the intersection once to prevent double counting, as seen in our sensor alarm and three-sport college examples.',
        notes: 'Switch presets in the Conditional Probability & Venn Lab on the right.'
      },
      {
        title: 'Conditional Probability & Multiplication Rule',
        duration: 15,
        heading: 'Restricting the Sample Space',
        summary: 'Conditional probability P(A|B) narrows our universe to cases where B is already true. Multiplying P(B)·P(A|B) recovers the joint probability P(A∩B).',
        highlights: [
          { label: 'Rain | Umbrella', text: 'P(Rain∩Umb)=0.2, P(Umb)=0.3 ⇒ P(Rain|Umbrella) = 2/3 ≈ 66.7%.', color: 'cyan' },
          { label: 'Java | Python', text: 'P(P∩J)=0.3, P(P)=0.4 ⇒ P(Java|Python) = 0.3/0.4 = 75%.', color: 'emerald' },
          { label: 'Multiplication', text: 'P(Rain)=0.3, P(Umb|Rain)=0.9 ⇒ P(Rain∩Umb) = 0.27 (27%).', color: 'amber' }
        ],
        formula: 'P(A | B) = P(A ∩ B) / P(B)   |   P(A ∩ B) = P(A) · P(B | A)',
        narration: 'Conditional probability updates our belief once new evidence B is observed, restricting the sample space solely to B. If you see someone carrying an umbrella, the probability of rain jumps from forty percent to sixty-six point seven percent. Explore all six presets and drag the sliders in the Venn lab.',
        notes: 'Drag the P(A∩B) slider to watch the two 3D Venn spheres physically merge and separate.'
      }
    ]
  },
  {
    id: 'scene-3',
    number: 3,
    title: 'Total Probability & Bayes\' Theorem',
    shortDesc: 'Reversing conditional probabilities with an interactive 8-preset Bayesian Inference Engine.',
    camera: { pos: [1.8, 2.0, 11.4], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Law of Total Probability & Bayes\' Theorem',
        duration: 16,
        heading: 'Inverting Cause and Effect',
        summary: 'The Law of Total Probability aggregates an event across mutually exclusive causes. Bayes\' Theorem reverses conditional direction to find the posterior probability of a cause.',
        highlights: [
          { label: 'Spam "lottery"', text: 'P(Spam)=0.4, P(lot|Spam)=0.75, P(lot|Ham)=0.05 ⇒ P(Spam|lottery) = 90.91%.', color: 'cyan' },
          { label: 'Rare Disease Paradox', text: '1% prevalence, 99% accurate test ⇒ P(Disease|Positive) = 50.0%!', color: 'amber' },
          { label: 'College Pass Rate', text: 'Civil(0.5×0.9) + ECE(0.3×0.8) + ME(0.2×0.7) = 83% overall pass.', color: 'emerald' }
        ],
        formula: 'P(Aₖ | B) = [ P(B | Aₖ) · P(Aₖ) ] / Σᵢ P(B | Aᵢ) · P(Aᵢ)',
        narration: 'Bayes’ Theorem is the engine of probabilistic AI—allowing us to reverse conditional probabilities and infer hidden causes from observed evidence. In spam filtering, seeing the word lottery boosts spam likelihood to ninety-one percent. Yet in rare disease screening at one percent prevalence, even a ninety-nine percent accurate positive test leaves the true disease probability at just fifty percent.',
        notes: 'Click through the 8 presets in the Bayesian Inference Engine on the right.'
      },
      {
        title: 'Factory Machines, Suppliers & Quality Control',
        duration: 15,
        heading: 'Bayesian Diagnostics in Manufacturing',
        summary: 'Inspect every KTU Module 3 manufacturing numerical in the interactive engine: Factory M1/M2/M3, Machines A/B/C, Suppliers S1/S2/S3, and Defective Red/Blue Balls.',
        highlights: [
          { label: 'Factory M2 & B', text: 'P(M2|Defect) = 36.84%  |  P(Machine B|Defect) = 45.76%', color: 'cyan' },
          { label: 'Factory A & S3', text: 'P(Machine A|Defect) = 30.30%  |  P(Supplier S3|Defect) = 37.50%', color: 'amber' },
          { label: 'Red/Blue Balls', text: '60% Red (10% def), 40% Blue (5% def) ⇒ P(Red|Defective) = 75%.', color: 'emerald' }
        ],
        formula: 'Posterior ∝ Likelihood × Prior',
        narration: 'In manufacturing quality control, Bayes’ Theorem pinpoints which machine or supplier most likely produced a defective component. Watch the particles flow through the three-branch Bayesian tree, and select any of the eight worked PDF presets—including Factory M2, Machine B, Supplier S3, and Red versus Blue balls—to inspect exact posteriors.',
        notes: 'Remind students that the denominator of Bayes’ Theorem is always the Law of Total Probability.'
      }
    ]
  },
  {
    id: 'scene-4',
    number: 4,
    title: 'Statistical Estimation & MLE',
    shortDesc: 'Point vs. Interval estimation and interactive Maximum Likelihood Estimation (MLE) Summit Lab.',
    camera: { pos: [2.0, 2.2, 11.0], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Maximum Likelihood Estimation (MLE)',
        duration: 16,
        heading: 'Climbing the Log-Likelihood Summit',
        summary: 'Statistical estimation infers unknown population parameters from sample data. MLE selects the parameter θ that maximizes the likelihood (or log-likelihood) of observing our data.',
        highlights: [
          { label: 'MLE Derivation', text: 'L(θ) = Π f(xᵢ; θ)  ⇒  ln L(θ) = Σ ln f(xᵢ; θ)  ⇒  d/dθ ln L(θ) = 0.', color: 'cyan' },
          { label: 'Biased Coin Trials', text: '7 Heads in 10 flips ⇒ p̂ = 0.70  |  (H,H,H,T) ⇒ p̂ = 0.75  |  General: p̂ = x/n.', color: 'amber' },
          { label: 'Geometric [3,1,2,2,4]', text: 'n=5 successes, Σk=12 failures ⇒ p̂ = 5 / (5 + 12) = 0.2941.', color: 'emerald' }
        ],
        formula: 'd/dθ [ ln L(θ) ] = 0   ⇒   p̂_Bernoulli = x / n',
        narration: 'How do machine learning models learn parameters directly from data? Maximum Likelihood Estimation finds the parameter value that makes the observed sample most probable. By taking the natural logarithm and setting the derivative to zero, we climb straight to the summit: seven heads in ten flips yields zero point seven zero, and our geometric failure sample yields zero point two-nine-four-one. Drag the p slider in the lab to find where the slope hits zero.',
        notes: 'Slide parameter p in the MLE Summit Explorer to watch the 3D golden beacon climb to the peak where Slope = 0.'
      }
    ]
  },
  {
    id: 'scene-5',
    number: 5,
    title: 'Correlation & Least-Squares Regression',
    shortDesc: 'Karl Pearson’s r, Least-Squares Regression Y = a + bX, and interactive 5-dataset Lab.',
    camera: { pos: [2.2, 2.2, 10.8], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Karl Pearson’s Correlation Coefficient (r)',
        duration: 15,
        heading: 'Strength & Direction of Linear Relationships',
        summary: 'Correlation measures the mutual strength and direction of a linear relationship between two variables from −1 (perfect negative) to +1 (perfect positive).',
        highlights: [
          { label: 'Q1 (1,2),(2,3),(3,6)', text: 'n=3, Σx=6, Σy=11, Σxy=26 ⇒ r = +0.96 (Strong Positive).', color: 'cyan' },
          { label: 'Q2 (Hours vs Marks)', text: '5 students (2..10 hrs, 50..95 marks) ⇒ r = +0.997.', color: 'emerald' },
          { label: 'Q3 (Phone vs Battery)', text: '1..5 hrs vs 90..50% battery ⇒ r = −1.00 (Perfect Negative).', color: 'amber' }
        ],
        formula: 'r = [ nΣxy − ΣxΣy ] / √[ (nΣx² − (Σx)²)(nΣy² − (Σy)²) ]',
        narration: 'Karl Pearson’s correlation coefficient r quantifies how tightly two variables move together along a straight line. In our student study-hours dataset, r reaches positive zero point nine-nine-seven—nearly perfect positive correlation. Meanwhile, phone usage hours versus remaining battery yields minus one point zero, a perfect negative linear relationship.',
        notes: 'Switch between Pearson Q1, Q2, and Phone/Battery in the right-hand lab.'
      },
      {
        title: 'Least-Squares Linear Regression',
        duration: 16,
        heading: 'Minimizing Squared Residuals to Predict',
        summary: 'Unlike symmetric correlation, regression models a directional equation Y = a + bX that minimizes the sum of squared vertical errors to forecast new values.',
        highlights: [
          { label: 'Q1: Study Hours → Marks', text: 'b = 4, a = 42 ⇒ Y = 42 + 4X. For X = 7 hrs → Predicted = 70 marks.', color: 'cyan' },
          { label: 'Q2: Ad Spend → Sales', text: 'b = 6.25, a = 27 ⇒ Y = 27 + 6.25X. For X = 9 (₹900) → ₹83,250.', color: 'amber' }
        ],
        formula: 'b = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)   |   a = (Σy − bΣx) / n',
        narration: 'While correlation measures mutual association, Least-Squares Regression fits a predictive line Y equals a plus b X by minimizing the translucent squared-error residual plates shown in 3D. For student marks, Y equals forty-two plus four X predicts seventy marks at seven hours. For advertising spend, Y equals twenty-seven plus six point two-five X predicts eighty-three thousand two hundred fifty rupees in sales.',
        notes: 'Drag the prediction slider X in the lab to verify X=7 (70 marks) and X=9 (83.25 = ₹83,250).'
      }
    ]
  },
  {
    id: 'scene-6',
    number: 6,
    title: 'Module 3 Formula & Solved Vault',
    shortDesc: 'Filterable quick-reference vault containing every Module 3 theorem and worked numerical.',
    camera: { pos: [0, 2.0, 12.2], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Complete Module 3 Revision Vault',
        duration: 14,
        heading: 'Mastering Applied Probability & Statistics',
        summary: 'Filter and review every Module 3 formula and exam numerical—from Conditional Probability and Bayes\' Theorem to MLE, Pearson’s r, and Least-Squares Regression.',
        highlights: [
          { label: 'Probability & Bayes', text: 'Addition, Conditional, Total Probability & all 8 Bayes numericals.', color: 'cyan' },
          { label: 'MLE & Regression', text: 'Bernoulli/Geometric MLE, Pearson r, and Least-Squares Y = a + bX.', color: 'emerald' }
        ],
        formula: 'KTU GNEST305 · Module 3 Complete · Applied Probability & Statistics',
        narration: 'We conclude Module Three with the interactive Formula and Solved Numericals Vault. Filter by Bayes, M L E, or Regression on the right panel to verify every exam solution, or export the complete transcript in T X T, S R T, or WebVTT format. Thank you for exploring Module Three.',
        notes: 'Invite students to browse the Vault or press T to open the searchable transcript.'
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
   3. CLEAN VOICE-ONLY NARRATOR (WEB SPEECH API — ZERO BACKGROUND NOISE)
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
      u.onend = () => { state.isSpeaking = false; if (onEnd) onEnd(); };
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
let cameraTargetPos = null;
let cameraTargetLook = null;
let currentLook = null;
let mouseNorm = { x: 0, y: 0 };
let isDragging = false, prevPointer = { x: 0, y: 0 };
let orbitOffset = { theta: 0, phi: 0 };

// Dynamic 3D references
let vennSphereA, vennSphereB;
let bayesParticles = [];
let mleBeacon, mleCurveLine;
let reg3DGroup;
let vaultLattice;

function initThree() {
  const canvas = document.getElementById('webgl-canvas');
  if (typeof THREE === 'undefined') return;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    return;
  }
  cameraTargetPos = new THREE.Vector3(0, 2.2, 11.8);
  cameraTargetLook = new THREE.Vector3(0, 0, 0);
  currentLook = new THREE.Vector3(0, 0, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  threeScene = new THREE.Scene();
  threeScene.fog = new THREE.FogExp2(0x050811, 0.026);

  camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 2.2, 11.8);

  threeScene.add(new THREE.AmbientLight(0x94a3b8, 0.58));
  const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
  keyLight.position.set(8, 12, 10);
  threeScene.add(keyLight);
  const rimLight = new THREE.PointLight(0xf59e0b, 1.8, 32);
  rimLight.position.set(-8, 5, -6);
  threeScene.add(rimLight);
  const fillLight = new THREE.PointLight(0x10b981, 1.2, 26);
  fillLight.position.set(6, -4, 6);
  threeScene.add(fillLight);

  // Custom GLSL Atmospheric Probability Field Backdrop Shader
  bgUniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uAccent: { value: new THREE.Color(0x06b6d4) }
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
          float bell = exp(-0.004 * (pos.x * pos.x + pos.y * pos.y)) * 3.5;
          float wave = sin(pos.x * 0.14 + uTime * 0.45) * cos(pos.y * 0.14 + uTime * 0.35) * 1.1;
          pos.z += bell + wave + uMouse.x * 0.5;
          vElev = wave + bell * 0.2;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uAccent;
        varying vec2 vUv;
        varying float vElev;
        void main() {
          vec2 g = abs(fract(vUv * 28.0 - 0.5) - 0.5);
          float line = 1.0 - smoothstep(0.02, 0.06, min(g.x, g.y));
          float radial = smoothstep(0.85, 0.12, length(vUv - 0.5));
          vec3 col = mix(vec3(0.02, 0.04, 0.09), uAccent, line * 0.22 * radial + max(0.0, vElev) * 0.04);
          gl_FragColor = vec4(col, 0.55 * radial);
        }
      `
    })
  );
  bgMesh.position.set(0, -4, -22);
  bgMesh.rotation.x = -0.35;
  threeScene.add(bgMesh);

  // Starfield
  const pCount = 420;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 45;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 35 - 5;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  threeScene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.08, transparent: true, opacity: 0.5 })));

  sceneGroups = [
    buildScene1Uncertainty(),
    buildScene2VennConditional(),
    buildScene3BayesTree(),
    buildScene4MLESummit(),
    buildScene5CorrReg(),
    buildScene6VaultLattice()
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

// Scene 1: Crystalline Polyhedron + 10-Node Ensemble Weather Constellation (8 Cyan, 2 Amber)
function buildScene1Uncertainty() {
  const g = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 0),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true, roughness: 0.2, metalness: 0.7 })
  );
  core.name = 'probCore';
  core.position.set(1.0, 0, 0);
  g.add(core);

  const ensemble = new THREE.Group();
  ensemble.name = 'ensembleRing';
  ensemble.position.set(1.0, 0, 0);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const isRain = i < 8;
    const color = isRain ? 0x06b6d4 : 0xf59e0b;
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 16, 16),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.55, roughness: 0.2 })
    );
    node.position.set(Math.cos(a) * 3.0, Math.sin(a * 2) * 0.45, Math.sin(a) * 3.0);
    ensemble.add(node);
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.02, 12, 64), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3 }));
  ring.rotation.x = Math.PI / 2;
  ensemble.add(ring);
  g.add(ensemble);
  return g;
}

// Scene 2: Intersecting 3D Venn Tori/Spheres + Joint Probability Matrix Tower
function buildScene2VennConditional() {
  const g = new THREE.Group();
  vennSphereA = new THREE.Mesh(
    new THREE.SphereGeometry(1.6, 28, 20),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.36, roughness: 0.2, metalness: 0.4 })
  );
  vennSphereA.position.set(-1.1, 0.2, 0);
  vennSphereB = new THREE.Mesh(
    new THREE.SphereGeometry(1.45, 28, 20),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.36, roughness: 0.2, metalness: 0.4 })
  );
  vennSphereB.position.set(1.1, 0.2, 0);
  g.add(vennSphereA, vennSphereB);

  // 3D Joint Probability Tower (0.1, 0.2, 0.3, 0.4)
  const vals = [0.1, 0.2, 0.3, 0.4];
  const coords = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]];
  vals.forEach((v, i) => {
    const h = v * 3.5;
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, h, 0.42),
      new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.75 })
    );
    bar.position.set(coords[i][0], -2.0 + h / 2, coords[i][1] + 2.2);
    g.add(bar);
  });
  return g;
}

// Scene 3: Holographic 3D Bayesian Probability Flow Tree with Animated Particles
function buildScene3BayesTree() {
  const g = new THREE.Group();
  const root = new THREE.Vector3(-3.6, 0, 0);
  const priors = [new THREE.Vector3(-0.6, 2.0, 0), new THREE.Vector3(-0.6, 0, 0), new THREE.Vector3(-0.6, -2.0, 0)];
  const post = new THREE.Vector3(2.8, 0, 0);
  const colors = [0x06b6d4, 0xf59e0b, 0x10b981];

  const rootMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.35), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x38bdf8, emissiveIntensity: 0.5 }));
  rootMesh.position.copy(root);
  g.add(rootMesh);

  const postMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.5 }));
  postMesh.position.copy(post);
  g.add(postMesh);

  bayesParticles = [];
  priors.forEach((p, idx) => {
    const gate = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), new THREE.MeshStandardMaterial({ color: colors[idx], emissive: colors[idx], emissiveIntensity: 0.45 }));
    gate.position.copy(p);
    g.add(gate);

    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([root, p]), new THREE.LineBasicMaterial({ color: colors[idx], transparent: true, opacity: 0.6 })));
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([p, post]), new THREE.LineBasicMaterial({ color: colors[idx], transparent: true, opacity: 0.6 })));

    for (let k = 0; k < 4; k++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: colors[idx] }));
      g.add(sp);
      bayesParticles.push({ mesh: sp, a: root, b: p, c: post, t: (k / 4) + idx * 0.1, speed: 0.25 + idx * 0.05 });
    }
  });
  return g;
}

// Scene 4: Sculpted 3D Likelihood & Log-Likelihood Mountain Ridge + Summit Beacon
function buildScene4MLESummit() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(8, 10, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.6, 0);
  g.add(grid);

  mleCurveLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0x06b6d4 })
  );
  g.add(mleCurveLine);

  mleBeacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.7 })
  );
  g.add(mleBeacon);
  return g;
}

// Scene 5: 3D Coordinate Space + Regression Beam + Translucent Residual Plates
function buildScene5CorrReg() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(8, 8, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.8, 0);
  g.add(grid);
  reg3DGroup = new THREE.Group();
  g.add(reg3DGroup);
  return g;
}

// Scene 6: Glowing Knowledge Lattice
function buildScene6VaultLattice() {
  const g = new THREE.Group();
  vaultLattice = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(2.5, 1), new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.45 }));
  const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.8 }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.03, 12, 64), new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.5 }));
  ring.rotation.x = Math.PI / 3;
  vaultLattice.add(outer, inner, ring);
  g.add(vaultLattice);
  return g;
}

/* =========================================================================
   5. INTERACTIVE SIMULATIONS (VENN, BAYES, MLE, CORR/REG, VAULT)
   ========================================================================= */
// --- Scene 2: Conditional Probability & Venn Explorer ---
const VENN_PRESETS = {
  rain:   { name: 'Rain & Umbrella', a: 0.40, b: 0.30, ab: 0.20, note: 'P(Rain|Umbrella) = 0.20 / 0.30 = 66.7%' },
  pyjava: { name: 'Python & Java',   a: 0.40, b: 0.35, ab: 0.30, note: 'P(Java|Python) = 0.30 / 0.40 = 75.0%' },
  maths:  { name: 'Maths & Science', a: 0.40, b: 0.30, ab: 0.20, note: 'P(M∪S) = 0.4 + 0.3 − 0.2 = 50.0%' },
  sensor: { name: 'Sensors A & B',   a: 0.10, b: 0.08, ab: 0.02, note: 'P(A∪B) = 0.10 + 0.08 − 0.02 = 16.0%' },
  foot:   { name: 'Football & Cricket', a: 0.60, b: 0.50, ab: 0.20, note: '50 students: P(F∪C) = 30/50 + 25/50 − 10/50 = 0.90 (90%)' },
  sports: { name: 'Sports 3-Set (0.80)', a: 0.50, b: 0.40, ab: 0.20, note: '3-Sports College: P(A∪B∪C) = 0.5+0.4+0.3−0.2−0.15−0.1+0.05 = 0.80' }
};

function renderScene2Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-2">Conditional Probability &amp; Venn Lab</div>
    <div class="flex flex-wrap gap-1 mb-3">
      ${Object.entries(VENN_PRESETS).map(([k, v]) => `
        <button onclick="loadVennPreset('${k}')" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 text-[10px] font-mono text-slate-200">${v.name}</button>
      `).join('')}
    </div>
    <div class="space-y-2 text-xs font-mono mb-3">
      <div><div class="flex justify-between"><span>P(A)</span><span id="v-pa-val" class="text-cyan-300">0.40</span></div><input id="v-pa" type="range" min="0.05" max="0.95" step="0.01" value="0.40" class="w-full" oninput="updateVennSim()" /></div>
      <div><div class="flex justify-between"><span>P(B)</span><span id="v-pb-val" class="text-amber-300">0.30</span></div><input id="v-pb" type="range" min="0.05" max="0.95" step="0.01" value="0.30" class="w-full" oninput="updateVennSim()" /></div>
      <div><div class="flex justify-between"><span>P(A ∩ B)</span><span id="v-pab-val" class="text-emerald-300">0.20</span></div><input id="v-pab" type="range" min="0" max="0.90" step="0.01" value="0.20" class="w-full" oninput="updateVennSim()" /></div>
    </div>
    <div class="grid grid-cols-3 gap-2 text-center font-mono mb-2">
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">P(A∪B)</div><div id="v-union" class="text-sm font-bold text-white">0.500</div></div>
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">P(A|B)</div><div id="v-agb" class="text-sm font-bold text-cyan-300">66.7%</div></div>
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">P(B|A)</div><div id="v-bga" class="text-sm font-bold text-amber-300">50.0%</div></div>
    </div>
    <div id="v-note" class="p-2 rounded-xl bg-slate-900/70 border border-slate-800 text-[11px] text-slate-300"></div>
  `;
  loadVennPreset('rain');
}

function loadVennPreset(k) {
  const p = VENN_PRESETS[k];
  document.getElementById('v-pa').value = p.a;
  document.getElementById('v-pb').value = p.b;
  document.getElementById('v-pab').value = p.ab;
  document.getElementById('v-note').textContent = p.note;
  updateVennSim();
}

function updateVennSim() {
  const pa = parseFloat(document.getElementById('v-pa').value);
  const pb = parseFloat(document.getElementById('v-pb').value);
  const maxAB = Math.min(pa, pb);
  const pabEl = document.getElementById('v-pab');
  let pab = Math.min(parseFloat(pabEl.value), maxAB);
  pabEl.value = pab.toFixed(2);

  document.getElementById('v-pa-val').textContent = pa.toFixed(2);
  document.getElementById('v-pb-val').textContent = pb.toFixed(2);
  document.getElementById('v-pab-val').textContent = pab.toFixed(2);

  const union = Math.min(1, pa + pb - pab);
  const agb = pb > 0 ? (pab / pb) * 100 : 0;
  const bga = pa > 0 ? (pab / pa) * 100 : 0;
  document.getElementById('v-union').textContent = union.toFixed(3);
  document.getElementById('v-agb').textContent = agb.toFixed(1) + '%';
  document.getElementById('v-bga').textContent = bga.toFixed(1) + '%';

  if (vennSphereA && vennSphereB) {
    const sep = 2.4 - (pab / (maxAB || 1)) * 1.6;
    vennSphereA.position.x = -sep / 2;
    vennSphereB.position.x = sep / 2;
  }
}

// --- Scene 3: Live Bayesian Inference Engine (All 8 PDF Numericals) ---
const BAYES_PRESETS = [
  { id: 'spam', name: '1. Spam "lottery"', target: 0, event: 'Contains "lottery"', branches: [{ l: 'Spam', p: 0.40, lik: 0.75 }, { l: 'Non-Spam', p: 0.60, lik: 0.05 }] },
  { id: 'med',  name: '2. Rare Disease',   target: 0, event: 'Positive Test',      branches: [{ l: 'Disease', p: 0.01, lik: 0.99 }, { l: 'No Disease', p: 0.99, lik: 0.01 }] },
  { id: 'm2',   name: '3. Factory M2',     target: 1, event: 'Defective Item',     branches: [{ l: 'M1', p: 0.40, lik: 0.02 }, { l: 'M2', p: 0.35, lik: 0.03 }, { l: 'M3', p: 0.25, lik: 0.04 }] },
  { id: 'mb',   name: '4. Factory B',      target: 1, event: 'Defective Item',     branches: [{ l: 'A', p: 0.30, lik: 0.02 }, { l: 'B', p: 0.45, lik: 0.03 }, { l: 'C', p: 0.25, lik: 0.04 }] },
  { id: 'ma',   name: '5. Factory A',      target: 0, event: 'Defective Item',     branches: [{ l: 'A', p: 0.20, lik: 0.05 }, { l: 'B', p: 0.35, lik: 0.04 }, { l: 'C', p: 0.45, lik: 0.02 }] },
  { id: 'sup',  name: '6. Supplier S3',    target: 2, event: 'Defective Part',     branches: [{ l: 'S1', p: 0.25, lik: 0.01 }, { l: 'S2', p: 0.50, lik: 0.02 }, { l: 'S3', p: 0.25, lik: 0.03 }] },
  { id: 'ball', name: '7. Red/Blue Balls', target: 0, event: 'Defective Ball',     branches: [{ l: 'Red', p: 0.60, lik: 0.10 }, { l: 'Blue', p: 0.40, lik: 0.05 }] },
  { id: 'pass', name: '8. College Pass',   target: -1, event: 'Student Passes',    branches: [{ l: 'Civil', p: 0.50, lik: 0.90 }, { l: 'ECE', p: 0.30, lik: 0.80 }, { l: 'ME', p: 0.20, lik: 0.70 }] }
];

function renderScene3Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="text-[11px] font-mono uppercase tracking-wider text-amber-400 mb-2">Bayesian Inference Engine (8 PDF Presets)</div>
    <div class="grid grid-cols-2 gap-1 mb-3">
      ${BAYES_PRESETS.map((b, i) => `
        <button onclick="selectBayes(${i})" id="b-btn-${i}" class="b-btn text-left px-2 py-1 rounded-lg bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700 truncate">${b.name}</button>
      `).join('')}
    </div>
    <div id="bayes-out" class="space-y-2 text-xs font-mono"></div>
  `;
  selectBayes(0);
}

function selectBayes(idx) {
  const b = BAYES_PRESETS[idx];
  document.querySelectorAll('.b-btn').forEach(el => el.classList.remove('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400'));
  document.getElementById('b-btn-' + idx)?.classList.add('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400');

  const totalP = b.branches.reduce((s, br) => s + br.p * br.lik, 0);
  const rows = b.branches.map((br, i) => {
    const joint = br.p * br.lik;
    const post = (joint / totalP) * 100;
    const isTarget = i === b.target;
    return `<div class="p-2 rounded-xl ${isTarget ? 'bg-emerald-500/15 border border-emerald-500/40' : 'bg-slate-900/80 border border-slate-800'} flex items-center justify-between">
      <div>
        <div class="font-semibold ${isTarget ? 'text-emerald-300' : 'text-white'}">${br.l}</div>
        <div class="text-[10px] text-slate-400">Prior=${br.p} × Lik=${br.lik} = ${joint.toFixed(4)}</div>
      </div>
      <div class="text-right">
        <div class="text-sm font-bold ${isTarget ? 'text-emerald-300' : 'text-cyan-300'}">${post.toFixed(2)}%</div>
        <div class="text-[9px] text-slate-500">POSTERIOR</div>
      </div>
    </div>`;
  }).join('');

  document.getElementById('bayes-out').innerHTML = `
    <div class="p-2.5 rounded-xl bg-slate-950/80 border border-cyan-500/30 flex justify-between items-center">
      <span class="text-slate-400">Total P(${b.event})</span>
      <span class="text-amber-300 font-bold text-sm">${(totalP * 100).toFixed(2)}% (${totalP.toFixed(4)})</span>
    </div>
    ${rows}
  `;
}

// --- Scene 4: Live MLE Summit Explorer ---
const MLE_PRESETS = {
  coin10: { name: 'Coin (10 flips / 7H)', type: 'bern', n: 10, x: 7, opt: 0.70, eq: 'L(p) = p⁷(1−p)³  ⇒  p̂ = 7/10 = 0.70' },
  coin4:  { name: 'Coin (H,H,H,T)',       type: 'bern', n: 4,  x: 3, opt: 0.75, eq: 'L(p) = p³(1−p)¹  ⇒  p̂ = 3/4 = 0.75' },
  genb:   { name: 'General Bernoulli',    type: 'bern', n: 20, x: 12, opt: 0.60, eq: 'L(p) = C(n,x)pˣ(1−p)ⁿ⁻ˣ  ⇒  p̂ = x/n' },
  geom:   { name: 'Geom [3,1,2,2,4]',     type: 'geom', n: 5,  k: 12, opt: 5/17, eq: 'L(p) = p⁵(1−p)¹²  ⇒  p̂ = 5/(5+12) = 0.2941' }
};
let curMLE = 'coin10';

function renderScene4Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-2">MLE Summit Explorer</div>
    <div class="flex flex-wrap gap-1.5 mb-3">
      ${Object.entries(MLE_PRESETS).map(([k, v]) => `
        <button onclick="loadMLEPreset('${k}')" id="mle-btn-${k}" class="mle-btn px-2 py-1 rounded-lg bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700">${v.name}</button>
      `).join('')}
    </div>
    <div id="mle-eq" class="p-2 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-[11px] text-emerald-300 text-center mb-3"></div>
    <div class="mb-3">
      <div class="flex justify-between text-xs font-mono mb-1"><span>Parameter p</span><span id="mle-p-val" class="text-amber-300 font-bold">0.70</span></div>
      <input id="mle-p-slider" type="range" min="0.05" max="0.95" step="0.01" value="0.70" class="w-full" oninput="updateMLESim()" />
    </div>
    <div class="grid grid-cols-3 gap-2 text-center font-mono">
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">ln L(p)</div><div id="mle-ll" class="text-xs font-bold text-cyan-300">-6.11</div></div>
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">Slope d/dp</div><div id="mle-slope" class="text-xs font-bold text-amber-300">0.00</div></div>
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">Optimal p̂</div><div id="mle-opt" class="text-xs font-bold text-emerald-300">0.700</div></div>
    </div>
  `;
  loadMLEPreset(curMLE);
}

function loadMLEPreset(k) {
  curMLE = k;
  const m = MLE_PRESETS[k];
  document.querySelectorAll('.mle-btn').forEach(b => b.classList.remove('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400'));
  document.getElementById('mle-btn-' + k)?.classList.add('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400');
  document.getElementById('mle-eq').textContent = m.eq;
  document.getElementById('mle-p-slider').value = m.opt.toFixed(2);
  document.getElementById('mle-opt').textContent = m.opt.toFixed(4);
  updateMLESim();
}

function updateMLESim() {
  const m = MLE_PRESETS[curMLE];
  const p = parseFloat(document.getElementById('mle-p-slider')?.value || m.opt);
  document.getElementById('mle-p-val').textContent = p.toFixed(2);

  const calcLL = (val) => m.type === 'bern'
    ? m.x * Math.log(val) + (m.n - m.x) * Math.log(1 - val)
    : m.n * Math.log(val) + m.k * Math.log(1 - val);
  const calcSlope = (val) => m.type === 'bern'
    ? (m.x / val) - ((m.n - m.x) / (1 - val))
    : (m.n / val) - (m.k / (1 - val));

  const ll = calcLL(p);
  const slope = calcSlope(p);
  document.getElementById('mle-ll').textContent = ll.toFixed(2);
  document.getElementById('mle-slope').textContent = slope.toFixed(2);

  // Update 3D Ridge Curve & Beacon
  if (mleCurveLine && mleBeacon) {
    const optLL = calcLL(m.opt);
    const pts = [];
    for (let i = 5; i <= 95; i += 2) {
      const pv = i / 100;
      const x = (pv - 0.5) * 6.5;
      const y = Math.max(-1.6, 1.8 + (calcLL(pv) - optLL) * 0.35);
      pts.push(new THREE.Vector3(x, y, 0));
    }
    mleCurveLine.geometry.setFromPoints(pts);
    mleBeacon.position.set((p - 0.5) * 6.5, Math.max(-1.6, 1.8 + (ll - optLL) * 0.35), 0);
  }
}

// --- Scene 5: Live Correlation & Regression Lab (All 5 PDF Datasets) ---
const REG_DATASETS = {
  p1: { name: 'Pearson Q1',    x: [1,2,3],          y: [2,3,6],              predX: 2, unit: '' },
  p2: { name: 'Pearson Q2',    x: [2,4,6,8,10],     y: [50,60,70,85,95],     predX: 6, unit: ' marks' },
  p3: { name: 'Phone/Battery', x: [1,2,3,4,5],      y: [90,80,70,60,50],     predX: 3, unit: '%' },
  r1: { name: 'Reg Q1 (Marks)',x: [2,4,6,8,10],     y: [50,60,65,70,85],     predX: 7, unit: ' marks' },
  r2: { name: 'Reg Q2 (Sales)',x: [4,6,8,10,12],    y: [50,65,80,90,100],    predX: 9, unit: ' (₹83,250 at X=9)' }
};
let curRegKey = 'r1';

function renderScene5Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-2">Correlation &amp; Regression Lab</div>
    <div class="flex flex-wrap gap-1 mb-3">
      ${Object.entries(REG_DATASETS).map(([k, v]) => `
        <button onclick="loadRegDataset('${k}')" id="reg-btn-${k}" class="reg-btn px-2 py-1 rounded-lg bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700">${v.name}</button>
      `).join('')}
    </div>
    <div class="grid grid-cols-2 gap-2 text-center font-mono mb-3">
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">Pearson r</div><div id="reg-r" class="text-base font-bold text-cyan-300">0.98</div></div>
      <div class="p-2 rounded-xl bg-slate-900/80 border border-slate-800"><div class="text-[10px] text-slate-400">Equation</div><div id="reg-eq" class="text-xs font-bold text-amber-300 mt-1">Y = 42 + 4X</div></div>
    </div>
    <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs">
      <div class="flex justify-between mb-1"><span>Predict for X = <strong id="reg-px-val" class="text-white">7</strong></span><span id="reg-py-val" class="text-emerald-300 font-bold">70.00</span></div>
      <input id="reg-px-slider" type="range" min="1" max="14" step="0.5" value="7" class="w-full" oninput="updateRegPred()" />
    </div>
  `;
  loadRegDataset(curRegKey);
}

let regParams = { a: 0, b: 0 };
function loadRegDataset(k) {
  curRegKey = k;
  const ds = REG_DATASETS[k];
  document.querySelectorAll('.reg-btn').forEach(b => b.classList.remove('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400'));
  document.getElementById('reg-btn-' + k)?.classList.add('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400');

  const n = ds.x.length;
  const sx = ds.x.reduce((a, b) => a + b, 0);
  const sy = ds.y.reduce((a, b) => a + b, 0);
  const sxy = ds.x.reduce((s, x, i) => s + x * ds.y[i], 0);
  const sx2 = ds.x.reduce((s, x) => s + x * x, 0);
  const sy2 = ds.y.reduce((s, y) => s + y * y, 0);

  const num = n * sxy - sx * sy;
  const denX = n * sx2 - sx * sx;
  const denY = n * sy2 - sy * sy;
  const r = num / Math.sqrt(denX * denY);
  const b = num / denX;
  const a = (sy - b * sx) / n;
  regParams = { a, b };

  document.getElementById('reg-r').textContent = r.toFixed(3);
  document.getElementById('reg-eq').textContent = `Y = ${a.toFixed(2)} ${b >= 0 ? '+' : '−'} ${Math.abs(b).toFixed(2)}X`;
  document.getElementById('reg-px-slider').value = ds.predX;
  updateRegPred();

  // Update 3D Scatter, Regression Beam & Squared-Error Residual Plates
  if (reg3DGroup) {
    while (reg3DGroup.children.length) reg3DGroup.remove(reg3DGroup.children[0]);
    const minX = Math.min(...ds.x), maxX = Math.max(...ds.x);
    const minY = Math.min(...ds.y), maxY = Math.max(...ds.y);
    const mx = v => ((v - minX) / (maxX - minX || 1) - 0.5) * 5.6;
    const my = v => ((v - minY) / (maxY - minY || 1) - 0.5) * 3.2;

    // Regression line
    const p1 = new THREE.Vector3(mx(minX), my(a + b * minX), 0);
    const p2 = new THREE.Vector3(mx(maxX), my(a + b * maxX), 0);
    reg3DGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([p1, p2]), new THREE.LineBasicMaterial({ color: 0x06b6d4 })));

    ds.x.forEach((xv, i) => {
      const yv = ds.y[i];
      const yhat = a + b * xv;
      const sx3 = mx(xv), sy3 = my(yv), syh3 = my(yhat);
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.45 }));
      sp.position.set(sx3, sy3, 0);
      reg3DGroup.add(sp);

      // Residual square plate
      const err = Math.abs(sy3 - syh3);
      if (err > 0.03) {
        const plate = new THREE.Mesh(
          new THREE.PlaneGeometry(err, err),
          new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
        );
        plate.position.set(sx3 + err / 2, (sy3 + syh3) / 2, 0);
        reg3DGroup.add(plate);
      }
    });
  }
}

function updateRegPred() {
  const px = parseFloat(document.getElementById('reg-px-slider').value);
  const py = regParams.a + regParams.b * px;
  document.getElementById('reg-px-val').textContent = px.toFixed(1);
  document.getElementById('reg-py-val').textContent = py.toFixed(2);
}

// --- Scene 6: Module 3 Formula & Solved Numericals Vault ---
const VAULT_M3 = [
  { cat: 'prob',  q: 'Addition & Conditional Probability Laws', a: 'P(A∪B) = P(A) + P(B) − P(A∩B). Conditional: P(A|B) = P(A∩B)/P(B). Rain|Umbrella = 0.2/0.3 = 66.7%. Java|Python = 0.3/0.4 = 75%. Sensors A∪B = 0.16.' },
  { cat: 'bayes', q: 'Spam Detection ("lottery") & Rare Disease Paradox', a: 'Spam|lottery = (0.75×0.4)/(0.75×0.4 + 0.05×0.6) = 90.91%. Rare Disease (1% prev, 99% acc): P(D|Pos) = 0.0099/0.0198 = 50.0%.' },
  { cat: 'bayes', q: 'Factory Machines & Suppliers (Bayes Numericals)', a: 'M2|D = 36.84% (40/35/25%, 2/3/4%). Machine B|D = 45.76% (30/45/25%). Machine A|D = 30.30% (20/35/45%, 5/4/2%). Supplier S3|D = 37.50%. Red Ball|D = 75.0%. College Pass = 83%.' },
  { cat: 'mle',   q: 'Maximum Likelihood Estimation (Bernoulli & Geometric)', a: 'Maximize ln L(θ) by setting d/dθ ln L(θ) = 0. Coin (7H/10) ⇒ p̂ = 0.70. Coin (H,H,H,T) ⇒ p̂ = 0.75. Geometric failures [3,1,2,2,4] ⇒ p̂ = 5/(5+12) = 0.2941.' },
  { cat: 'reg',   q: 'Karl Pearson’s r & Least-Squares Regression', a: 'Pearson Q1: r = 0.96; Q2 (Hours/Marks): r = 0.997; Q3 (Phone/Battery): r = −1.0. Reg Q1: Y = 42 + 4X (X=7 ⇒ 70). Reg Q2: Y = 27 + 6.25X (X=9 ⇒ 83.25 = ₹83,250).' }
];

function renderScene6Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-3">
      <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-400">Module 3 Formula &amp; Solved Vault</span>
      <div class="flex gap-1 text-[10px] font-mono">
        <button onclick="filterVaultM3('all')" class="px-2 py-1 rounded bg-slate-800 text-white">All</button>
        <button onclick="filterVaultM3('bayes')" class="px-2 py-1 rounded bg-slate-800 text-cyan-300">Bayes</button>
        <button onclick="filterVaultM3('mle')" class="px-2 py-1 rounded bg-slate-800 text-amber-300">MLE</button>
        <button onclick="filterVaultM3('reg')" class="px-2 py-1 rounded bg-slate-800 text-emerald-300">Reg</button>
      </div>
    </div>
    <div id="vault-m3-list" class="space-y-2"></div>
  `;
  filterVaultM3('all');
}

function filterVaultM3(cat) {
  const items = cat === 'all' ? VAULT_M3 : VAULT_M3.filter(x => x.cat === cat);
  document.getElementById('vault-m3-list').innerHTML = items.map(item => `
    <details class="group rounded-xl bg-slate-900/80 border border-slate-800 open:border-cyan-500/40 p-3">
      <summary class="cursor-pointer list-none flex items-center justify-between gap-2 text-xs font-semibold text-white">
        <span>${item.q}</span>
        <span class="text-cyan-400 font-mono text-[10px] group-open:rotate-45 transition-transform">+</span>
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

  try { history.replaceState(null, '', `#${sc.id}-${bIdx + 1}`); } catch (e) {}
  sceneGroups.forEach((g, idx) => { g.visible = idx === sIdx; });
  if (cameraTargetPos) cameraTargetPos.set(...sc.camera.pos);
  if (cameraTargetLook) cameraTargetLook.set(...sc.camera.lookAt);
  if (sceneChanged) {
    orbitOffset = { theta: 0, phi: 0 };
  }

  const bt = sc.beats[bIdx];
  document.getElementById('hud-scene-badge').textContent = `SCENE 0${sc.number} / 0${SCENES.length}`;
  document.getElementById('hud-scene-title').textContent = sc.title;
  document.getElementById('hud-beat-title').textContent = `Beat ${bIdx + 1} · ${bt.title}`;
  document.getElementById('card-kicker').textContent = `Scene 0${sc.number} · Beat ${bIdx + 1} of ${sc.beats.length}`;
  document.getElementById('card-heading').textContent = bt.heading;
  document.getElementById('card-summary').textContent = bt.summary;

  document.getElementById('beat-dots').innerHTML = sc.beats.map((_, i) => `
    <button onclick="goToSceneBeat(${sIdx}, ${i}, state.isPlaying)" class="w-2 h-2 rounded-full transition-all ${i === bIdx ? 'bg-cyan-400 w-4' : 'bg-slate-600 hover:bg-slate-400'}"></button>
  `).join('');

  document.getElementById('card-highlights').innerHTML = bt.highlights.map(h => {
    const cMap = { cyan: 'text-cyan-300 border-cyan-500/30', amber: 'text-amber-300 border-amber-500/30', emerald: 'text-emerald-300 border-emerald-500/30' };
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
  if (sIdx === 1) renderScene2Sim();
  else if (sIdx === 2) renderScene3Sim();
  else if (sIdx === 3) renderScene4Sim();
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
  const w = window.open('', 'GNEST305_MOD3_Presenter', 'width=520,height=420');
  if (!w) { showToast('Popup blocked by browser'); return; }
  state.presenterWin = w;
  const sc = SCENES[state.sceneIdx], bt = sc.beats[state.beatIdx];
  w.document.write(`<!DOCTYPE html><html><head><title>Presenter View — MOD3</title><style>body{background:#050811;color:#e2e8f0;font-family:sans-serif;padding:24px;}h2{color:#06b6d4;}p{line-height:1.6;}.next{margin-top:20px;padding-top:12px;border-top:1px solid #1e293b;color:#f59e0b;font-size:13px;}.foot{position:fixed;bottom:12px;right:16px;font-family:monospace;font-size:11px;color:#94a3b8;}</style></head><body><h2 id="pw-title">Scene 0${sc.number}: ${sc.title} (${bt.title})</h2><p id="pw-notes">${bt.notes}</p><div class="next">NEXT: <span id="pw-next">—</span></div><div class="foot">Jane Rose NF,asst. prof CSE</div></body></html>`);
  w.document.close();
}

function nextBeat() {
  const sc = SCENES[state.sceneIdx];
  if (state.beatIdx < sc.beats.length - 1) goToSceneBeat(state.sceneIdx, state.beatIdx + 1, true);
  else if (state.sceneIdx < SCENES.length - 1) goToSceneBeat(state.sceneIdx + 1, 0, true);
  else { setPlaying(false); showToast('Module 3 Complete'); }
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
      ? 'mode-btn px-2.5 py-1 rounded-lg transition-colors bg-cyan-500/20 text-cyan-300'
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
    <button onclick="goToSceneBeat(${idx}, 0, state.isPlaying); togglePanel('overview-modal', false);" class="text-left p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/50 transition-all">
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
    <button onclick="goToSceneBeat(${item.sIdx}, ${item.bIdx}, state.isPlaying); togglePanel('transcript-modal', false);" class="w-full text-left p-3 rounded-xl bg-slate-900/75 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 transition-colors">
      <div class="flex items-center justify-between text-[10px] font-mono text-cyan-400 mb-1">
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
    content = 'GNEST305 AI & DS MOD3 — Narration Transcript\nJane Rose NF,asst. prof CSE\n\n' +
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
  a.download = `GNEST305_AI_DS_MOD3.${format}`;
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
        const core = activeGroup.getObjectByName('probCore');
        const ring = activeGroup.getObjectByName('ensembleRing');
        if (core) { core.rotation.y = t * 0.4; core.rotation.x = t * 0.25; }
        if (ring) ring.rotation.y = -t * 0.3;
      } else if (state.sceneIdx === 2) {
        bayesParticles.forEach(p => {
          p.t = (p.t + dt * p.speed * state.speed) % 1;
          if (p.t < 0.5) p.mesh.position.lerpVectors(p.a, p.b, p.t * 2);
          else p.mesh.position.lerpVectors(p.b, p.c, (p.t - 0.5) * 2);
        });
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
