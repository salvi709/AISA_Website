export const ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDo6PEcYunJYfjT-oqfhY-cJRAtFmdmXLBF4WzYYjPO3B0kQpXrlNmanoRAOdaFrBac9HpW2KXgj-HXt-FYJIDKE1weVRnY-jlfvrn3ID7GQKTRdKAlbn257Dt8ZGUXHO5_bwHSAkCDVC3Y-xagKVa4Bjl-1_3bNnfFnA2fflZCbzKztiE5vhD2kjja-hMveQljvswEcUrdc6ZCqGvfM3rsa5h07ypQ4RBsXbuMlBKcpsigQPnl3fWsXis',
  heroSculpture:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHXad8E1UfKOK90b4iCOKK26MST_ulm_qCXmYETgpBm9oXyV44sEqXdpra72z041igYjubMWoftch0id-82GaWImp7_GKnnzeFrGp5mRndU6FbpYuxtP6liPmn4oATljRVn-iyEV_chSfg0MuZ4D4cgowrZLnG2kX7IvAL7gqfwCOqoXIvQf8sF-NvNRUNEkqZVs6Gm7FL5704P2N87hfWoenmMnSnXb83udC5a4XggXXKfS9O3j1XtS1B',
  portrait1:
    'https://lh3.googleusercontent.com/aida/ALJJyrAfNSPKs1CtoM0RINx0n7OFpAXQn_yf6gQYY2l8HiWqin-t_vlso1Hqq59YLBbzl-0pdFwJq4Tbkdrd_tGXaD-DTaSciRHxTU68R240KgxF_rWNQYqZWMMZ8OKhFbmNh3m0G5ZmBQz1-gxM7L_LxB0imgVxoSxWhVqNM1iF8l-zOsv8u7LndVARKZ0fLSbzJ9pE96nU8xySXXjYF9-pk4R5RaLmOGnB4ayHPbUpmf8Hvtca7fMYuQrP',
  portrait2:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMgZN6d_af4QiBz8AP2Tf2x54mZkk8hhMFBRhNAo_2K7i17YKNRSgow4dZ49WjbHCc3JohneXktHVsMz0TlV5DjrCw-7m3iqSnqrO5uhVayuSlXhBzhsrw4aJlbRoB-oiuWGgujFuE7A4GJ7XBNiSaWRFXEBKwtenwUE8jdmlanfB3J_XacG7XxYYYr9_ECQWnnssRUfFuBStYhST-ZfxUHWVtpIOEG8bm95vjTaxUDBI8X53lS8mL',
  portrait3:
    'https://lh3.googleusercontent.com/aida/ALJJyrB6sRblJFL17_2zY40Zp5ayMPIs1ozFaBD2-wia_K6teJ4eVLs05Im0VCHLctkSNYX4DkzJHHVaojwp59sCN_mMnnbmx3R3vzKfvaDliH2KjYmVlU0sZ4SMFnyyyO4GxJW_trdVwqGhRbiCJmBCxCQFAwbAR2fmPi8YKnhUPggr9B18A-6lk4-z0yRi5k6F-KbQTOtqiGadKOSt1HJUVWNe8tMEmJCMu5L1Ef0r7dC3rdmB_K6Fi2BY',
} as const;

export const MARQUEE_ITEMS = [
  'ARTIFICIAL INTELLIGENCE',
  'MACHINE LEARNING',
  'GENERATIVE AI',
  'DATA SCIENCE',
  'COMPUTER VISION',
  'ROBOTICS',
] as const;

export interface ExploreTrack {
  id: string;
  code: string;
  title: string;
  description: string;
  focusAreas: string[];
  starterStack: string[];
  activeExperiment: string;
}

export const EXPLORE_TRACKS: ExploreTrack[] = [
  {
    id: 'ai',
    code: '01 // CORE',
    title: 'Artificial Intelligence',
    description: 'Reasoning, multi-agent systems & autonomous decision logic.',
    focusAreas: ['Tool-using agents', 'Planning & search trees', 'Symbolic + neural hybrids'],
    starterStack: ['Python', 'LangGraph', 'FastAPI'],
    activeExperiment: 'Campus assistant multi-agent router for MMIT academic workflows.',
  },
  {
    id: 'ml',
    code: '02 // MODELS',
    title: 'Machine Learning',
    description: 'Training pipelines, RL experiments & statistical craft.',
    focusAreas: ['Reinforcement learning', 'Feature engineering', 'Model evaluation'],
    starterStack: ['PyTorch', 'scikit-learn', 'Weights & Biases'],
    activeExperiment: 'Custom tabular benchmark suite & lightweight RL gridworld arena.',
  },
  {
    id: 'genai',
    code: '03 // SYNTHESIS',
    title: 'Generative AI',
    description: 'LLMs, diffusion & RAG.',
    focusAreas: ['Vector retrieval (RAG)', 'Prompt & eval harnesses', 'Fine-tuning LoRA adapters'],
    starterStack: ['Hugging Face', 'Qdrant', 'Open Weights'],
    activeExperiment: 'Department syllabus & research paper Q&A index with citation grounding.',
  },
  {
    id: 'ds',
    code: '04 // SIGNALS',
    title: 'Data Science',
    description: 'Patterns in noise.',
    focusAreas: ['Exploratory visualization', 'Time-series forecasting', 'Clean dataset curation'],
    starterStack: ['Pandas', 'Polars', 'DuckDB'],
    activeExperiment: 'Pune urban mobility & campus energy signal anomaly explorer.',
  },
  {
    id: 'cv',
    code: '05 // PERCEPTION',
    title: 'Computer Vision',
    description: 'Spatial detection, tracking & visual understanding.',
    focusAreas: ['Real-time object detection', 'Pose estimation', 'Edge camera inference'],
    starterStack: ['OpenCV', 'YOLO', 'ONNX Runtime'],
    activeExperiment: 'Low-latency hand gesture & lab safety PPE verification feed.',
  },
  {
    id: 'robotics',
    code: '06 // EMBODIED',
    title: 'Robotics & Automation',
    description: 'Edge intelligence, sensors & physical actuation.',
    focusAreas: ['Microcontroller telemetry', 'Autonomous navigation', 'Servo & sensor fusion'],
    starterStack: ['ROS 2', 'ESP32', 'Raspberry Pi'],
    activeExperiment: 'Compact rover chassis running onboard SLAM & obstacle avoidance.',
  },
];

export type TeamCategory = 'core' | 'faculty' | 'members';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  img: string;
  span: string;
  aspect: string;
  crop: string;
  offset: string;
  badge: string;
}

export const TEAM_CATEGORIES: { id: TeamCategory; label: string }[] = [
  { id: 'core', label: 'CORE COMMITTEE' },
  { id: 'faculty', label: 'FACULTY COORDINATORS' },
  { id: 'members', label: 'ASSOCIATION MEMBERS' },
];

export const EXP_TEAM: Record<TeamCategory, TeamMember[]> = {
  core: [
    {
      id: 'core-president',
      name: '[President Name]',
      role: 'President',
      img: ASSETS.portrait1,
      span: 'lg:col-span-5',
      aspect: 'aspect-[3/4]',
      crop: 'rounded-none',
      offset: '',
      badge: 'bg-primary text-on-primary',
    },
    {
      id: 'core-vp',
      name: '[Vice President Name]',
      role: 'Vice President',
      img: ASSETS.portrait2,
      span: 'lg:col-span-4',
      aspect: 'aspect-square',
      crop: 'rounded-t-full',
      offset: 'lg:mb-8',
      badge: 'bg-secondary text-on-secondary',
    },
    {
      id: 'core-secretary',
      name: '[Secretary Name]',
      role: 'Secretary',
      img: ASSETS.portrait3,
      span: 'lg:col-span-3',
      aspect: 'aspect-[4/5]',
      crop: 'rounded-none',
      offset: '',
      badge: 'bg-tertiary text-on-tertiary',
    },
    {
      id: 'core-joint-sec',
      name: '[Joint Secretary Name]',
      role: 'Joint Secretary',
      img: ASSETS.portrait2,
      span: 'lg:col-span-4',
      aspect: 'aspect-[4/3]',
      crop: 'rounded-none',
      offset: '',
      badge: 'bg-primary text-on-primary',
    },
    {
      id: 'core-treasurer',
      name: '[Treasurer Name]',
      role: 'Treasurer',
      img: ASSETS.portrait1,
      span: 'lg:col-span-5 lg:col-start-8',
      aspect: 'aspect-[16/10]',
      crop: 'rounded-none',
      offset: '',
      badge: 'bg-secondary text-on-secondary',
    },
  ],
  faculty: [
    {
      id: 'faculty-1',
      name: '[Faculty Coordinator 01]',
      role: 'Faculty Advisor',
      img: ASSETS.portrait2,
      span: 'lg:col-span-6',
      aspect: 'aspect-[4/3]',
      crop: 'rounded-none',
      offset: '',
      badge: 'bg-secondary text-on-secondary',
    },
    {
      id: 'faculty-2',
      name: '[Faculty Coordinator 02]',
      role: 'Faculty Co-Coordinator',
      img: ASSETS.portrait3,
      span: 'lg:col-span-5 lg:col-start-8',
      aspect: 'aspect-square',
      crop: 'rounded-t-full',
      offset: '',
      badge: 'bg-primary text-on-primary',
    },
  ],
  members: [
    {
      id: 'member-tech',
      name: '[Tech Lead]',
      role: 'Technical Team',
      img: ASSETS.portrait1,
      span: 'lg:col-span-5',
      aspect: 'aspect-[3/4]',
      crop: 'rounded-none',
      offset: '',
      badge: 'bg-primary text-on-primary',
    },
    {
      id: 'member-creative',
      name: '[Creative Lead]',
      role: 'Creative Team',
      img: ASSETS.portrait3,
      span: 'lg:col-span-4',
      aspect: 'aspect-square',
      crop: 'rounded-t-full',
      offset: 'lg:mb-6',
      badge: 'bg-tertiary text-on-tertiary',
    },
    {
      id: 'member-events',
      name: '[Events Lead]',
      role: 'Event Management',
      img: ASSETS.portrait2,
      span: 'lg:col-span-3',
      aspect: 'aspect-[3/4]',
      crop: 'rounded-none',
      offset: '',
      badge: 'bg-secondary text-on-secondary',
    },
  ],
};

export interface LabFact {
  pillLabel: string;
  tag: string;
  year: string;
  title: string;
  body: string;
}

export const LAB_FACTS: LabFact[] = [
  {
    pillLabel: '01 // PERCEPTRON',
    tag: 'FACT // 01',
    year: '1957',
    title: 'The First Neural Hardware Was Wired by Hand.',
    body: "Frank Rosenblatt's Mark I Perceptron used 400 photocells and motorized potentiometers to learn simple visual patterns—decades before GPUs existed.",
  },
  {
    pillLabel: '02 // ATTENTION',
    tag: 'FACT // 02',
    year: '2017',
    title: 'Attention Replaced Recurrence Overnight.',
    body: 'Eight researchers published "Attention Is All You Need," showing that parallel self-attention could outperform sequential RNNs and sparking the LLM era.',
  },
  {
    pillLabel: '03 // EMERGENCE',
    tag: 'FACT // 03',
    year: '2020+',
    title: 'Scale Unlocked Unprogrammed Abilities.',
    body: 'Models trained purely to predict the next token unexpectedly learned arithmetic, code synthesis, and multi-step reasoning without explicit rules.',
  },
  {
    pillLabel: '04 // LATENT',
    tag: 'FACT // 04',
    year: 'TODAY',
    title: 'Latent Space Turns Geometry Into Meaning.',
    body: 'Inside embedding models, concepts behave like vectors—so vector arithmetic can navigate from king to queen or from sketch to photorealistic render.',
  },
];
