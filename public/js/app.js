/* =========================================================================
   1. PRESENTATION CONTENT & NARRATIVE ARCHITECTURE (KTU GNEST305 MODULE 1)
   ========================================================================= */
const SCENES = [
  {
    id: 'paradigm',
    number: 1,
    title: 'The Learning Paradigm',
    shortDesc: 'Conventional vs. Machine Learning, Tom Mitchell’s (T, P, E) triad, and real-world applications.',
    camera: { pos: [0, 2.2, 11.5], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'Traditional vs. Machine Learning',
        duration: 16,
        heading: 'Inverting the Computational Paradigm',
        summary: 'Conventional programming requires humans to craft explicit rules. Machine Learning inverts this pipeline: we supply data and desired results, and the algorithm discovers the program.',
        highlights: [
          { label: 'Conventional', text: 'Data + Explicit Program → Result', color: 'amber' },
          { label: 'Machine Learning', text: 'Data + Results → Learned Model / Program', color: 'cyan' },
          { label: 'Why ML?', text: 'Excels where hand-coded rules fail: fraud, speech, vision, and recommendations.', color: 'emerald' }
        ],
        formula: 'Conventional: f(Data, Rules) → Output  |  ML: Learn(Data, Output) → Rules',
        narration: 'Welcome to G N E S T 305, Module One: Introduction to Artificial Intelligence and Data Science. In conventional programming, engineers write explicit rules to transform data into results. Machine Learning inverts this paradigm. By feeding historical data and known outcomes into an algorithm, the computer automatically discovers the underlying rules and adapts its behavior without being explicitly programmed.',
        notes: 'Emphasize the dual-pipeline visual on screen. Point out how traditional rule-based systems struggle with high-dimensional, noisy problems like spam filtering or medical imaging.'
      },
      {
        title: 'Tom Mitchell’s (T, P, E) Framework',
        duration: 15,
        heading: 'Task, Performance & Experience',
        summary: 'A computer program is said to learn from Experience (E) with respect to some class of Tasks (T) and Performance measure (P), if its performance on T improves with E.',
        highlights: [
          { label: 'Task (T)', text: 'Recognizing and classifying handwritten words from images.', color: 'cyan' },
          { label: 'Performance (P)', text: 'Percentage of words correctly classified (Accuracy).', color: 'emerald' },
          { label: 'Experience (E)', text: 'A labeled dataset of handwritten word images.', color: 'amber' }
        ],
        formula: 'Learn(E) ⇒ Performance P(T) improves as Experience E grows',
        narration: 'Formally, a machine learns from experience E with respect to a task T and performance measure P, if its performance on T improves as experience increases. Consider handwriting recognition: the task is classifying handwritten words, the performance measure is the percentage of words classified correctly, and the experience is a labeled dataset of handwritten images.',
        notes: 'This (T, P, E) definition is a frequent KTU Part A/B exam question. Always pair it with the Handwriting Recognition example.'
      },
      {
        title: 'Real-World Applications of ML',
        duration: 13,
        heading: 'From Spam Filters to Brain Scans',
        summary: 'By identifying subtle statistical patterns in massive datasets, Machine Learning powers critical systems across healthcare, finance, and consumer technology.',
        highlights: [
          { label: 'Healthcare', text: 'Tumor detection in brain MRI scans and disease diagnosis.', color: 'emerald' },
          { label: 'Finance', text: 'Real-time credit card fraud detection and revenue forecasting.', color: 'amber' },
          { label: 'Everyday AI', text: 'Email spam filtering, voice assistants, and product recommendations.', color: 'cyan' }
        ],
        formula: 'Study Problem → Train ML Algorithm → Evaluate → Analyze Errors → Launch',
        narration: 'Today, this iterative learning cycle—training, evaluating, and analyzing errors—powers tumor detection in brain scans, credit card fraud prevention, automatic text summarization, voice command recognition, and personalized recommendation engines.',
        notes: 'Transition smoothly into Scene 2 by asking: how do we categorize all these different learning systems?'
      }
    ]
  },
  {
    id: 'taxonomy',
    number: 2,
    title: 'Taxonomy & Challenges of ML',
    shortDesc: 'Supervised, Unsupervised, Semi-Supervised, Reinforcement Learning, and key ML challenges.',
    camera: { pos: [0, 3.2, 13.5], lookAt: [0, 0, 0] },
    beats: [
      {
        title: 'Supervised & Unsupervised Biomes',
        duration: 16,
        heading: 'Learning With and Without a Teacher',
        summary: 'Machine Learning systems are primarily categorized by the supervision they receive during training: labeled targets versus raw, unlabeled structure.',
        highlights: [
          { label: 'Supervised', text: 'Labeled data (X, y). Classification (discrete) & Regression (continuous).', color: 'cyan' },
          { label: 'Unsupervised', text: 'Unlabeled data (X). Clustering (K-Means), Anomaly Detection, PCA, Apriori.', color: 'emerald' }
        ],
        formula: 'Supervised: f(X) → y   |   Unsupervised: Discover Structure(X)',
        narration: 'Machine Learning systems divide into four distinct ecosystems. In Supervised Learning, models train on labeled data to perform classification, like spam detection, or regression, like predicting house prices. In Unsupervised Learning, there is no teacher; algorithms uncover hidden structure through clustering, anomaly detection, dimensionality reduction like PCA, and association rules.',
        notes: 'Point to the Cyan (Supervised) and Emerald (Unsupervised) orbital biomes in the 3D scene.'
      },
      {
        title: 'Semi-Supervised & Reinforcement Learning',
        duration: 15,
        heading: 'Hybrid Supervision & Reward Loops',
        summary: 'When labeling is expensive, Semi-Supervised Learning blends few labels with vast unlabeled data. Reinforcement Learning trains an Agent through rewards and penalties.',
        highlights: [
          { label: 'Semi-Supervised', text: 'Small labeled set + large unlabeled pool (e.g., medical imaging).', color: 'amber' },
          { label: 'Reinforcement (RL)', text: 'Agent takes Action in Environment → receives State & Reward.', color: 'cyan' }
        ],
        formula: 'RL Objective: Maximize Cumulative Reward  Σ γᵗ Rₜ',
        narration: 'Semi-Supervised Learning bridges the two worlds, combining a small set of expensive labels with massive unlabeled datasets. Meanwhile, Reinforcement Learning places an agent inside an environment. Through trial, error, and feedback signals of rewards and penalties, the agent learns a policy that maximizes cumulative reward over time—just like a robot learning to walk.',
        notes: 'Highlight the pulsing Agent-Environment-Reward loop in the 3D scene.'
      },
      {
        title: 'Learning Modes & Core Challenges',
        duration: 16,
        heading: 'Generalization, Bias & Complexity',
        summary: 'Models train in Batch (offline) or Online (incremental) modes, and generalize via Instance-based memorization or Model-based parameters. Balancing fit is the central challenge.',
        highlights: [
          { label: 'Overfitting', text: 'Memorizes training noise; low train error, poor test generalization. Fix: L1/L2, Dropout, more data.', color: 'amber' },
          { label: 'Underfitting', text: 'Too simple to capture patterns; high error on both train and test.', color: 'cyan' },
          { label: 'Other Challenges', text: 'Data quality, feature engineering, scalability, interpretability, bias & fairness.', color: 'emerald' }
        ],
        formula: 'Generalization = Balancing Bias (Underfitting) vs. Variance (Overfitting)',
        narration: 'Beyond supervision, systems differ in batch versus online updates, and instance-based versus model-based generalization. Yet every practitioner faces core challenges: data quality, interpretability of black-box models, algorithmic bias, and the delicate balance between underfitting—a model too simple—and overfitting, where a model memorizes training noise and fails on unseen data.',
        notes: 'Remind students of Overfitting fixes: Regularization (L1/L2), Dropout, simplifying the model, and data augmentation.'
      }
    ]
  },
  {
    id: 'regression',
    number: 3,
    title: 'Regression, Sigmoid & Confusion Matrix',
    shortDesc: 'Linear Regression, Logistic Sigmoid classifier, and interactive Confusion Matrix Lab (Q22 & Q23).',
    camera: { pos: [3.5, 3.2, 10.5], lookAt: [0, 0.2, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Linear Regression & Metrics',
        duration: 15,
        heading: 'Predicting Continuous Quantities',
        summary: 'Linear regression fits a straight line to continuous targets—for example, predicting House Price = 200 × Size (sq.ft), yielding $350,000 for a 1750 sq.ft home.',
        highlights: [
          { label: 'Equation', text: 'Price = 200 × Size  →  1750 sq.ft predicts $350,000', color: 'cyan' },
          { label: 'Metrics', text: 'MAE, MSE, RMSE, MAPE, and Coefficient of Determination (R²).', color: 'emerald' }
        ],
        formula: 'ŷ = w·x + b   |   MSE = (1/n) Σ (yᵢ − ŷᵢ)²',
        narration: 'Let us examine supervised models mathematically. Linear Regression predicts continuous values by fitting a straight line through data. If a model learns that house price equals two hundred times square footage, a seventeen-hundred-fifty square foot house is predicted at three hundred fifty thousand dollars. We evaluate regression using MAE, MSE, RMSE, and R-squared.',
        notes: 'Encourage students to test the interactive Sigmoid and Confusion Matrix labs on the right panel.'
      },
      {
        title: 'Logistic Regression & Sigmoid',
        duration: 16,
        heading: 'Mapping Numbers to Probabilities',
        summary: 'Despite its name, Logistic Regression is a binary classification algorithm. It passes a linear combination z through the Sigmoid function to squash outputs between 0 and 1.',
        highlights: [
          { label: 'Sigmoid σ(z)', text: 'Converts any real number z into a probability in (0, 1).', color: 'amber' },
          { label: 'Decision Rule', text: 'If σ(z) ≥ 0.5 predict Class 1; else predict Class 0.', color: 'cyan' },
          { label: 'Loss Function', text: 'Log-Loss (Binary Cross-Entropy) optimized via Gradient Descent.', color: 'emerald' }
        ],
        formula: 'σ(z) = 1 / (1 + e⁻ᶻ),   z = w₁x₁ + ... + wₙxₙ + b',
        narration: 'To classify discrete outcomes like spam versus not spam, we use Logistic Regression. It computes a weighted sum z and passes it through the Sigmoid function, smoothly compressing any real number into a probability between zero and one. Applying a threshold—typically zero point five—turns that probability into a decisive class label. Try adjusting z in the interactive lab.',
        notes: 'Point out the 3D Sigmoid curve morphing in the scene and let students slide z and threshold.'
      },
      {
        title: 'Confusion Matrix & Evaluation Lab',
        duration: 16,
        heading: 'Measuring Classification Performance',
        summary: 'A Confusion Matrix compares predicted labels against actual labels across TP, FP, FN, and TN—revealing accuracy, precision, recall, and F1-score.',
        highlights: [
          { label: '800-Patient Study', text: 'TP=45, FP=15, FN=10, TN=730 → Acc: 96.88%, F1: 78.21%', color: 'emerald' },
          { label: 'Q22 (500 People)', text: 'TP=60, FP=20, FN=15, TN=405 → Acc: 93.00%, F1: 77.42%', color: 'cyan' },
          { label: 'Q23 (2000 Biopsies)', text: 'TP=85, FP=15, FN=50, TN=1850 → Acc: 96.75%, F1: 72.22%', color: 'amber' }
        ],
        formula: 'Precision = TP/(TP+FP)  |  Recall = TP/(TP+FN)  |  F1 = 2PR/(P+R)',
        narration: 'Evaluating a classifier requires more than accuracy alone, especially on imbalanced medical datasets. The Confusion Matrix separates True Positives, False Positives, False Negatives, and True Negatives. In our eight-hundred-patient rare disease study, accuracy reaches ninety-six point eight-eight percent, while precision is seventy-five percent and recall is eighty-one point eight-two percent. Explore presets Q22 and Q23 in the lab.',
        notes: 'Switch between the 800-patient study, Q22, and Q23 presets in the Confusion Matrix Lab on the right.'
      }
    ]
  },
  {
    id: 'kmeans',
    number: 4,
    title: 'Unsupervised K-Means Clustering Lab',
    shortDesc: 'Iterative Euclidean clustering with live 3D centroid tethers and Module 1 presets (Q21, Q24, Q25).',
    camera: { pos: [0, 4.5, 11], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'The K-Means Algorithm',
        duration: 16,
        heading: 'Grouping Unlabeled Space',
        summary: 'K-Means partitions data into K clusters by minimizing the Euclidean distance between each data point and its assigned cluster centroid.',
        highlights: [
          { label: 'Step 1 & 2', text: 'Choose K and initialize K centroids; assign points to nearest centroid.', color: 'cyan' },
          { label: 'Step 3 & 4', text: 'Recompute centroids as cluster means; repeat until convergence.', color: 'emerald' },
          { label: 'Limitations', text: 'Must specify K in advance; sensitive to initial centroids and outliers.', color: 'amber' }
        ],
        formula: 'd(p, c) = √( (x₁ − x₂)² + (y₁ − y₂)² )',
        narration: 'In Unsupervised Learning, K-Means Clustering groups unlabeled points into K distinct clusters. First, we place K initial centroids. Next, we assign every point to its nearest centroid using Euclidean distance. Then, we move each centroid to the arithmetic mean of its assigned points. Repeating these steps until assignments stabilize reveals the hidden structure of the data.',
        notes: 'Use the Step Forward button in the K-Means Lab to animate the 3D centroid tethers live.'
      },
      {
        title: 'Worked Numericals: Mod 1, Q21, Q24 & Q25',
        duration: 16,
        heading: 'Convergence in Action',
        summary: 'Step through the 5-point Module 1 example A(1,1) through E(6,5) converging to C1(1.5, 1.0) and C2(5.0, 4.0), plus exam problems Q21, Q24, and Customer Segmentation Q25.',
        highlights: [
          { label: '5-Point Example', text: 'C1: {A, B} → (1.5, 1.0)  |  C2: {C, D, E} → (5.0, 4.0)', color: 'cyan' },
          { label: 'Q21 (P1–P6)', text: 'C1: {P1(2,10)}  |  C2: {P2..P6} → (5.6, 5.2)', color: 'emerald' },
          { label: 'Q25 (Customers)', text: 'C1: (2, 490)  |  C2: (9, 1016.67)', color: 'amber' }
        ],
        formula: 'New Centroid = ( (1/|S|) Σ xᵢ , (1/|S|) Σ yᵢ )',
        narration: 'Watch the five-point Module One example converge in real time. Starting at A and E, points A and B group into Cluster One with a new centroid at one point five, one point zero, while C, D, and E form Cluster Two centered at five point zero, four point zero. Use the lab panel to step through exam questions twenty-one, twenty-four, and twenty-five.',
        notes: 'Demonstrate Q25 Customer Segmentation to show how K-Means handles different feature scales.'
      }
    ]
  },
  {
    id: 'ann',
    number: 5,
    title: 'Artificial Neural Networks & Activations',
    shortDesc: 'Feedforward 3D neural architecture, Shallow vs. Deep networks, and Activation Function Explorer (Q37).',
    camera: { pos: [0, 1.8, 12], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Architecture & Feedforward Flow',
        duration: 16,
        heading: 'Inspired by Biological Neurons',
        summary: 'An Artificial Neural Network processes inputs through weighted connections, biases, summation units, and non-linear activation functions across Input, Hidden, and Output layers.',
        highlights: [
          { label: 'Weights & Bias', text: 'Weights scale feature importance; bias shifts the activation threshold.', color: 'cyan' },
          { label: 'Feedforward', text: 'Signals flow strictly forward: Input → Hidden Layer(s) → Output.', color: 'emerald' },
          { label: 'Shallow vs. Deep', text: 'SNN has 1 hidden layer; DNN has 2+ hidden layers for complex patterns.', color: 'amber' }
        ],
        formula: 'z⁽ˡ⁾ = W⁽ˡ⁾·a⁽ˡ⁻¹⁾ + b⁽ˡ⁾   ⇒   a⁽ˡ⁾ = f(z⁽ˡ⁾)',
        narration: 'Chapter Two introduces Artificial Neural Networks—mathematical models inspired by the human brain. Raw features enter the input layer, travel along weighted synapses, and sum with a bias inside hidden neurons. A non-linear activation function decides whether each neuron fires. While shallow networks use a single hidden layer, deep neural networks stack many layers to master vision and language.',
        notes: 'Watch the glowing pulses travel from Input -> Hidden -> Output in the 3D network.'
      },
      {
        title: 'Activation Functions & Q37 Explorer',
        duration: 16,
        heading: 'Introducing Non-Linearity',
        summary: 'Without non-linear activations, even a deep network collapses into a linear model. Explore Sigmoid, Tanh, ReLU, Leaky ReLU, Softmax, Swish, and Step functions.',
        highlights: [
          { label: 'ReLU & Dying ReLU', text: 'f(x)=max(0,x) mitigates vanishing gradients; Leaky ReLU fixes dead neurons.', color: 'cyan' },
          { label: 'Softmax & Sigmoid', text: 'Sigmoid for binary (spam); Softmax for multi-class probability distributions.', color: 'emerald' },
          { label: 'Q37: x = [-1, 0, 1, 2]', text: 'Sigmoid: [0.269, 0.5, 0.731, 0.881] | ReLU: [0, 0, 1, 2]', color: 'amber' }
        ],
        formula: 'ReLU(x) = max(0, x)   |   Softmax(xᵢ) = eˣⁱ / Σ eˣʲ',
        narration: 'Activation functions give neural networks their expressive power. Sigmoid squashes values between zero and one for binary tasks; Tanh centers them between minus one and one; ReLU accelerates deep training by passing positive values unchanged; and Softmax turns output logits into multi-class probabilities. Switch functions in the explorer to inspect Q37 outputs.',
        notes: 'Point out Q36 (Dying ReLU problem) and Q38 (Sigmoid for spam classification).'
      }
    ]
  },
  {
    id: 'perceptron',
    number: 6,
    title: 'Perceptron, UAT & Backpropagation',
    shortDesc: 'Single-Layer Perceptron hyperplane, AND/OR/XOR gates, Universal Approximation, and Backpropagation.',
    camera: { pos: [2.8, 2.5, 11], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Single-Layer Perceptron & Logic Gates',
        duration: 16,
        heading: 'Linearly Separable Boundaries',
        summary: 'The Perceptron computes a weighted sum and applies a step threshold. It solves linearly separable problems like AND and OR, but fails on non-linear XOR.',
        highlights: [
          { label: 'Update Rule', text: 'wᵢ ← wᵢ + η(t − y)xᵢ   |   b ← b + η(t − y)', color: 'cyan' },
          { label: 'Linear Separability', text: 'AND & OR can be split by a single line; XOR cannot.', color: 'amber' },
          { label: 'Q40 Check', text: 'x=[2,-1], w=[0.6,-0.3], b=-0.2 → net = 1.3 ≥ 0 → Class 1', color: 'emerald' }
        ],
        formula: 'net = w₁x₁ + w₂x₂ + b   |   y = 1 if net ≥ 0 else 0',
        narration: 'The Single-Layer Perceptron is the earliest neural binary classifier. Whenever it misclassifies a training sample, it nudges its weights and bias in proportion to the error. It reliably converges for linearly separable gates like AND and OR, yet fundamentally fails on XOR because no single straight line can separate XOR’s outputs. Step through AND, OR, and Q40 in the simulator.',
        notes: 'Toggle between AND, OR, and XOR in the simulator to watch the 3D hyperplane attempt to separate the points.'
      },
      {
        title: 'UAT, MLP & Backpropagation',
        duration: 16,
        heading: 'Overcoming Linearity & Vanishing Gradients',
        summary: 'Multi-Layer Perceptrons (MLPs) use hidden layers and Backpropagation to solve non-linear problems. The Universal Approximation Theorem proves their theoretical power.',
        highlights: [
          { label: 'UAT', text: 'A single hidden layer with non-linear activations can approximate any continuous function.', color: 'cyan' },
          { label: 'Backpropagation', text: 'Propagates output error backward via the Chain Rule to update weights.', color: 'emerald' },
          { label: 'DNN Stability', text: 'ReLU, Batch Normalization & Residual links combat Vanishing Gradients; Dropout prevents overfitting.', color: 'amber' }
        ],
        formula: 'w_new = w_old − η · (∂Loss / ∂w)',
        narration: 'To solve non-linear problems like XOR, we stack hidden layers into a Multi-Layer Perceptron trained via Backpropagation and Gradient Descent. The Universal Approximation Theorem proves that a single sufficiently wide hidden layer can approximate any continuous function. In deep networks, we pair ReLU with Batch Normalization to prevent vanishing gradients, and Dropout to prevent overfitting.',
        notes: 'Highlight the distinction between Dropout (regularization/generalization) and Batch Normalization (training stability/speed).'
      }
    ]
  },
  {
    id: 'solutions',
    number: 7,
    title: 'Module 1 Question Bank & Solved Vault',
    shortDesc: 'Complete searchable, filterable worked solutions for KTU GNEST305 Module 1 exam questions.',
    camera: { pos: [0, 2.0, 12.5], lookAt: [0, 0, 0] },
    hasSim: true,
    beats: [
      {
        title: 'Exam Readiness & Solved Vault',
        duration: 14,
        heading: 'Mastering GNEST305 Module 1',
        summary: 'Review all high-frequency KTU Module 1 conceptual answers and step-by-step numerical solutions—from Confusion Matrices and K-Means to Perceptrons and Activations.',
        highlights: [
          { label: 'Numericals', text: 'Confusion Matrix (Q22, Q23), K-Means (Q21, Q24, Q25), Perceptron (Q10, Q39, Q40), Activations (Q37).', color: 'cyan' },
          { label: 'Classifications', text: 'Learning Types (Q26) & Classification vs. Regression (Q27).', color: 'emerald' },
          { label: 'Core Theory', text: 'ML vs. Traditional, Overfitting, SLP vs. MLP, UAT, Vanishing Gradients.', color: 'amber' }
        ],
        formula: 'KTU GNEST305 · Module 1 Complete · Ready for Assessment',
        narration: 'We conclude our journey through Module One with the interactive Solved Question Bank Vault. Filter by numericals or theory on the right panel to review every worked solution—including Confusion Matrices, K-Means iterations, Perceptron epochs, and Activation calculations. Thank you for exploring Artificial Intelligence and Data Science.',
        notes: 'Invite students to browse the Question Bank Vault on the right or export the full transcript for revision.'
      }
    ]
  }
];

/* =========================================================================
   2. GLOBAL STATE & TIMELINE ENGINE
   ========================================================================= */
const state = {
  sceneIdx: 0,
  beatIdx: 0,
  mode: 'documentary', // documentary | exploration | presenter
  isPlaying: false,
  autoPlay: true,
  speed: 1.0,
  voiceEnabled: true,
  ambienceEnabled: true,
  sfxEnabled: true,
  subtitlesEnabled: true,
  muted: false,
  volume: 0.8,
  beatElapsed: 0,
  totalPresentationSeconds: 0,
  presenterElapsed: 0,
  started: false,
  hudTimeout: null
};

// Flatten beats for timeline math & transcript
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
   3. WEB AUDIO API PROCEDURAL SOUND DESIGN + SPEECHSYNTHESIS DUCKING
   ========================================================================= */
const audioEngine = {
  ctx: null,
  masterGain: null,
  ambienceGain: null,
  sfxGain: null,
  osc1: null,
  osc2: null,
  isSpeaking: false,

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = state.volume;
      this.masterGain.connect(this.ctx.destination);

      // Procedural Ambient Pad (warm obsidian drone)
      this.ambienceGain = this.ctx.createGain();
      this.ambienceGain.gain.value = state.ambienceEnabled ? 0.09 : 0.0;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;
      this.ambienceGain.connect(filter);
      filter.connect(this.masterGain);

      this.osc1 = this.ctx.createOscillator();
      this.osc1.type = 'sine';
      this.osc1.frequency.value = 55; // A1

      this.osc2 = this.ctx.createOscillator();
      this.osc2.type = 'triangle';
      this.osc2.frequency.value = 82.41; // E2

      this.osc1.connect(this.ambienceGain);
      this.osc2.connect(this.ambienceGain);
      this.osc1.start();
      this.osc2.start();

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.25;
      this.sfxGain.connect(this.masterGain);
    } catch (e) {
      console.warn('Web Audio unavailable:', e);
    }
  },

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  },

  setMasterVolume(val) {
    if (!this.masterGain) return;
    const target = state.muted ? 0 : val;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
  },

  updateAmbienceDucking(duck) {
    if (!this.ambienceGain || !this.ctx) return;
    const base = state.ambienceEnabled ? (duck ? 0.025 : 0.09) : 0.0;
    this.ambienceGain.gain.setTargetAtTime(base, this.ctx.currentTime, 0.25);
  },

  playChime(freq = 523.25) {
    if (!this.ctx || !state.sfxEnabled || state.muted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.35);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.7);
    } catch (e) {}
  }
};

const narrator = {
  utterance: null,
  stop() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    audioEngine.isSpeaking = false;
    audioEngine.updateAmbienceDucking(false);
  },
  speak(text, onEnd) {
    this.stop();
    if (!state.voiceEnabled || state.muted || !('speechSynthesis' in window)) {
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = state.speed;
      u.pitch = 1.0;
      u.volume = state.volume;
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(v => /en(-|_)(US|GB|IN)/i.test(v.lang) && /Natural|Google|Samantha|Daniel|Microsoft/i.test(v.name))
                     || voices.find(v => /^en/i.test(v.lang));
      if (preferred) u.voice = preferred;
      u.onstart = () => {
        audioEngine.isSpeaking = true;
        audioEngine.updateAmbienceDucking(true);
      };
      u.onend = () => {
        audioEngine.isSpeaking = false;
        audioEngine.updateAmbienceDucking(false);
        if (onEnd) onEnd();
      };
      u.onerror = () => {
        audioEngine.isSpeaking = false;
        audioEngine.updateAmbienceDucking(false);
      };
      this.utterance = u;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
};

/* =========================================================================
   4. THREE.JS & CUSTOM GLSL SHADER CINEMATIC GRAPHICS ENGINE
   ========================================================================= */
let renderer, threeScene, camera, bgUniforms;
let sceneGroups = [];
let cameraTargetPos = new THREE.Vector3(0, 2.2, 11.5);
let cameraTargetLook = new THREE.Vector3(0, 0, 0);
let currentLook = new THREE.Vector3(0, 0, 0);
let mouseNorm = { x: 0, y: 0 };
let isDragging = false, prevPointer = { x: 0, y: 0 };
let orbitOffset = { theta: 0, phi: 0 };

// Dynamic references for interactive 3D scenes
let sigmoidMesh, regressionLineObj;
let kmeans3D = { points: [], centroids: [], lines: [], group: null };
let annPulses = [];
let perceptronPlane, perceptronPointsGroup;
let monumentGroup;

function initThree() {
  const canvas = document.getElementById('webgl-canvas');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  threeScene = new THREE.Scene();
  threeScene.fog = new THREE.FogExp2(0x05080f, 0.028);

  camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 2.2, 11.5);

  // Lighting
  const ambient = new THREE.AmbientLight(0x94a3b8, 0.55);
  threeScene.add(ambient);
  const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
  keyLight.position.set(8, 12, 10);
  threeScene.add(keyLight);
  const rimLight = new THREE.PointLight(0xf59e0b, 1.8, 30);
  rimLight.position.set(-8, 4, -6);
  threeScene.add(rimLight);
  const fillLight = new THREE.PointLight(0x10b981, 1.2, 25);
  fillLight.position.set(6, -4, 6);
  threeScene.add(fillLight);

  // Custom GLSL Shader Backdrop (Volumetric Data-Wave Starfield)
  bgUniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uAccent: { value: new THREE.Color(0x06b6d4) }
  };
  const bgGeo = new THREE.PlaneGeometry(140, 80, 64, 64);
  const bgMat = new THREE.ShaderMaterial({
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
        float wave = sin(pos.x * 0.14 + uTime * 0.45) * cos(pos.y * 0.14 + uTime * 0.35) * 1.4;
        pos.z += wave + (uMouse.x * 0.6);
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
        vec2 grid = abs(fract(vUv * 28.0 - 0.5) - 0.5) / fwidth(vUv * 28.0);
        float line = 1.0 - min(min(grid.x, grid.y), 1.0);
        float radial = smoothstep(0.85, 0.15, length(vUv - 0.5));
        vec3 col = mix(vec3(0.02, 0.04, 0.08), uAccent, line * 0.22 * radial + max(0.0, vElev) * 0.04);
        gl_FragColor = vec4(col, 0.55 * radial);
      }
    `
  });
  const bgMesh = new THREE.Mesh(bgGeo, bgMat);
  bgMesh.position.set(0, -4, -22);
  bgMesh.rotation.x = -0.35;
  threeScene.add(bgMesh);

  // Floating Ambient Starfield Particles
  const pCount = 450;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 45;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 35 - 5;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.08, transparent: true, opacity: 0.5 });
  threeScene.add(new THREE.Points(pGeo, pMat));

  // Build all 7 procedural 3D scene environments
  sceneGroups = [
    buildScene1Paradigm(),
    buildScene2Taxonomy(),
    buildScene3RegressionSigmoid(),
    buildScene4KMeans(),
    buildScene5ANN(),
    buildScene6Perceptron(),
    buildScene7Monument()
  ];

  sceneGroups.forEach((g, idx) => {
    g.visible = idx === 0;
    threeScene.add(g);
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Pointer drag to orbit camera smoothly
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

// Scene 1: Dual Pipeline + (T, P, E) Crystal Triad
function buildScene1Paradigm() {
  const g = new THREE.Group();
  const matAmber = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.7, emissive: 0x78350f, emissiveIntensity: 0.35 });
  const matCyan = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.2, metalness: 0.7, emissive: 0x083344, emissiveIntensity: 0.45 });
  const matEmerald = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.25, metalness: 0.6, emissive: 0x064e3b, emissiveIntensity: 0.4 });

  // Top Pipeline (Conventional)
  const pipe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 7.5, 16), matAmber);
  pipe1.rotation.z = Math.PI / 2;
  pipe1.position.set(1.2, 1.5, 0);
  g.add(pipe1);

  // Bottom Pipeline (Machine Learning)
  const pipe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 7.5, 16), matCyan);
  pipe2.rotation.z = Math.PI / 2;
  pipe2.position.set(1.2, -1.2, 0);
  g.add(pipe2);

  // Nodes along pipelines
  [-2.2, 1.2, 4.6].forEach((x, i) => {
    const n1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), matAmber);
    n1.position.set(x, 1.5, 0);
    g.add(n1);
    const n2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.55), i === 2 ? matEmerald : matCyan);
    n2.position.set(x, -1.2, 0);
    g.add(n2);
  });

  // Orbiting (T, P, E) Crystal Triad
  const triad = new THREE.Group();
  triad.name = 'triad';
  triad.position.set(1.2, 0.15, 0);
  [0, 1, 2].forEach((i) => {
    const angle = (i * Math.PI * 2) / 3;
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42),
      i === 0 ? matCyan : i === 1 ? matEmerald : matAmber
    );
    crystal.position.set(Math.cos(angle) * 2.4, Math.sin(angle) * 0.6, Math.sin(angle) * 2.4);
    triad.add(crystal);
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.02, 12, 64), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 }));
  ring.rotation.x = Math.PI / 2.2;
  triad.add(ring);
  g.add(triad);
  return g;
}

// Scene 2: Four Orbital ML Biomes
function buildScene2Taxonomy() {
  const g = new THREE.Group();
  const colors = [0x06b6d4, 0x10b981, 0xf59e0b, 0x8b5cf6];
  const positions = [[-2.6, 1.4, 0], [2.8, 1.4, 0], [-2.6, -1.6, 0], [2.8, -1.6, 0]];
  positions.forEach((pos, idx) => {
    const cluster = new THREE.Group();
    cluster.position.set(pos[0] + 0.8, pos[1], pos[2]);
    const core = new THREE.Mesh(
      idx === 3 ? new THREE.TorusKnotGeometry(0.55, 0.16, 64, 12) : new THREE.IcosahedronGeometry(0.65, 1),
      new THREE.MeshStandardMaterial({ color: colors[idx], wireframe: idx === 1, roughness: 0.25, metalness: 0.6 })
    );
    cluster.add(core);
    for (let k = 0; k < 8; k++) {
      const sat = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), new THREE.MeshStandardMaterial({ color: colors[idx], emissive: colors[idx], emissiveIntensity: 0.4 }));
      const a = (k / 8) * Math.PI * 2;
      sat.position.set(Math.cos(a) * 1.25, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.25);
      cluster.add(sat);
    }
    cluster.name = 'biome_' + idx;
    g.add(cluster);
  });
  return g;
}

// Scene 3: Regression Plane + Morphing 3D Sigmoid Surface
function buildScene3RegressionSigmoid() {
  const g = new THREE.Group();
  // Axes grid
  const grid = new THREE.GridHelper(8, 12, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.8, 0);
  g.add(grid);

  // Sigmoid 3D ribbon
  const sigGeo = new THREE.PlaneGeometry(6.5, 2.2, 48, 8);
  const posAttr = sigGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = (1 / (1 + Math.exp(-x * 1.1))) * 3.0 - 1.5;
    posAttr.setY(i, y);
  }
  sigGeo.computeVertexNormals();
  sigmoidMesh = new THREE.Mesh(sigGeo, new THREE.MeshStandardMaterial({
    color: 0x06b6d4, side: THREE.DoubleSide, wireframe: false, roughness: 0.3, metalness: 0.5, transparent: true, opacity: 0.72
  }));
  g.add(sigmoidMesh);

  // Scatter points
  const pts = [[-2.5, -1.2], [-1.5, -0.7], [-0.5, -0.1], [0.5, 0.5], [1.5, 1.0], [2.5, 1.4]];
  pts.forEach(([x, y]) => {
    const sp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.4 }));
    sp.position.set(x, y, 0.4);
    g.add(sp);
  });

  // Regression Line
  const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-3, -1.4, 0.4), new THREE.Vector3(3, 1.6, 0.4)]);
  regressionLineObj = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x10b981 }));
  g.add(regressionLineObj);
  return g;
}

// Scene 4: K-Means 3D Spatial Clustering
function buildScene4KMeans() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(10, 10, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.5, 0);
  g.add(grid);
  kmeans3D.group = new THREE.Group();
  g.add(kmeans3D.group);
  return g;
}

// Scene 5: Multi-Layer 3D Neural Network
function buildScene5ANN() {
  const g = new THREE.Group();
  const layers = [3, 5, 4, 2];
  const layerX = [-3.6, -1.2, 1.2, 3.6];
  const nodes = [];
  const matNode = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.2, metalness: 0.7, emissive: 0x0e7490, emissiveIntensity: 0.45 });
  const lineMat = new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.45 });

  layers.forEach((count, lIdx) => {
    const col = [];
    for (let i = 0; i < count; i++) {
      const y = (i - (count - 1) / 2) * 1.15;
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), matNode);
      mesh.position.set(layerX[lIdx], y, 0);
      g.add(mesh);
      col.push(mesh.position.clone());
    }
    nodes.push(col);
  });

  annPulses = [];
  for (let l = 0; l < nodes.length - 1; l++) {
    nodes[l].forEach(pA => {
      nodes[l + 1].forEach(pB => {
        const lg = new THREE.BufferGeometry().setFromPoints([pA, pB]);
        g.add(new THREE.Line(lg, lineMat));
        if (Math.random() < 0.35) {
          const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
          g.add(pulse);
          annPulses.push({ mesh: pulse, from: pA, to: pB, t: Math.random(), speed: 0.3 + Math.random() * 0.4 });
        }
      });
    });
  }
  return g;
}

// Scene 6: Perceptron 3D Decision Hyperplane
function buildScene6Perceptron() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(8, 8, 0x1e293b, 0x0f172a);
  grid.position.set(0, -1.6, 0);
  g.add(grid);

  perceptronPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 3.8),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  );
  g.add(perceptronPlane);

  perceptronPointsGroup = new THREE.Group();
  g.add(perceptronPointsGroup);
  return g;
}

// Scene 7: Architectural Data Monument
function buildScene7Monument() {
  const g = new THREE.Group();
  monumentGroup = new THREE.Group();
  const mat1 = new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.45 });
  const mat2 = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.8 });
  const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), mat1);
  const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), mat2);
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.03, 12, 64), new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.5 }));
  ring1.rotation.x = Math.PI / 3;
  monumentGroup.add(outer, inner, ring1);
  g.add(monumentGroup);
  return g;
}

/* =========================================================================
   5. INTERACTIVE SIMULATIONS (SIGMOID, CONFUSION MATRIX, K-MEANS, ANN, PERCEPTRON, VAULT)
   ========================================================================= */
// --- Scene 3: Sigmoid + Confusion Matrix Lab ---
const CM_PRESETS = {
  mod1: { label: 'Mod 1 (800 Patients)', tp: 45, fp: 15, fn: 10, tn: 730 },
  q22:  { label: 'Q22 (500 Screening)', tp: 60, fp: 20, fn: 15, tn: 405 },
  q23:  { label: 'Q23 (2000 Cancer)',   tp: 85, fp: 15, fn: 50, tn: 1850 }
};

function renderScene3Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-3">
      <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-400">Interactive Lab · Scene 03</span>
      <div class="flex gap-1 text-[11px]">
        <button onclick="switchS3Tab('sigmoid')" id="s3-tab-sig" class="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 font-medium">Sigmoid</button>
        <button onclick="switchS3Tab('cm')" id="s3-tab-cm" class="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white">Confusion Matrix</button>
      </div>
    </div>

    <div id="s3-sigmoid-view" class="space-y-3">
      <div class="text-xs text-slate-300">Adjust linear input <span class="font-mono text-cyan-300">z = w·x + b</span> and classification threshold:</div>
      <div>
        <div class="flex justify-between text-xs font-mono mb-1"><span>z value</span><span id="sig-z-val" class="text-cyan-300">0.00</span></div>
        <input id="sig-z-slider" type="range" min="-6" max="6" step="0.1" value="0" class="w-full" oninput="updateSigmoidSim()" />
      </div>
      <div>
        <div class="flex justify-between text-xs font-mono mb-1"><span>Threshold</span><span id="sig-t-val" class="text-amber-300">0.50</span></div>
        <input id="sig-t-slider" type="range" min="0.1" max="0.9" step="0.05" value="0.5" class="w-full" oninput="updateSigmoidSim()" />
      </div>
      <div class="grid grid-cols-2 gap-2 pt-1">
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Probability σ(z)</div>
          <div id="sig-prob-out" class="text-xl font-mono font-bold text-cyan-300">0.500</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Predicted Class</div>
          <div id="sig-class-out" class="text-xl font-mono font-bold text-emerald-400">1 (Pos)</div>
        </div>
      </div>
    </div>

    <div id="s3-cm-view" class="hidden space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(CM_PRESETS).map(([k, v]) => `
          <button onclick="loadCMPreset('${k}')" class="px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-cyan-500/20 border border-slate-700 text-[11px] font-mono text-slate-200">${v.label}</button>
        `).join('')}
      </div>
      <div class="grid grid-cols-2 gap-2 text-xs font-mono">
        <label class="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
          <span class="block text-[10px] text-emerald-300">TP (True Pos)</span>
          <input id="cm-tp" type="number" value="45" min="0" oninput="calcCM()" class="w-full bg-transparent text-white font-bold text-sm focus:outline-none" />
        </label>
        <label class="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
          <span class="block text-[10px] text-amber-300">FP (False Pos)</span>
          <input id="cm-fp" type="number" value="15" min="0" oninput="calcCM()" class="w-full bg-transparent text-white font-bold text-sm focus:outline-none" />
        </label>
        <label class="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30">
          <span class="block text-[10px] text-rose-300">FN (False Neg)</span>
          <input id="cm-fn" type="number" value="10" min="0" oninput="calcCM()" class="w-full bg-transparent text-white font-bold text-sm focus:outline-none" />
        </label>
        <label class="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
          <span class="block text-[10px] text-cyan-300">TN (True Neg)</span>
          <input id="cm-tn" type="number" value="730" min="0" oninput="calcCM()" class="w-full bg-transparent text-white font-bold text-sm focus:outline-none" />
        </label>
      </div>
      <div class="grid grid-cols-2 gap-2 text-center font-mono">
        <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-[10px] text-slate-400">ACCURACY</div>
          <div id="cm-acc" class="text-base font-bold text-white">96.88%</div>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-[10px] text-slate-400">PRECISION</div>
          <div id="cm-prec" class="text-base font-bold text-cyan-300">75.00%</div>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-[10px] text-slate-400">RECALL</div>
          <div id="cm-rec" class="text-base font-bold text-emerald-300">81.82%</div>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-[10px] text-slate-400">F1 SCORE</div>
          <div id="cm-f1" class="text-base font-bold text-amber-300">78.21%</div>
        </div>
      </div>
    </div>
  `;
  updateSigmoidSim();
  calcCM();
}

function switchS3Tab(tab) {
  document.getElementById('s3-sigmoid-view').classList.toggle('hidden', tab !== 'sigmoid');
  document.getElementById('s3-cm-view').classList.toggle('hidden', tab !== 'cm');
  document.getElementById('s3-tab-sig').className = tab === 'sigmoid' ? 'px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 font-medium' : 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white';
  document.getElementById('s3-tab-cm').className = tab === 'cm' ? 'px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 font-medium' : 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white';
}

function updateSigmoidSim() {
  const z = parseFloat(document.getElementById('sig-z-slider')?.value || 0);
  const t = parseFloat(document.getElementById('sig-t-slider')?.value || 0.5);
  const p = 1 / (1 + Math.exp(-z));
  const cls = p >= t ? '1 (Pos)' : '0 (Neg)';
  document.getElementById('sig-z-val').textContent = z.toFixed(2);
  document.getElementById('sig-t-val').textContent = t.toFixed(2);
  document.getElementById('sig-prob-out').textContent = p.toFixed(3);
  const clsEl = document.getElementById('sig-class-out');
  clsEl.textContent = cls;
  clsEl.className = p >= t ? 'text-xl font-mono font-bold text-emerald-400' : 'text-xl font-mono font-bold text-amber-400';
  if (sigmoidMesh) sigmoidMesh.rotation.y = z * 0.06;
}

function loadCMPreset(key) {
  const p = CM_PRESETS[key];
  document.getElementById('cm-tp').value = p.tp;
  document.getElementById('cm-fp').value = p.fp;
  document.getElementById('cm-fn').value = p.fn;
  document.getElementById('cm-tn').value = p.tn;
  calcCM();
}

function calcCM() {
  const tp = Math.max(0, parseFloat(document.getElementById('cm-tp')?.value) || 0);
  const fp = Math.max(0, parseFloat(document.getElementById('cm-fp')?.value) || 0);
  const fn = Math.max(0, parseFloat(document.getElementById('cm-fn')?.value) || 0);
  const tn = Math.max(0, parseFloat(document.getElementById('cm-tn')?.value) || 0);
  const tot = tp + fp + fn + tn || 1;
  const acc = ((tp + tn) / tot) * 100;
  const prec = (tp + fp) ? (tp / (tp + fp)) * 100 : 0;
  const rec = (tp + fn) ? (tp / (tp + fn)) * 100 : 0;
  const f1 = (prec + rec) ? (2 * prec * rec) / (prec + rec) : 0;
  document.getElementById('cm-acc').textContent = acc.toFixed(2) + '%';
  document.getElementById('cm-prec').textContent = prec.toFixed(2) + '%';
  document.getElementById('cm-rec').textContent = rec.toFixed(2) + '%';
  document.getElementById('cm-f1').textContent = f1.toFixed(2) + '%';
}

// --- Scene 4: K-Means Clustering Lab ---
const KMEANS_PRESETS = {
  mod1: {
    name: 'Mod 1 (5-Point)',
    points: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 1 }, { id: 'C', x: 4, y: 3 }, { id: 'D', x: 5, y: 4 }, { id: 'E', x: 6, y: 5 }],
    initC: [{ x: 1, y: 1 }, { x: 6, y: 5 }]
  },
  q21: {
    name: 'Q21 (P1–P6)',
    points: [{ id: 'P1', x: 2, y: 10 }, { id: 'P2', x: 2, y: 5 }, { id: 'P3', x: 8, y: 4 }, { id: 'P4', x: 5, y: 8 }, { id: 'P5', x: 7, y: 5 }, { id: 'P6', x: 6, y: 4 }],
    initC: [{ x: 2, y: 10 }, { x: 5, y: 8 }]
  },
  q24: {
    name: 'Q24 (Q1–Q6)',
    points: [{ id: 'Q1', x: 3, y: 9 }, { id: 'Q2', x: 2, y: 3 }, { id: 'Q3', x: 6, y: 2 }, { id: 'Q4', x: 7, y: 6 }, { id: 'Q5', x: 4, y: 7 }, { id: 'Q6', x: 5, y: 3 }],
    initC: [{ x: 3, y: 9 }, { x: 7, y: 6 }]
  },
  q25: {
    name: 'Q25 (Customers)',
    points: [{ id: 'A1', x: 1, y: 500 }, { id: 'A2', x: 2, y: 450 }, { id: 'A3', x: 3, y: 520 }, { id: 'A4', x: 8, y: 1000 }, { id: 'A5', x: 9, y: 950 }, { id: 'A6', x: 10, y: 1100 }],
    initC: [{ x: 1, y: 500 }, { x: 8, y: 1000 }]
  }
};

let kmState = { preset: 'mod1', step: 0, centroids: [], assignments: [] };

function renderScene4Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-3">
      <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-400">K-Means Clustering Lab</span>
      <span id="km-step-badge" class="text-[11px] font-mono text-amber-300">Init</span>
    </div>
    <div class="flex flex-wrap gap-1.5 mb-3">
      ${Object.entries(KMEANS_PRESETS).map(([k, v]) => `
        <button onclick="loadKMeansPreset('${k}')" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-emerald-500/20 border border-slate-700 text-[11px] font-mono text-slate-200">${v.name}</button>
      `).join('')}
    </div>
    <div class="flex gap-2 mb-3">
      <button onclick="stepKMeans()" class="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-obsidian font-semibold text-xs transition-colors">Step Forward →</button>
      <button onclick="loadKMeansPreset(kmState.preset)" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono">Reset</button>
    </div>
    <div id="km-centroids" class="grid grid-cols-2 gap-2 mb-3 text-xs font-mono"></div>
    <div id="km-table" class="text-[11px] font-mono max-h-48 overflow-y-auto custom-scroll"></div>
  `;
  loadKMeansPreset(kmState.preset);
}

function loadKMeansPreset(key) {
  const p = KMEANS_PRESETS[key];
  kmState = {
    preset: key,
    step: 0,
    centroids: p.initC.map(c => ({ ...c })),
    assignments: p.points.map(() => -1)
  };
  updateKMeansUIAnd3D();
}

function stepKMeans() {
  const p = KMEANS_PRESETS[kmState.preset];
  if (kmState.step % 2 === 0) {
    // Assign step
    kmState.assignments = p.points.map(pt => {
      const d0 = Math.hypot(pt.x - kmState.centroids[0].x, pt.y - kmState.centroids[0].y);
      const d1 = Math.hypot(pt.x - kmState.centroids[1].x, pt.y - kmState.centroids[1].y);
      return d0 <= d1 ? 0 : 1;
    });
  } else {
    // Update centroids step
    [0, 1].forEach(cIdx => {
      const members = p.points.filter((_, i) => kmState.assignments[i] === cIdx);
      if (members.length > 0) {
        kmState.centroids[cIdx] = {
          x: members.reduce((s, m) => s + m.x, 0) / members.length,
          y: members.reduce((s, m) => s + m.y, 0) / members.length
        };
      }
    });
  }
  kmState.step++;
  audioEngine.playChime(440 + kmState.step * 40);
  updateKMeansUIAnd3D();
}

function updateKMeansUIAnd3D() {
  const p = KMEANS_PRESETS[kmState.preset];
  const badge = document.getElementById('km-step-badge');
  if (badge) badge.textContent = kmState.step === 0 ? 'Initialized' : (kmState.step % 2 === 1 ? `Iter ${Math.ceil(kmState.step/2)} · Assigned` : `Iter ${kmState.step/2} · Centroids Updated`);

  const cBox = document.getElementById('km-centroids');
  if (cBox) {
    cBox.innerHTML = `
      <div class="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
        <div class="text-[10px] text-cyan-300">CENTROID C1</div>
        <div class="text-white font-bold">(${kmState.centroids[0].x.toFixed(2)}, ${kmState.centroids[0].y.toFixed(2)})</div>
      </div>
      <div class="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
        <div class="text-[10px] text-amber-300">CENTROID C2</div>
        <div class="text-white font-bold">(${kmState.centroids[1].x.toFixed(2)}, ${kmState.centroids[1].y.toFixed(2)})</div>
      </div>
    `;
  }

  const tbl = document.getElementById('km-table');
  if (tbl) {
    tbl.innerHTML = `
      <table class="w-full text-left border-collapse">
        <thead><tr class="text-slate-400 border-b border-slate-800"><th class="py-1">Pt</th><th>Coords</th><th>d(C1)</th><th>d(C2)</th><th>Cluster</th></tr></thead>
        <tbody>
          ${p.points.map((pt, i) => {
            const d0 = Math.hypot(pt.x - kmState.centroids[0].x, pt.y - kmState.centroids[0].y);
            const d1 = Math.hypot(pt.x - kmState.centroids[1].x, pt.y - kmState.centroids[1].y);
            const c = kmState.assignments[i];
            return `<tr class="border-b border-slate-800/50">
              <td class="py-1 font-semibold text-white">${pt.id}</td>
              <td class="text-slate-400">(${pt.x},${pt.y})</td>
              <td>${d0.toFixed(2)}</td>
              <td>${d1.toFixed(2)}</td>
              <td class="${c === 0 ? 'text-cyan-400' : c === 1 ? 'text-amber-400' : 'text-slate-500'}">${c === -1 ? '—' : 'C' + (c + 1)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    `;
  }

  // Sync 3D Voronoi-like Centroid Tethers
  if (kmeans3D.group) {
    while (kmeans3D.group.children.length) kmeans3D.group.remove(kmeans3D.group.children[0]);
    const xs = p.points.map(pt => pt.x), ys = p.points.map(pt => pt.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs) || 1;
    const minY = Math.min(...ys), maxY = Math.max(...ys) || 1;
    const mapX = x => ((x - minX) / (maxX - minX || 1) - 0.5) * 6;
    const mapZ = y => ((y - minY) / (maxY - minY || 1) - 0.5) * 5;

    const cCoords = kmState.centroids.map((c, idx) => {
      const v = new THREE.Vector3(mapX(c.x), 0.3, mapZ(c.y));
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.32), new THREE.MeshStandardMaterial({ color: idx === 0 ? 0x06b6d4 : 0xf59e0b, emissive: idx === 0 ? 0x06b6d4 : 0xf59e0b, emissiveIntensity: 0.6 }));
      m.position.copy(v);
      kmeans3D.group.add(m);
      return v;
    });

    p.points.forEach((pt, i) => {
      const c = kmState.assignments[i];
      const v = new THREE.Vector3(mapX(pt.x), -0.6, mapZ(pt.y));
      const color = c === 0 ? 0x06b6d4 : c === 1 ? 0xf59e0b : 0x94a3b8;
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.3 }));
      sp.position.copy(v);
      kmeans3D.group.add(sp);
      if (c !== -1) {
        const lg = new THREE.BufferGeometry().setFromPoints([v, cCoords[c]]);
        kmeans3D.group.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.7 })));
      }
    });
  }
}

// --- Scene 5: Activation Function Explorer (Q37) ---
const ACTIVATIONS = {
  sigmoid: { name: 'Sigmoid', formula: 'σ(x) = 1 / (1 + e⁻ˣ)', fn: x => 1 / (1 + Math.exp(-x)) },
  tanh:    { name: 'Tanh', formula: 'tanh(x) = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ)', fn: x => Math.tanh(x) },
  relu:    { name: 'ReLU', formula: 'f(x) = max(0, x)', fn: x => Math.max(0, x) },
  lrelu:   { name: 'Leaky ReLU', formula: 'f(x) = x if x>0 else 0.1x', fn: x => x > 0 ? x : 0.1 * x },
  swish:   { name: 'Swish', formula: 'f(x) = x · σ(x)', fn: x => x / (1 + Math.exp(-x)) },
  binstep: { name: 'Binary Step', formula: 'f(x) = 1 if x ≥ 0 else 0', fn: x => x >= 0 ? 1 : 0 },
  bipstep: { name: 'Bipolar Step', formula: 'f(x) = 1 if x ≥ 0 else −1', fn: x => x >= 0 ? 1 : -1 }
};

function renderScene5Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-2">Activation Function Explorer · Q37</div>
    <div class="flex flex-wrap gap-1.5 mb-3">
      ${Object.entries(ACTIVATIONS).map(([k, v]) => `
        <button onclick="selectActivation('${k}')" id="act-btn-${k}" class="act-btn px-2 py-1 rounded-lg bg-slate-800 text-[11px] font-mono text-slate-300 border border-slate-700">${v.name}</button>
      `).join('')}
    </div>
    <div id="act-formula" class="p-2 rounded-xl bg-slate-950/80 border border-cyan-500/25 font-mono text-xs text-cyan-300 text-center mb-3"></div>
    <svg id="act-svg" viewBox="0 0 280 120" class="w-full h-28 rounded-xl bg-slate-950/70 border border-slate-800 mb-3"></svg>
    <div class="text-[11px] font-mono text-amber-300 mb-1.5">Q37 Evaluation for x = [-1, 0, 1, 2]:</div>
    <div id="act-q37-grid" class="grid grid-cols-4 gap-1.5 text-center font-mono text-xs"></div>
  `;
  selectActivation('sigmoid');
}

function selectActivation(key) {
  const act = ACTIVATIONS[key];
  document.querySelectorAll('.act-btn').forEach(b => b.classList.remove('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400'));
  const activeBtn = document.getElementById('act-btn-' + key);
  if (activeBtn) activeBtn.classList.add('bg-cyan-500/25', 'text-cyan-300', 'border-cyan-400');
  document.getElementById('act-formula').textContent = act.formula;

  // Draw SVG curve
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const x = -4 + (i / 60) * 8;
    const y = Math.max(-2, Math.min(2.5, act.fn(x)));
    const sx = 20 + ((x + 4) / 8) * 240;
    const sy = 95 - ((y + 1.2) / 3.5) * 75;
    pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }
  document.getElementById('act-svg').innerHTML = `
    <line x1="20" y1="69" x2="260" y2="69" stroke="#334155" stroke-dasharray="3,3" />
    <line x1="140" y1="10" x2="140" y2="110" stroke="#334155" stroke-dasharray="3,3" />
    <polyline fill="none" stroke="#06b6d4" stroke-width="2.5" points="${pts.join(' ')}" />
  `;

  // Q37 exact values
  const xs = [-1, 0, 1, 2];
  document.getElementById('act-q37-grid').innerHTML = xs.map(x => `
    <div class="p-2 rounded-lg bg-slate-900/90 border border-slate-800">
      <div class="text-[10px] text-slate-400">x=${x}</div>
      <div class="font-bold text-emerald-300">${act.fn(x).toFixed(3)}</div>
    </div>
  `).join('');
}

// --- Scene 6: Perceptron Training Simulator (AND, OR Q39, XOR, Q40) ---
const GATES = {
  and: { name: 'AND Gate', data: [[0,0,0],[0,1,0],[1,0,0],[1,1,1]] },
  or:  { name: 'OR Gate (Q39)', data: [[0,0,0],[0,1,1],[1,0,1],[1,1,1]] },
  xor: { name: 'XOR (Non-Linear)', data: [[0,0,0],[0,1,1],[1,0,1],[1,1,0]] }
};
let percState = { gate: 'and', w1: 0, w2: 0, b: 0, epoch: 0, errors: 4 };

function renderScene6Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-2">
      <span class="text-[11px] font-mono uppercase tracking-wider text-amber-400">Perceptron Simulator (η = 1)</span>
      <span id="perc-epoch-badge" class="text-[11px] font-mono text-cyan-300">Epoch 0</span>
    </div>
    <div class="flex gap-1.5 mb-3">
      ${Object.entries(GATES).map(([k, v]) => `
        <button onclick="loadGate('${k}')" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-amber-500/20 border border-slate-700 text-[11px] font-mono text-slate-200">${v.name}</button>
      `).join('')}
    </div>
    <div class="flex gap-2 mb-3">
      <button onclick="runPerceptronEpoch()" class="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-obsidian font-semibold text-xs">Train +1 Epoch</button>
      <button onclick="loadGate(percState.gate)" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono">Reset</button>
    </div>
    <div id="perc-weights" class="grid grid-cols-3 gap-2 mb-3 text-center font-mono text-xs"></div>
    <div id="perc-status" class="text-[11px] text-slate-300 mb-3 p-2 rounded-xl bg-slate-900/80 border border-slate-800"></div>
    <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono">
      <div class="text-emerald-300 font-semibold mb-1">Q40 Solved Check:</div>
      <div class="text-slate-300">x=[2, -1], w=[0.6, -0.3], b=-0.2</div>
      <div class="text-white">net = 0.6(2) + (-0.3)(-1) - 0.2 = <span class="text-emerald-300 font-bold">1.3 ≥ 0 ⇒ Class 1</span></div>
    </div>
  `;
  loadGate(percState.gate);
}

function loadGate(key) {
  percState = { gate: key, w1: 0, w2: 0, b: 0, epoch: 0, errors: 4 };
  updatePerceptronUIAnd3D();
}

function runPerceptronEpoch() {
  const rows = GATES[percState.gate].data;
  let errs = 0;
  rows.forEach(([x1, x2, t]) => {
    const net = percState.w1 * x1 + percState.w2 * x2 + percState.b;
    const y = net >= 0 ? 1 : 0;
    const err = t - y;
    if (err !== 0) {
      errs++;
      percState.w1 += err * x1;
      percState.w2 += err * x2;
      percState.b += err;
    }
  });
  percState.epoch++;
  percState.errors = errs;
  audioEngine.playChime(errs === 0 ? 660 : 380);
  updatePerceptronUIAnd3D();
}

function updatePerceptronUIAnd3D() {
  document.getElementById('perc-epoch-badge').textContent = `Epoch ${percState.epoch}`;
  document.getElementById('perc-weights').innerHTML = `
    <div class="p-2 rounded-lg bg-slate-900 border border-slate-800"><span class="text-slate-400 block text-[10px]">w₁</span><span class="text-cyan-300 font-bold">${percState.w1}</span></div>
    <div class="p-2 rounded-lg bg-slate-900 border border-slate-800"><span class="text-slate-400 block text-[10px]">w₂</span><span class="text-cyan-300 font-bold">${percState.w2}</span></div>
    <div class="p-2 rounded-lg bg-slate-900 border border-slate-800"><span class="text-slate-400 block text-[10px]">bias b</span><span class="text-amber-300 font-bold">${percState.b}</span></div>
  `;
  const st = document.getElementById('perc-status');
  if (percState.gate === 'xor' && percState.epoch > 0) {
    st.innerHTML = `<span class="text-amber-400 font-semibold">Non-Linearly Separable:</span> Single-layer perceptron cannot converge on XOR (${percState.errors} errors). Requires an MLP!`;
  } else if (percState.errors === 0) {
    st.innerHTML = `<span class="text-emerald-400 font-semibold">Converged!</span> Zero errors on all ${GATES[percState.gate].name} samples.`;
  } else {
    st.innerHTML = `Misclassifications this epoch: <span class="text-amber-300 font-mono font-bold">${percState.errors}</span>. Click Train to continue.`;
  }

  // Sync 3D Hyperplane & Gate Points
  if (perceptronPointsGroup) {
    while (perceptronPointsGroup.children.length) perceptronPointsGroup.remove(perceptronPointsGroup.children[0]);
    GATES[percState.gate].data.forEach(([x1, x2, t]) => {
      const sp = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 16, 16),
        new THREE.MeshStandardMaterial({ color: t === 1 ? 0x10b981 : 0xf43f5e, emissive: t === 1 ? 0x10b981 : 0xf43f5e, emissiveIntensity: 0.45 })
      );
      sp.position.set((x1 - 0.5) * 3.2, (x2 - 0.5) * 2.6, 0);
      perceptronPointsGroup.add(sp);
    });
  }
  if (perceptronPlane) {
    const angle = Math.atan2(percState.w2 || 0.01, percState.w1 || 0.01);
    perceptronPlane.rotation.z = angle;
    perceptronPlane.position.y = Math.max(-1.5, Math.min(1.5, -percState.b * 0.35));
  }
}

// --- Scene 7: Module 1 Question Bank & Solved Vault ---
const VAULT_QA = [
  { cat: 'theory', q: 'ML vs. Traditional Programming & (T, P, E)', a: 'Traditional programming takes Data + Rules → Output. ML takes Data + Output → Learned Model. Tom Mitchell’s components: Task (T), Performance measure (P), and Experience (E) — e.g., Handwriting Recognition.' },
  { cat: 'numerical', q: 'Q22: Confusion Matrix (500 People Screening)', a: 'TP=60, FP=20, FN=15, TN=405. Accuracy = 465/500 = 93.00%. Precision = 60/80 = 75.00%. Recall = 60/75 = 80.00%. F1-Score = 2(0.75×0.80)/(0.75+0.80) = 77.42%.' },
  { cat: 'numerical', q: 'Q23: Cancer Biopsy Confusion Matrix (2000 Patients)', a: 'TP=85, FP=15, FN=50, TN=1850. Accuracy = 1935/2000 = 96.75%. Precision = 85/100 = 85.00%. Recall = 85/135 = 62.96%. F1-Score = 72.22%.' },
  { cat: 'numerical', q: 'Q21, Q24 & Q25: K-Means Clustering Solutions', a: 'Q21 (P1–P6): C1={P1(2,10)}, C2={P2..P6} with centroid (5.6, 5.2). Q24 (Q1–Q6): C1={Q1,Q5} → (3.5,8), C2={Q2,Q3,Q4,Q6} → (5,4.5). Q25 (Customers): C1={A1,A2,A3} → (2,490), C2={A4,A5,A6} → (9,1016.67).' },
  { cat: 'theory', q: 'Q26: Identify Learning Type (a–e)', a: '(a) Sentiment analysis (labeled) → Supervised. (b) Spam detection → Supervised. (c) Partial labeled images → Semi-Supervised. (d) Customer segmentation (unlabeled) → Unsupervised. (e) Partial labeled fraud → Semi-Supervised.' },
  { cat: 'theory', q: 'Q27: Classification vs. Regression (a–e)', a: '(a) Disease Yes/No → Classification. (b) Spending amount → Regression. (c) Pass/Fail → Classification. (d) Next-day temperature → Regression. (e) Loan default Yes/No → Classification.' },
  { cat: 'numerical', q: 'Q37: Sigmoid & ReLU for x = [-1, 0, 1, 2]', a: 'Sigmoid σ(x)=1/(1+e⁻ˣ) → [0.269, 0.500, 0.731, 0.881]. ReLU max(0,x) → [0, 0, 1, 2].' },
  { cat: 'numerical', q: 'Q39 & Q40: Perceptron OR Gate & Class Label', a: 'Q39 (OR Gate, η=1): Converges to w₁=1, w₂=1, b=-1. Q40: x=[2,-1], w=[0.6,-0.3], b=-0.2 ⇒ net = 1.2 + 0.3 - 0.2 = 1.3 ≥ 0 ⇒ Predicted Class = 1.' },
  { cat: 'theory', q: 'SLP vs. MLP, UAT & Vanishing Gradients', a: 'SLP has 1 layer and solves only linearly separable tasks (AND/OR, fails XOR). MLP adds hidden layers + backpropagation to solve non-linear tasks. UAT guarantees a single hidden layer can approximate any continuous function. Vanishing gradients (from Sigmoid/Tanh) are solved via ReLU, Batch Normalization, and Residual links; Dropout prevents overfitting.' }
];

function renderScene7Sim() {
  const panel = document.getElementById('sim-panel');
  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex items-center justify-between mb-3">
      <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-400">Module 1 Solved Exam Vault</span>
      <div class="flex gap-1 text-[10px] font-mono">
        <button onclick="filterVault('all')" class="px-2 py-1 rounded bg-slate-800 text-white">All</button>
        <button onclick="filterVault('numerical')" class="px-2 py-1 rounded bg-slate-800 text-cyan-300">Numericals</button>
        <button onclick="filterVault('theory')" class="px-2 py-1 rounded bg-slate-800 text-amber-300">Theory</button>
      </div>
    </div>
    <div id="vault-list" class="space-y-2"></div>
  `;
  filterVault('all');
}

function filterVault(cat) {
  const items = cat === 'all' ? VAULT_QA : VAULT_QA.filter(x => x.cat === cat);
  document.getElementById('vault-list').innerHTML = items.map(item => `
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
   6. NAVIGATION, SYNCHRONIZATION & UI UPDATES
   ========================================================================= */
function goToSceneBeat(sIdx, bIdx, autoSpeak = true) {
  sIdx = Math.max(0, Math.min(SCENES.length - 1, sIdx));
  const sc = SCENES[sIdx];
  bIdx = Math.max(0, Math.min(sc.beats.length - 1, bIdx));

  const sceneChanged = state.sceneIdx !== sIdx;
  state.sceneIdx = sIdx;
  state.beatIdx = bIdx;
  state.beatElapsed = 0;

  // Update URL hash deep link
  history.replaceState(null, '', `#${sc.id}-${bIdx + 1}`);

  // Toggle 3D Scene visibility & camera target
  sceneGroups.forEach((g, idx) => { g.visible = idx === sIdx; });
  cameraTargetPos.set(...sc.camera.pos);
  cameraTargetLook.set(...sc.camera.lookAt);
  if (sceneChanged) {
    orbitOffset = { theta: 0, phi: 0 };
    audioEngine.playChime(330 + sIdx * 45);
  }

  const bt = sc.beats[bIdx];

  // Update Top HUD & Narrative Card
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

  // Subtitles & Speaker Notes
  document.getElementById('subtitle-box').textContent = bt.narration;
  document.getElementById('notes-content').innerHTML = `<p class="font-semibold text-white">${sc.title} — ${bt.title}</p><p>${bt.notes}</p>`;
  const nextFlat = FLAT_BEATS.findIndex(f => f.sIdx === sIdx && f.bIdx === bIdx) + 1;
  document.getElementById('notes-next-preview').textContent = nextFlat < FLAT_BEATS.length
    ? `${FLAT_BEATS[nextFlat].scene.title} · ${FLAT_BEATS[nextFlat].beat.title}` : 'End of Presentation';

  // Context-Aware Interactive Simulation Panel
  const simPanel = document.getElementById('sim-panel');
  if (sIdx === 2) renderScene3Sim();
  else if (sIdx === 3) renderScene4Sim();
  else if (sIdx === 4) renderScene5Sim();
  else if (sIdx === 5) renderScene6Sim();
  else if (sIdx === 6) renderScene7Sim();
  else simPanel.classList.add('hidden');

  updateTimelineUI();

  // Narration playback
  narrator.stop();
  if (autoSpeak && state.isPlaying) {
    narrator.speak(bt.narration, () => {
      if (state.isPlaying && state.autoPlay && state.mode === 'documentary') {
        nextBeat();
      }
    });
  }
}

function nextBeat() {
  const sc = SCENES[state.sceneIdx];
  if (state.beatIdx < sc.beats.length - 1) {
    goToSceneBeat(state.sceneIdx, state.beatIdx + 1, true);
  } else if (state.sceneIdx < SCENES.length - 1) {
    goToSceneBeat(state.sceneIdx + 1, 0, true);
  } else {
    setPlaying(false);
    showToast('Presentation Complete');
  }
}

function prevBeat() {
  if (state.beatIdx > 0) {
    goToSceneBeat(state.sceneIdx, state.beatIdx - 1, state.isPlaying);
  } else if (state.sceneIdx > 0) {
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
    audioEngine.resume();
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
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateTimelineUI() {
  const bt = SCENES[state.sceneIdx].beats[state.beatIdx];
  const globalTime = bt.startTime + Math.min(state.beatElapsed, bt.duration);
  const pct = (globalTime / state.totalPresentationSeconds) * 100;
  document.getElementById('timeline-scrubber').value = pct;
  document.getElementById('time-current').textContent = formatTime(globalTime);
  document.getElementById('time-total').textContent = formatTime(state.totalPresentationSeconds);
}

/* =========================================================================
   7. OVERLAYS, TRANSCRIPT EXPORT & KEYBOARD CONTROLS
   ========================================================================= */
function togglePanel(id, force) {
  const el = document.getElementById(id);
  const isHidden = el.classList.contains('hidden');
  const show = force !== undefined ? force : isHidden;
  el.classList.toggle('hidden', !show);
  if (id.includes('modal')) el.classList.toggle('flex', show);
}

function buildOverviewAndTranscript() {
  document.getElementById('overview-grid').innerHTML = SCENES.map((sc, idx) => `
    <button onclick="goToSceneBeat(${idx}, 0, state.isPlaying); togglePanel('overview-modal', false);" class="text-left p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/50 transition-all">
      <div class="text-[10px] font-mono text-amber-400 mb-1">SCENE 0${sc.number} · ${sc.beats.length} BEATS</div>
      <div class="font-semibold text-white text-sm mb-1">${sc.title}</div>
      <div class="text-xs text-slate-400 line-clamp-2">${sc.shortDesc}</div>
    </button>
  `).join('');

  // Chapter markers on scrubber
  document.getElementById('chapter-markers').innerHTML = SCENES.map(sc => {
    const left = (sc.startTime / state.totalPresentationSeconds) * 100;
    return `<div class="absolute w-1 h-2.5 bg-amber-400/70 rounded-full" style="left:${left}%"></div>`;
  }).join('');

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
  let content = '';
  const fmtSrt = (sec, sep = ',') => {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(Math.floor(sec % 60)).padStart(2, '0');
    return `${h}:${m}:${s}${sep}000`;
  };
  if (format === 'txt') {
    content = 'GNEST305 AI & DS MOD1 — Narration Transcript\nJane Rose NF · Asst. Professor, CSE\n\n' +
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
  a.download = `GNEST305_AI_DS_MOD1.${format}`;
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
  if (sIdx !== -1) {
    goToSceneBeat(sIdx, Math.max(0, (parseInt(beatNum, 10) || 1) - 1), false);
  }
}

/* =========================================================================
   8. MAIN ANIMATION LOOP & INITIALIZATION
   ========================================================================= */
let lastFrameTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  const t = now * 0.001;

  // Update GLSL shader uniforms
  if (bgUniforms) {
    bgUniforms.uTime.value = t;
    bgUniforms.uMouse.value.lerp(new THREE.Vector2(mouseNorm.x, mouseNorm.y), 0.05);
  }

  // Smooth Camera Choreography + Orbit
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

  // Per-Scene Procedural Animations
  const activeGroup = sceneGroups[state.sceneIdx];
  if (activeGroup) {
    if (state.sceneIdx === 0) {
      const triad = activeGroup.getObjectByName('triad');
      if (triad) triad.rotation.y = t * 0.55;
    } else if (state.sceneIdx === 1) {
      for (let i = 0; i < 4; i++) {
        const b = activeGroup.getObjectByName('biome_' + i);
        if (b) { b.rotation.y = t * (0.4 + i * 0.12); b.rotation.x = Math.sin(t + i) * 0.2; }
      }
    } else if (state.sceneIdx === 4) {
      annPulses.forEach(p => {
        p.t = (p.t + dt * p.speed * state.speed) % 1;
        p.mesh.position.lerpVectors(p.from, p.to, p.t);
      });
    } else if (state.sceneIdx === 6 && monumentGroup) {
      monumentGroup.rotation.y = t * 0.25;
      monumentGroup.rotation.x = Math.sin(t * 0.3) * 0.12;
    }
  }

  // Timeline Progression (fallback timer when voice is muted/disabled)
  if (state.isPlaying) {
    state.beatElapsed += dt * state.speed;
    state.presenterElapsed += dt;
    document.getElementById('presenter-timer').textContent = formatTime(state.presenterElapsed);
    updateTimelineUI();
    const curBeat = SCENES[state.sceneIdx].beats[state.beatIdx];
    if (!audioEngine.isSpeaking && state.beatElapsed >= curBeat.duration && state.autoPlay && state.mode === 'documentary') {
      nextBeat();
    }
  }

  renderer.render(threeScene, camera);
}

function bindEvents() {
  const startExperience = (mode) => {
    state.started = true;
    audioEngine.init();
    audioEngine.resume();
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

  document.getElementById('btn-ambience-toggle').addEventListener('click', (e) => {
    state.ambienceEnabled = !state.ambienceEnabled;
    e.target.classList.toggle('opacity-40', !state.ambienceEnabled);
    audioEngine.updateAmbienceDucking(audioEngine.isSpeaking);
  });

  document.getElementById('btn-sfx-toggle').addEventListener('click', (e) => {
    state.sfxEnabled = !state.sfxEnabled;
    e.target.classList.toggle('opacity-40', !state.sfxEnabled);
  });

  document.getElementById('btn-sub-toggle').addEventListener('click', (e) => {
    state.subtitlesEnabled = !state.subtitlesEnabled;
    document.getElementById('subtitle-container').classList.toggle('opacity-0', !state.subtitlesEnabled);
    e.target.classList.toggle('opacity-40', !state.subtitlesEnabled);
  });

  document.getElementById('master-volume').addEventListener('input', (e) => {
    state.volume = parseFloat(e.target.value);
    audioEngine.setMasterVolume(state.volume);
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

  // Full Keyboard Navigation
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
    else if (k === 'm') { state.muted = !state.muted; audioEngine.setMasterVolume(state.volume); if (state.muted) narrator.stop(); showToast(state.muted ? 'Muted' : 'Unmuted'); }
    else if (k === 'v') document.getElementById('btn-voice-toggle').click();
    else if (k === 'c') document.getElementById('btn-sub-toggle').click();
    else if (k === 'n') togglePanel('notes-drawer');
    else if (k === 'o') togglePanel('overview-modal');
    else if (k === 't') togglePanel('transcript-modal');
    else if (k === 'r') goToSceneBeat(state.sceneIdx, 0, state.isPlaying);
    else if (k === 'b') { const bs = document.getElementById('black-screen'); bs.classList.toggle('hidden'); bs.classList.toggle('flex'); }
    else if (k === 'h' || e.key === '?') togglePanel('help-modal');
    else if (e.key === 'Escape') {
      ['overview-modal', 'transcript-modal', 'help-modal', 'notes-drawer', 'black-screen'].forEach(id => togglePanel(id, false));
    }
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
