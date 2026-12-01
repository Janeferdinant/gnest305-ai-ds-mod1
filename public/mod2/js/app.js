/* =========================================================================
   1. PRESENTATION CONTENT & NARRATIVE ARCHITECTURE (KTU GNEST305 MODULE 2)
   ========================================================================= */
const SCENES = [
  {
    id: 'foundations',
    number: 1,
    title: 'Mathematical Foundations & Vectors',
    shortDesc: 'The four pillars of AI/ML math and how images, text, and ratings become vectors.',
    camera: { pos: [0, 2.5, 11.8], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'The Four Mathematical Pillars',
        duration: 15,
        heading: 'The Language of Intelligence',
        summary: 'Artificial Intelligence rests on four mathematical pillars: Linear Algebra for data representation, Calculus for gradient learning, Probability for uncertainty, and Optimization for minimizing loss.',
        highlights: [
          { label: 'Linear Algebra', text: 'Vectors (1D), Matrices (2D), and Tensors (nD) accelerated on GPUs.', color: 'cyan' },
          { label: 'Calculus & Optimization', text: 'Derivatives drive backpropagation to minimize prediction error.', color: 'amber' },
          { label: 'Probability', text: 'Models uncertainty and statistical patterns in noisy real-world data.', color: 'emerald' }
        ],
        formula: 'AI/ML = Linear Algebra + Calculus + Probability + Optimization',
        narration: 'Welcome to G N E S T 305, Module Two: Mathematical Foundations of Artificial Intelligence and Data Science. Every intelligent system rests on four pillars: Linear Algebra represents and transforms high-dimensional data; Calculus guides how models learn via gradients; Probability quantifies uncertainty; and Optimization minimizes error.',
        notes: 'Highlight the four orbiting pillars around the 3D coordinate axes. Mention how GPUs are specifically architected for rapid matrix-vector multiplication.'
      },
      {
        title: 'Encoding Reality as Vectors',
        duration: 17,
        heading: 'Images, Documents & Preferences',
        summary: 'Computers perceive images, text, and user behavior strictly as ordered lists of numbers called vectors.',
        highlights: [
          { label: '3×3 Grayscale Image', text: 'Flattened 1D vector: [0, 50, 100, 150, 200, 250, 30, 60, 90]', color: 'cyan' },
          { label: 'Bag-of-Words', text: 'Doc1=[1,1,1,0,0,0], Doc2=[1,1,0,1,0,0], Doc3=[0,1,0,1,1,1]', color: 'emerald' },
          { label: 'Movie Ratings', text: 'User A=[5, 3, 0], User B=[4, 3, 5] → Recommend Titanic to A.', color: 'amber' }
        ],
        formula: 'Person Vector x ∈ ℝ³ = [Height: 170, Weight: 65, Age: 25]ᵀ',
        narration: 'Vectors are the native language of machine learning. A three-by-three grayscale image flattens into a nine-element brightness vector. Documents become Bag-of-Words frequency vectors—comparing Doc One, Doc Two, and Doc Three across a six-word vocabulary. Even movie tastes become rating vectors: because User A and User B share similar scores, a recommender suggests Titanic to User A.',
        notes: 'Point to the 3D 3x3 pixel height grid floating in the scene, representing [0,50,100,150,200,250,30,60,90].'
      }
    ]
  },
  {
    id: 'vectors',
    number: 2,
    title: 'Vector Operations & Image Blending Lab',
    shortDesc: 'Linear combinations, norm, angle, cross product, and interactive 2×2 Image Blending.',
    camera: { pos: [2.8, 3.0, 10.5], lookAt: [0, 0.2, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Core Vector Operations',
        duration: 16,
        heading: 'Geometry of High-Dimensional Space',
        summary: 'Vector operations power every step of ML: addition updates gradients, dot products measure similarity, norms compute distances, and cross products orient 3D robotics.',
        highlights: [
          { label: 'Linear Combination', text: '2[1, 2] + 3[3, 5] = [2, 4] + [9, 15] = [11, 19]', color: 'cyan' },
          { label: 'Norm & Normalization', text: '||[3, 4]|| = √(9+16) = 5  ⇒  Normalized = [0.6, 0.8]', color: 'emerald' },
          { label: 'Angle & Cross Product', text: 'a=[2,3], b=[4,1] → cos θ = 0.738 (θ = 42.16°)  |  [1,2,3]×[4,5,6] = [-3, 6, -3]', color: 'amber' }
        ],
        formula: 'cos θ = (a · b) / (||a|| · ||b||) = 11 / (√13 · √17) ≈ 0.738',
        narration: 'Vector arithmetic gives algorithms geometric intuition. A linear combination scales and adds vectors—two times one-two plus three times three-five equals eleven-nineteen. The norm of three-four is five, normalizing it to zero point six, zero point eight. Using the dot product, the angle between two-three and four-one is forty-two point one-six degrees, while the 3D cross product yields a perpendicular vector.',
        notes: 'Point to the glowing 3D vector arrows in the viewport.'
      },
      {
        title: 'Image Blending: Clipping vs. Normalization',
        duration: 16,
        heading: 'Preserving Visual Contrast',
        summary: 'Adding two 2×2 grayscale images A=[100,150,200,250] and B=[80,160,190,240] produces [180,310,390,490]—exceeding the 8-bit limit of 255.',
        highlights: [
          { label: 'Option 1: Clipping', text: 'Caps values > 255 → [180, 255, 255, 255]. Simple, but loses bright detail.', color: 'amber' },
          { label: 'Option 2: Min-Max', text: '((x − 180) / (490 − 180)) × 255 → [0, 107, 173, 255]. Preserves contrast!', color: 'emerald' }
        ],
        formula: 'x_norm = ((x − min) / (max − min)) × 255',
        narration: 'Consider blending two grayscale images by adding their pixel vectors. The raw sum reaches four hundred ninety, overflowing the maximum 8-bit brightness of two hundred fifty-five. Clipping caps those pixels at two-fifty-five, washing out bright contrast. Min-Max Normalization rescales the range into zero, one-oh-seven, one-seventy-three, and two-fifty-five—preserving relative contrast. Toggle the modes in the lab.',
        notes: 'Switch between Raw, Clipping, and Min-Max Normalization in the right panel to watch the 3D brightness pillars adjust live.'
      }
    ]
  },
  {
    id: 'matrices',
    number: 3,
    title: 'Matrices, Linear Systems & Rank',
    shortDesc: 'Matrix multiplication, Augmented Matrix [A|b], Rank, and the 5 Matrix Decompositions.',
    camera: { pos: [0, 2.2, 12.2], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'Matrix Multiplication & Linear Systems',
        duration: 16,
        heading: 'Compact Transformations & Ax = b',
        summary: 'Matrices organize tabular datasets (rows as samples, columns as features) and encode linear systems compactly as Ax = b.',
        highlights: [
          { label: 'Matrix Multiplication', text: '[[1,2],[3,4]] × [[5,6],[7,8]] = [[19, 22], [43, 50]] (Row × Column)', color: 'cyan' },
          { label: 'Augmented Matrix [A|b]', text: '2x+3y−z=5, 4x−y+2z=6, −3x+2y+z=−4 packed into [A | b].', color: 'amber' },
          { label: 'Column Space', text: 'Set of all linear combinations of a matrix’s column vectors.', color: 'emerald' }
        ],
        formula: 'A·x = b   |   [A|b] = [ 2  3 -1 | 5 ;  4 -1  2 | 6 ; -3  2  1 | -4 ]',
        narration: 'A matrix is a rectangular array of numbers where rows represent samples and columns represent features. Multiplying two matrices—row by column—transforms data across neural network layers. Matrices also represent systems of linear equations compactly as A times x equals b, or as an Augmented Matrix combining coefficients with constants.',
        notes: 'Point to the glowing 3D translucent matrix lattices rotating in space.'
      },
      {
        title: 'Matrix Rank & Five Decompositions',
        duration: 16,
        heading: 'Effective Dimensionality & Factorization',
        summary: 'Rank measures the maximum number of linearly independent rows or columns—revealing redundant features. Matrix decomposition factors complex matrices into structured building blocks.',
        highlights: [
          { label: 'Rank Methods', text: 'Row Echelon Form (REF), Singular Value Decomposition (SVD), and Minors.', color: 'cyan' },
          { label: 'LU & Cholesky', text: 'LU (A=LU) for square systems; Cholesky (A=LLᵀ) for symmetric positive definite.', color: 'amber' },
          { label: 'QR, Eigen & SVD', text: 'QR (A=QR) for least squares; Eigen (XΛX⁻¹) & SVD (UΣVᵀ) for PCA & compression.', color: 'emerald' }
        ],
        formula: 'LU: A=LU  |  QR: A=QR  |  Eigen: XΛX⁻¹  |  SVD: UΣVᵀ  |  Cholesky: LLᵀ',
        narration: 'The Rank of a matrix tells us its effective dimensionality—the maximum number of linearly independent rows or columns—found via Row Echelon Form, SVD, or minors. To solve large systems and compress data efficiently, we factor matrices using five core decompositions: L U, Q R, Eigendecomposition, Cholesky, and the universal Singular Value Decomposition.',
        notes: 'Emphasize that SVD works on ANY rectangular matrix, whereas Spectral/Eigen requires square matrices.'
      }
    ]
  },
  {
    id: 'svd',
    number: 4,
    title: 'Singular Value Decomposition (SVD)',
    shortDesc: 'Interactive 3D geometric deformation A = U Σ Vᵀ for worked example A = [[3,1],[1,3]].',
    camera: { pos: [2.6, 2.4, 10.5], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Geometric Intuition: Rotate, Stretch, Rotate',
        duration: 16,
        heading: 'Factoring Any Matrix: A = U Σ Vᵀ',
        summary: 'SVD decomposes any matrix A into an orthogonal rotation Vᵀ, a diagonal scaling by singular values Σ, and a final orthogonal rotation U.',
        highlights: [
          { label: 'Step 1–3', text: 'Compute AᵀA = [[10,6],[6,10]] → Eigenvalues λ₁=16, λ₂=4 → Singular values σ₁=4, σ₂=2.', color: 'cyan' },
          { label: 'Step 4–5', text: 'Orthonormal V = (1/√2)[[1,1],[1,-1]]  |  U columns uᵢ = (1/σᵢ)Avᵢ.', color: 'emerald' },
          { label: 'Applications', text: 'Image compression, NLP (LSA), noise reduction, and recommendation systems.', color: 'amber' }
        ],
        formula: 'A = U Σ Vᵀ   |   σᵢ = √λᵢ   ⇒   σ₁ = 4,  σ₂ = 2',
        narration: 'Singular Value Decomposition factors any matrix A into U, Sigma, and V transpose. Geometrically, it breaks a linear transformation into three clean motions: rotate space by V transpose, stretch along orthogonal axes by singular values Sigma, and rotate again by U. For A equals three-one, one-three, A transpose A yields eigenvalues sixteen and four, giving singular values four and two. Drag the SVD slider to watch the 3D sphere deform.',
        notes: 'Drag the SVD Stage Slider (0 → 3) in the right panel to animate Vᵀ, Σ, and U live on the 3D sphere.'
      }
    ]
  },
  {
    id: 'spectral',
    number: 5,
    title: 'Spectral Decomposition',
    shortDesc: 'Orthogonal diagonalization A = Q Λ Qᵀ for symmetric matrices: worked example A = [[4,1],[1,3]].',
    camera: { pos: [0, 2.8, 11.2], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'Symmetric Diagonalization: A = Q Λ Qᵀ',
        duration: 17,
        heading: 'Orthogonal Eigenvector Frames',
        summary: 'Spectral Decomposition applies specifically to symmetric matrices (A = Aᵀ), expressing A in terms of its orthonormal eigenvectors Q and real eigenvalues Λ.',
        highlights: [
          { label: 'Worked Matrix', text: 'A = [[4, 1], [1, 3]] = Aᵀ (Symmetric). Characteristic eq: λ² − 7λ + 11 = 0.', color: 'cyan' },
          { label: 'Eigenvalues Λ', text: 'λ₁ = (7 + √5)/2 ≈ 4.618   |   λ₂ = (7 − √5)/2 ≈ 2.382', color: 'amber' },
          { label: 'Orthonormal Q', text: 'q̂₁ ≈ [0.851, 0.526]ᵀ   |   q̂₂ ≈ [0.526, −0.851]ᵀ   (QᵀQ = I)', color: 'emerald' }
        ],
        formula: 'A = Q Λ Qᵀ  ≈  [[0.851, 0.526], [0.526, -0.851]] · diag(4.618, 2.382) · Qᵀ',
        narration: 'When a matrix is symmetric—meaning A equals A transpose—Spectral Decomposition guarantees real eigenvalues and mutually perpendicular eigenvectors. For A equals four-one, one-three, solving the characteristic equation gives eigenvalues four point six-one-eight and two point three-eight-two. Normalizing their eigenvectors forms the orthogonal matrix Q, stretching the tensor field cleanly along perpendicular principal axes.',
        notes: 'Remind students that Step 1 of Spectral Decomposition is ALWAYS verifying symmetry (A = Aᵀ).'
      }
    ]
  },
  {
    id: 'pca',
    number: 6,
    title: 'PCA & Dimensionality Reduction Lab',
    shortDesc: 'Conquering the Curse of Dimensionality with an interactive 2D-to-1D PCA Projection Lab.',
    camera: { pos: [2.2, 2.6, 10.8], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'The Curse of Dimensionality & PCA Steps',
        duration: 16,
        heading: 'Capturing Maximum Variance',
        summary: 'High-dimensional datasets suffer from sparsity, noise, and overfitting—the Curse of Dimensionality. PCA (Feature Extraction) extracts orthogonal Principal Components ordered by variance.',
        highlights: [
          { label: 'Selection vs Extraction', text: 'Selection keeps subset of features (Filter/Wrapper/Embedded); Extraction creates new axes (PCA/LDA/SVD).', color: 'cyan' },
          { label: 'Worked Data', text: '(1,2), (2,4), (3,6), (4,8) → Means μₓ=2.5, μᵧ=5.0.', color: 'amber' },
          { label: 'Covariance Matrix', text: 'Var(X)=1.6667, Var(Y)=6.6667, Cov(X,Y)=3.3333.', color: 'emerald' }
        ],
        formula: 'C = [[1.6667, 3.3333], [3.3333, 6.6667]]  ⇒  λ₁ = 8.3334,  λ₂ = 0',
        narration: 'As datasets grow to thousands of features, models suffer from the Curse of Dimensionality. Principal Component Analysis solves this through feature extraction—projecting data onto the directions of maximum variance. For our worked dataset one-two through four-eight, centering around the mean and computing the covariance matrix reveals a dominant eigenvalue of eight point three-three-three-four and a second eigenvalue of zero.',
        notes: 'Point out that λ₂ = 0 means 100% of the variance lies along a single 1D line!'
      },
      {
        title: '2D-to-1D Projection onto PC1',
        duration: 15,
        heading: 'Compressing Without Losing Signal',
        summary: 'Multiplying the centered data by the normalized first eigenvector v̂₁ = [0.4472, 0.8944]ᵀ projects all four 2D points onto a single 1D principal axis.',
        highlights: [
          { label: 'Principal Axis PC1', text: 'v̂₁ = (1/√5)[1, 2]ᵀ ≈ [0.4472, 0.8944]ᵀ', color: 'cyan' },
          { label: '1D Projections Zᵢ', text: 'Z₁ = −3.354,  Z₂ = −1.118,  Z₃ = +1.118,  Z₄ = +3.354', color: 'emerald' },
          { label: 'Applications', text: 'Visualization, noise reduction, image compression, and ML preprocessing.', color: 'amber' }
        ],
        formula: 'Z = A_centered · v̂₁ = [ −3.354,  −1.118,  +1.118,  +3.354 ]',
        narration: 'Now drag the PCA Projection slider in the interactive lab. Watch the four centered 2D points smoothly collapse onto the first principal component vector zero point four-four-seven-two, zero point eight-nine-four-four—yielding the exact 1D coordinates minus three point three-five-four, minus one point one-one-eight, plus one point one-one-eight, and plus three point three-five-four. Module Two is complete.',
        notes: 'Demonstrate the live 2D-to-1D projection slider in the right panel.'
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
let cameraTargetPos = new THREE.Vector3(0, 2.5, 11.8);
let cameraTargetLook = new THREE.Vector3(0, 0, 0);
let currentLook = new THREE.Vector3(0, 0, 0);
let mouseNorm = { x: 0, y: 0 };
let isDragging = false, prevPointer = { x: 0, y: 0 };
let orbitOffset = { theta: 0, phi: 0 };

// Interactive 3D Object References
let blendPillars = [];
let svdSphereGroup;
let spectralGroup;
let pcaPointMeshes = [];

function initThree() {
  const canvas = document.getElementById('webgl-canvas');
  if (typeof THREE === 'undefined') return;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  threeScene = new THREE.Scene();
  threeScene.fog = new THREE.FogExp2(0x05080f, 0.026);

  camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 2.5, 11.8);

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

  // Custom GLSL Fragment Shader Atmospheric Backdrop
  bgUniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uAccent: { value: new THREE.Color(0xf59e0b) }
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
          float wave = sin(pos.x * 0.12 + uTime * 0.4) * cos(pos.y * 0.12 + uTime * 0.35) * 1.3;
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
          vec3 col = mix(vec3(0.02, 0.04, 0.08), uAccent, line * 0.20 * radial + max(0.0, vElev) * 0.04);
          gl_FragColor = vec4(col, 0.52 * radial);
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
    buildScene1Foundations(),
    buildScene2VectorsBlending(),
    buildScene3MatricesRank(),
    buildScene4SVD(),
    buildScene5Spectral(),
    buildScene6PCA()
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

// Scene 1: 4 Orbiting Pillars + 3x3 Grayscale Image Vector Grid
function buildScene1Foundations() {
  const g = new THREE.Group();
  const axes = new THREE.AxesHelper(3.8);
  axes.position.set(1.0, -0.5, 0);
  g.add(axes);

  const pillars = new THREE.Group();
  pillars.name = 'pillars';
  pillars.position.set(1.0, 0.2, 0);
  const colors = [0x06b6d4, 0xf59e0b, 0x10b981, 0x8b5cf6];
  colors.forEach((col, i) => {
    const a = (i / 4) * Math.PI * 2;
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.5),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, metalness: 0.7, emissive: col, emissiveIntensity: 0.3 })
    );
    m.position.set(Math.cos(a) * 2.8, Math.sin(a * 2) * 0.4, Math.sin(a) * 2.8);
    pillars.add(m);
  });
  g.add(pillars);

  const pixels = [0, 50, 100, 150, 200, 250, 30, 60, 90];
  pixels.forEach((val, idx) => {
    const r = Math.floor(idx / 3), c = idx % 3;
    const h = Math.max(0.12, (val / 255) * 1.8);
    const shade = val / 255;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, h, 0.45),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(shade, shade * 0.95 + 0.05, 0.2 + shade * 0.8), roughness: 0.3 })
    );
    box.position.set(1.0 + (c - 1) * 0.55, -1.6 + h / 2, (r - 1) * 0.55);
    g.add(box);
  });
  return g;
}

// Scene 2: Vector Arrows + 2x2 Image Blending Brightness Pillars
function buildScene2VectorsBlending() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(8, 8, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.5, 0);
  g.add(grid);

  g.add(new THREE.ArrowHelper(new THREE.Vector3(2, 3, 0).normalize(), new THREE.Vector3(-2.4, -1.4, 0), 2.6, 0x06b6d4, 0.35, 0.2));
  g.add(new THREE.ArrowHelper(new THREE.Vector3(4, 1, 0).normalize(), new THREE.Vector3(-2.4, -1.4, 0), 2.8, 0xf59e0b, 0.35, 0.2));
  g.add(new THREE.ArrowHelper(new THREE.Vector3(-3, 6, -3).normalize(), new THREE.Vector3(-2.4, -1.4, 0), 2.2, 0x10b981, 0.35, 0.2));

  blendPillars = [];
  const coords = [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]];
  coords.forEach(([x, z]) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 1, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25, metalness: 0.5 })
    );
    mesh.position.set(x + 0.6, -1.0, z);
    g.add(mesh);
    blendPillars.push(mesh);
  });
  return g;
}

// Scene 3: Translucent Matrix Lattices
function buildScene3MatricesRank() {
  const g = new THREE.Group();
  const lattice = new THREE.Group();
  lattice.name = 'matrixLattice';
  const colors = [0x06b6d4, 0xf59e0b, 0x10b981];
  [-2.8, 0, 2.8].forEach((offsetX, mIdx) => {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cell = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.42, 0.16),
          new THREE.MeshStandardMaterial({ color: colors[mIdx], transparent: true, opacity: 0.72, roughness: 0.2, metalness: 0.6 })
        );
        cell.position.set(offsetX + (c - 1) * 0.58, (1 - r) * 0.58, 0);
        lattice.add(cell);
      }
    }
  });
  g.add(lattice);
  return g;
}

// Scene 4: SVD Unit Sphere Geometric Deformation (A = U Σ V^T)
function buildScene4SVD() {
  const g = new THREE.Group();
  g.add(new THREE.AxesHelper(3.5));
  svdSphereGroup = new THREE.Group();
  const wire = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 24, 18),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.75 })
  );
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(1.36, 24, 18),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.22, roughness: 0.3 })
  );
  svdSphereGroup.add(wire, core);
  g.add(svdSphereGroup);
  return g;
}

// Scene 5: Spectral Decomposition Orthogonal Eigenvector Frame
function buildScene5Spectral() {
  const g = new THREE.Group();
  spectralGroup = new THREE.Group();
  const ellip = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.4, 2),
    new THREE.MeshStandardMaterial({ color: 0x10b981, wireframe: true, transparent: true, opacity: 0.5 })
  );
  ellip.scale.set(2.3, 1.19, 1.0);
  ellip.rotation.z = Math.atan2(0.526, 0.851);
  spectralGroup.add(ellip);

  spectralGroup.add(new THREE.ArrowHelper(new THREE.Vector3(0.851, 0.526, 0).normalize(), new THREE.Vector3(0,0,0), 3.4, 0xf59e0b, 0.35, 0.2));
  spectralGroup.add(new THREE.ArrowHelper(new THREE.Vector3(0.526, -0.851, 0).normalize(), new THREE.Vector3(0,0,0), 2.0, 0x06b6d4, 0.35, 0.2));
  g.add(spectralGroup);
  return g;
}

// Scene 6: PCA Point Cloud & 2D-to-1D Projection
function buildScene6PCA() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(8, 8, 0x1e293b, 0x0f172a);
  grid.position.set(0, -2.0, 0);
  g.add(grid);

  const pc1Line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.0, -4.0, 0), new THREE.Vector3(2.0, 4.0, 0)]),
    new THREE.LineBasicMaterial({ color: 0x06b6d4 })
  );
  g.add(pc1Line);

  const centered = [[-1.5, -3], [-0.5, -1], [0.5, 1], [1.5, 3]];
  pcaPointMeshes = [];
  centered.forEach(([x, y]) => {
    const sp = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.45 })
    );
    sp.position.set(x * 0.9, y * 0.65, 0.6);
    g.add(sp);
    pcaPointMeshes.push({ mesh: sp, orig: new THREE.Vector3(x * 0.9, y * 0.65, 0.6), proj: new THREE.Vector3(x * 0.9, y * 0.65, 0) });
  });
  return g;
}

/* =========================================================================
   5. INTERACTIVE SIMULATIONS (IMAGE BLENDING, SVD ENGINE, PCA PROJECTION)
   ========================================================================= */
const BLEND_MODES = {
  raw:    { name: 'Raw Sum (A + B)', vals: [180, 310, 390, 490], note: 'Exceeds 8-bit max (255)! Invalid for grayscale display.' },
  clip:   { name: 'Clipping', vals: [180, 255, 255, 255], note: 'Simple, but 3 pixels saturate at 255 — losing bright contrast.' },
  minmax: { name: 'Min-Max Norm', vals: [0, 107, 173, 255], note: 'Rescaled via (x−180)/(490−180)×255. Preserves full relative contrast!' }
};

function renderScene2Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="text-[11px] font-mono uppercase tracking-wider text-amber-400 mb-2">Interactive Lab · 2×2 Image Blending</div>
    <div class="text-xs text-slate-300 mb-3">A = <span class="font-mono text-cyan-300">[100,150,200,250]</span> + B = <span class="font-mono text-emerald-300">[80,160,190,240]</span></div>
    <div class="flex gap-1.5 mb-3">
      ${Object.entries(BLEND_MODES).map(([k, v]) => `
        <button onclick="setBlendMode('${k}')" id="blend-btn-${k}" class="blend-btn flex-1 py-1.5 rounded-lg bg-slate-800 text-[11px] font-mono text-slate-300 border border-slate-700">${v.name}</button>
      `).join('')}
    </div>
    <div id="blend-grid" class="grid grid-cols-2 gap-2 mb-3"></div>
    <div id="blend-note" class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300"></div>
  `;
  setBlendMode('minmax');
}

function setBlendMode(key) {
  const m = BLEND_MODES[key];
  document.querySelectorAll('.blend-btn').forEach(b => b.classList.remove('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400'));
  document.getElementById('blend-btn-' + key)?.classList.add('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400');
  document.getElementById('blend-note').textContent = m.note;
  document.getElementById('blend-grid').innerHTML = m.vals.map((v, i) => {
    const clamped = Math.min(255, Math.max(0, v));
    return `<div class="p-3 rounded-xl border border-slate-700 text-center font-mono" style="background: rgb(${clamped*0.35}, ${clamped*0.45}, ${clamped*0.55});">
      <div class="text-[10px] text-slate-300">Pixel ${i + 1}</div>
      <div class="text-lg font-bold ${v > 255 ? 'text-rose-400' : 'text-white'}">${v}</div>
    </div>`;
  }).join('');

  blendPillars.forEach((p, i) => {
    const h = Math.max(0.15, (m.vals[i] / 490) * 3.2);
    p.scale.y = h;
    p.position.y = -1.5 + h / 2;
    p.material.color.setHex(m.vals[i] > 255 ? 0xf43f5e : (key === 'minmax' ? 0x10b981 : 0x06b6d4));
  });
}

const SVD_STAGES = [
  { title: '0 · Unit Sphere (Input x)', desc: 'Original isotropic unit sphere before applying A = [[3,1],[1,3]].' },
  { title: '1 · Rotate by Vᵀ', desc: 'Aligns input space with right singular vectors v₁=[1/√2, 1/√2], v₂=[1/√2, -1/√2] (−45°).' },
  { title: '2 · Stretch by Σ', desc: 'Scales principal axes by singular values σ₁ = √16 = 4 and σ₂ = √4 = 2.' },
  { title: '3 · Rotate by U', desc: 'Applies final orthogonal rotation U = (1/√2)[[1,1],[1,-1]] (+45°), completing A = UΣVᵀ.' }
];

function renderScene4Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-2">
      <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-400">SVD Deformation Engine</span>
      <span id="svd-stage-badge" class="text-[11px] font-mono text-amber-300">Stage 3 / 3</span>
    </div>
    <input id="svd-slider" type="range" min="0" max="3" step="0.05" value="3" class="w-full mb-3" oninput="updateSVDSim()" />
    <div id="svd-stage-title" class="text-xs font-semibold text-white mb-1"></div>
    <div id="svd-stage-desc" class="text-xs text-slate-300 mb-3"></div>
    <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-[11px] space-y-1 text-slate-300">
      <div><span class="text-cyan-400">A</span> = [[3, 1], [1, 3]]  ⇒  <span class="text-amber-300">AᵀA</span> = [[10, 6], [6, 10]]</div>
      <div><span class="text-emerald-400">Eigenvalues:</span> λ₁ = 16, λ₂ = 4  ⇒  <span class="text-white font-bold">σ₁ = 4, σ₂ = 2</span></div>
      <div><span class="text-cyan-400">U = V =</span> (1/√2) · [[1, 1], [1, −1]]</div>
    </div>
  `;
  updateSVDSim();
}

function updateSVDSim() {
  const val = parseFloat(document.getElementById('svd-slider')?.value || 0);
  const idx = Math.min(3, Math.floor(val + 0.01));
  document.getElementById('svd-stage-badge').textContent = `Stage ${val.toFixed(1)} / 3`;
  document.getElementById('svd-stage-title').textContent = SVD_STAGES[idx].title;
  document.getElementById('svd-stage-desc').textContent = SVD_STAGES[idx].desc;

  if (svdSphereGroup) {
    const rot1 = Math.min(1, val) * (-Math.PI / 4);
    const stretchT = Math.max(0, Math.min(1, val - 1));
    const rot2 = Math.max(0, Math.min(1, val - 2)) * (Math.PI / 4);
    svdSphereGroup.scale.set(1 + stretchT * 1.15, 1 + stretchT * 0.25, 1);
    svdSphereGroup.rotation.z = rot1 + rot2;
  }
}

function renderScene6Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-2">
      <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-400">PCA 2D → 1D Projection Lab</span>
      <span id="pca-pct" class="text-[11px] font-mono text-cyan-300">100% Projected</span>
    </div>
    <input id="pca-slider" type="range" min="0" max="1" step="0.02" value="1" class="w-full mb-3" oninput="updatePCASim()" />
    <div class="text-[11px] font-mono text-slate-300 mb-2">PC1 Eigenvector: <span class="text-cyan-300">v̂₁ = [0.4472, 0.8944]ᵀ</span> (λ₁ = 8.3334)</div>
    <table class="w-full text-left font-mono text-[11px] border-collapse">
      <thead><tr class="text-slate-400 border-b border-slate-800"><th class="py-1">Point</th><th>Centered</th><th>1D PC1 (Zᵢ)</th></tr></thead>
      <tbody>
        <tr class="border-b border-slate-800/50"><td class="py-1 text-white">(1, 2)</td><td class="text-slate-400">(-1.5, -3)</td><td class="text-emerald-300 font-bold">-3.354</td></tr>
        <tr class="border-b border-slate-800/50"><td class="py-1 text-white">(2, 4)</td><td class="text-slate-400">(-0.5, -1)</td><td class="text-emerald-300 font-bold">-1.118</td></tr>
        <tr class="border-b border-slate-800/50"><td class="py-1 text-white">(3, 6)</td><td class="text-slate-400">(+0.5, +1)</td><td class="text-emerald-300 font-bold">+1.118</td></tr>
        <tr><td class="py-1 text-white">(4, 8)</td><td class="text-slate-400">(+1.5, +3)</td><td class="text-emerald-300 font-bold">+3.354</td></tr>
      </tbody>
    </table>
  `;
  updatePCASim();
}

function updatePCASim() {
  const t = parseFloat(document.getElementById('pca-slider')?.value || 1);
  document.getElementById('pca-pct').textContent = `${Math.round(t * 100)}% Projected`;
  pcaPointMeshes.forEach(item => {
    item.mesh.position.lerpVectors(item.orig, item.proj, t);
  });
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
  else if (sIdx === 3) renderScene4Sim();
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
  const w = window.open('', 'GNEST305_MOD2_Presenter', 'width=520,height=420');
  if (!w) { showToast('Popup blocked by browser'); return; }
  state.presenterWin = w;
  const sc = SCENES[state.sceneIdx], bt = sc.beats[state.beatIdx];
  w.document.write(`<!DOCTYPE html><html><head><title>Presenter View — MOD2</title><style>body{background:#05080f;color:#e2e8f0;font-family:sans-serif;padding:24px;}h2{color:#06b6d4;}p{line-height:1.6;}.next{margin-top:20px;padding-top:12px;border-top:1px solid #1e293b;color:#f59e0b;font-size:13px;}.foot{position:fixed;bottom:12px;right:16px;font-family:monospace;font-size:11px;color:#94a3b8;}</style></head><body><h2 id="pw-title">Scene 0${sc.number}: ${sc.title} (${bt.title})</h2><p id="pw-notes">${bt.notes}</p><div class="next">NEXT: <span id="pw-next">—</span></div><div class="foot">Jane Rose NF,asst. prof CSE</div></body></html>`);
  w.document.close();
}

function nextBeat() {
  const sc = SCENES[state.sceneIdx];
  if (state.beatIdx < sc.beats.length - 1) goToSceneBeat(state.sceneIdx, state.beatIdx + 1, true);
  else if (state.sceneIdx < SCENES.length - 1) goToSceneBeat(state.sceneIdx + 1, 0, true);
  else { setPlaying(false); showToast('Module 2 Complete'); }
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
    content = 'GNEST305 AI & DS MOD2 — Narration Transcript\nJane Rose NF,asst. prof CSE\n\n' +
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
  a.download = `GNEST305_AI_DS_MOD2.${format}`;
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
  const [id, beatNum] = hash.split('-');
  const sIdx = SCENES.findIndex(s => s.id === id);
  if (sIdx !== -1) goToSceneBeat(sIdx, Math.max(0, (parseInt(beatNum, 10) || 1) - 1), false);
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
        const p = activeGroup.getObjectByName('pillars');
        if (p) p.rotation.y = t * 0.45;
      } else if (state.sceneIdx === 2) {
        const l = activeGroup.getObjectByName('matrixLattice');
        if (l) l.rotation.y = Math.sin(t * 0.5) * 0.35;
      } else if (state.sceneIdx === 4 && spectralGroup) {
        spectralGroup.rotation.y = Math.sin(t * 0.45) * 0.4;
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

  document.getElementById('quality-select').addEventListener('change', (e) => {
    if (!renderer) return;
    const map = { high: Math.min(window.devicePixelRatio, 2), med: 1.25, low: 0.85 };
    renderer.setPixelRatio(map[e.target.value] || 1);
    showToast(`Quality: ${e.target.value.toUpperCase()}`);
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
