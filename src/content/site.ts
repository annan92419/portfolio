export type LinkItem = { label: string; href: string };
export type Stat = { value: string; label: string };
export type ProjectCategory =
  | "Machine learning"
  | "Algorithms"
  | "Full-stack"
  | "Medical imaging"
  | "NLP";
export type Project = {
  slug: string;
  title: string;
  date: string;
  role: string;
  metric: string;
  summary: string;
  description: string;
  tags: string[];
  categories: ProjectCategory[];
  links: LinkItem[];
  featured: boolean;
};
export type Term = { kind: "cs" | "math"; when: string; course: string; detail: string };
export type Race = { status: "raced" | "next"; title: string; detail: string; href: string };
export type Award = { title: string; detail: string; year: string; href?: string };
export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  links: LinkItem[];
};

const GITHUB = "https://github.com/annan92419";
const GASTATE = `${GITHUB}/GaState/tree/main/grad_projects`;

export const profile = {
  name: "Jesse Annan",
  role: "PhD student in Computer Science, Georgia State University",
  headline: "Predicting where people will move next, in crowds.",
  intro:
    "I build probabilistic spatial-temporal models of multi-agent behaviour, with applications in autonomous systems, simulation and sports analytics. Before computer science I trained as a mathematician (BS KNUST, MS Georgia State).",
  internship: "Open to (research) internships: Summer",
  emails: { university: "jannan3@gsu.edu", personal: "jesann404@gmail.com" },
  location: "Atlanta, GA",
  links: {
    github: GITHUB,
    scholar: "https://scholar.google.com/citations?hl=en&user=5TRZBf8AAAAJ",
    linkedin: "https://www.linkedin.com/in/jesse-annan97/",
    cv: "/PhD_Resume.pdf",
  },
};

export const homeFacts: Stat[] = [
  { value: "2030", label: "PhD expected, GPA 3.79" },
  { value: "300+", label: "students taught as a TA" },
  { value: "6", label: "CS courses supported" },
  { value: "5", label: "awards and honours" },
];

export const research = {
  active: {
    title: "Multi-Agent Trajectory Prediction",
    status: "In progress",
    problem:
      "In a crowd, where a person goes next depends on where they have been and on everyone around them, and there is rarely one right answer.",
    approach:
      "A probabilistic model that samples K = 20 diverse futures per agent, conditioned on observed motion history and up to 20 neighbouring agents.",
    evaluation:
      "ETH / UCY pedestrian benchmarks, scored with minADE and minFDE (best-of-20 average and final displacement error).",
    applications: "Autonomous systems, crowd simulation and sports analytics.",
    figures: [
      { value: "K = 20", label: "samples per agent" },
      { value: "8 → 12", label: "observed → predicted steps" },
      { value: "≤ 20", label: "neighbours per agent" },
      { value: "ETH / UCY", label: "benchmarks" },
    ] as Stat[],
    summaryLine:
      "Benchmarks: ETH / UCY pedestrian datasets · Metrics: minADE / minFDE · 8-step observation, 12-step horizon · PyTorch",
    note: "Code and results will be linked here.",
    tags: ["PyTorch", "Deep learning", "Probabilistic modelling", "Python"],
  },
  workingOn: [
    "Multi-agent trajectory prediction",
    "Probabilistic spatial-temporal models",
    "Generative models",
  ],
  buildingToward: [
    "Human behaviour modelling",
    "Sports research",
    "Robotics",
    "Path planning",
    "Tracking and human pose",
  ],
  thread:
    "Trajectory prediction is the common thread: the same models that forecast pedestrians can forecast players on a pitch or plan a robot's path through a crowd.",
};

export const publications: Publication[] = [];

export const projects: Project[] = [
  {
    slug: "vertex-cover",
    title: "Integrality Gap vs. Approximation Ratio in Weighted Vertex Cover",
    date: "Dec 2026",
    role: "solo",
    metric: "62 → 72 of 76",
    summary:
      "Five approximation algorithms against LP bounds and exact IP optima on 2,039 graphs; new reduction rules raised real networks solved to proven optimality.",
    description:
      "Five approximation algorithms for minimum weight vertex cover compared against LP bounds and exact integer-programming optima on 2,039 simulated and real graphs. Weighted reduction rules for simplicial vertices, combined with the LP kernel, raised real networks solved to proven optimality from 62 to 72 of 76.",
    tags: ["Approximation algorithms", "Linear programming", "Integer programming", "Graph theory"],
    categories: ["Algorithms"],
    links: [
      {
        label: "GitHub",
        href: `${GASTATE}/CSC%208550%20-%20Approximation%20Algorithms`,
      },
    ],
    featured: true,
  },
  {
    slug: "inpainting",
    title: "Brain Tumor Inpainting via Multi-Latent Sampling",
    date: "May 2026",
    role: "team of three",
    metric: "20.49 dB masked PSNR",
    summary:
      "Multi-latent conditional VAE with a shared ViT encoder and edge-guided decoder, evaluated with masked PSNR, SSIM and LPIPS.",
    description:
      "Multi-latent conditional VAE with a shared ViT encoder and an edge-guided decoder that fills tumor regions with healthy tissue. Phase 3 model on the BraTS 2023 T1ce test split: SSIM 0.96 and LPIPS 0.03 on the blended output.",
    tags: ["PyTorch", "VAE", "Vision Transformer", "BraTS 2023"],
    categories: ["Machine learning", "Medical imaging"],
    links: [
      {
        label: "GitHub",
        href: `${GASTATE}/CSC8260%20-%20Advance%20Image%20Processing`,
      },
    ],
    featured: true,
  },
  {
    slug: "xfpl",
    title: "xFPL, AI-powered Fantasy Premier League system",
    date: "Dec 2025",
    role: "solo",
    metric: "2nd best project",
    summary:
      "FastAPI, Next.js, PostgreSQL; transfer recommender scoring form, fixture difficulty and points per million.",
    description:
      "Full-stack FPL manager with £100M squad building, captain logic, head-to-head leagues and live gameweek simulation. The transfer recommender scores players by form, fixture difficulty and points per million.",
    tags: ["FastAPI", "Next.js", "PostgreSQL", "Python"],
    categories: ["Full-stack", "Machine learning"],
    links: [
      {
        label: "GitHub",
        href: `${GASTATE}/CSC%206710%20-%20Database%20Systems`,
      },
      { label: "Demo", href: "https://youtu.be/BA7b1GwGNkQ" },
    ],
    featured: true,
  },
  {
    slug: "lingoscape",
    title: "LingoScape, real-time translation web app",
    date: "Dec 2024",
    role: "team of five",
    metric: "2nd of 28 teams",
    summary:
      "Speech and text translation across 15 languages, with accounts and saved history.",
    description:
      "A web app that translates speech and text across 15 languages in real time, with speech recognition, voice playback, user accounts and saved translation history. 2nd Place, CS Demo Competition, Fall 2024.",
    tags: ["Web app", "Speech recognition", "Translation"],
    categories: ["Full-stack"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/annan92419/CSC-SWE-Lingo_Master_Coders",
      },
    ],
    featured: false,
  },
  {
    slug: "retinanet",
    title: "Brain Tumor Detection with RetinaNet",
    date: "Jul 2024",
    role: "MS capstone",
    metric: "94% mAP",
    summary:
      "ResNet-50 + FPN on 1,229 MRI scans via Detectron2; 94% mAP at IoU 0.5, 91% at 0.75.",
    description:
      "RetinaNet (ResNet-50 + FPN) on 1,229 brain MRI scans via Detectron2; 94% mAP at IoU 0.5 and 91% at IoU 0.75.",
    tags: ["Detectron2", "RetinaNet", "Object detection", "PyTorch"],
    categories: ["Machine learning", "Medical imaging"],
    links: [
      {
        label: "GitHub",
        href: `${GASTATE}/MATH8820%20-%20Final%20Research_MS%20Math`,
      },
    ],
    featured: true,
  },
  {
    slug: "airline",
    title: "Airline Sentiment Classification",
    date: "Jul 2023",
    role: "solo",
    metric: "80.4% accuracy",
    summary:
      "Logistic regression, SVM and naive Bayes on 14,640 tweets about six US airlines.",
    description:
      "Logistic regression, SVM and naive Bayes on 14,640 tweets about six US airlines. Lemmatised unigram and bigram features (8,556 to 61,100) lifted logistic regression to 80.4% test accuracy; customer service was the top complaint.",
    tags: ["Scikit-Learn", "NLP", "Logistic regression", "SVM"],
    categories: ["Machine learning", "NLP"],
    links: [
      {
        label: "GitHub",
        href: `${GASTATE}/CSC%206850%20-%20Machine%20Learning`,
      },
    ],
    featured: false,
  },
  {
    slug: "hostel",
    title: "Predicting Hostel Prices in Kumasi",
    date: "2021",
    role: "BS project",
    metric: "R² 0.77–0.79",
    summary:
      "Surveyed 500 residents across 70 hostels and fit linear, ridge and neural-network models to predict room prices.",
    description:
      "Led a team of three that surveyed 500 residents across 70 hostels in Kumasi and fit linear, ridge and neural-network models to predict room prices.",
    tags: ["Regression", "Ridge", "Neural network", "Survey data"],
    categories: ["Machine learning"],
    links: [
      { label: "GitHub", href: `${GITHUB}/undergrad_project` },
    ],
    featured: false,
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Machine learning",
  "Algorithms",
  "Full-stack",
  "Medical imaging",
  "NLP",
];

export const homeProjectOrder = ["vertex-cover", "inpainting", "retinanet", "xfpl"];

export const teaching = {
  role: "Graduate Teaching Assistant, CS",
  homeNote:
    "Homework average rose from 88.9% to 96.7%, Foundations of Data Science.",
  impact: [
    { value: "300+", label: "CS students graded with written feedback" },
    { value: "88.9% → 96.7%", label: "homework average, Foundations of Data Science" },
    { value: "200+", label: "math students supported" },
    { value: "+8%", label: "exam averages, math lab" },
  ] as Stat[],
  terms: [
    { kind: "cs", when: "Fall 2026", course: "Computer Security", detail: "Graduate TA, CS" },
    { kind: "cs", when: "Summer 2026", course: "Principles of Computer Science II", detail: "Graduate TA, CS" },
    { kind: "cs", when: "Spring 2026", course: "Fundamentals of Data Science", detail: "Graduate TA, CS" },
    { kind: "cs", when: "Fall 2025", course: "System Level Programming", detail: "Graduate TA, CS · led 4 labs a week, ~100 students" },
    { kind: "cs", when: "Spring 2025", course: "Theory Foundations of Computer Science", detail: "Graduate TA, CS · weekly labs" },
    { kind: "cs", when: "Fall 2024", course: "Foundations of Data Science", detail: "Graduate TA, CS · office hours in Python and data visualisation" },
    {
      kind: "math",
      when: "2022 – 2024",
      course: "Elementary Statistics (four terms), College Algebra, Calculus I & II (Summer 2023)",
      detail: "Graduate Lab Assistant, Mathematics & Statistics",
    },
  ] as Term[],
  approach:
    "I teach by turning lecture ideas into something students can see and try: visual explanations in the math lab, hands-on labs in systems programming and theory, and individual written feedback on every submission. In the math lab I kept notes on where students got stuck and which explanations worked, and shared them with the team.",
};

export const awards: Award[] = [
  {
    title: "Brains & Behavior Fellow",
    detail: "GSU Neuroscience Institute",
    year: "2025",
    href: "https://neuroscience.gsu.edu/brains-behavior/bb-fellowship/#1710986534622-b10a3bb9-0045",
  },
  { title: "2nd Best Project, Graduate Category", detail: "xFPL, Database Systems", year: "2025" },
  { title: "2nd Place, CS Demo Competition", detail: "LingoScape, among 28 teams", year: "2024" },
  { title: "Top Graduate Lab Assistant", detail: "Selected among 15 peers, Commons Math Lab", year: "2024" },
  { title: "Wiley M. Suttles Math Award", detail: "Departmental award for excellence in mathematics", year: "2024" },
];

export const about = {
  lede: "Mathematician turned machine-learning researcher, teacher and runner.",
  bio: [
    "I'm a Computer Science PhD student at Georgia State University, where I also earned an MS in Mathematics; before that I studied mathematics at KNUST in Kumasi, Ghana, graduating with First Class Honours. My research is on multi-agent trajectory prediction.",
    "My first ML project, a study of student hostel prices at KNUST, taught me that the hardest part of applied ML is often the data: we collected 500 survey responses by hand. Since then I have worked on medical imaging, approximation algorithms and full-stack ML systems, and taught six computer science courses.",
    "I'm drawn to sports science: applying ML to athletic performance and human movement is something I want to build toward. I'm looking for research collaborations, internships, and roles in ML engineering or applied AI.",
  ],
  education: [
    { degree: "PhD, Computer Science", school: "Georgia State University", detail: "Expected May 2030 · GPA 3.79" },
    { degree: "MS, Mathematics", school: "Georgia State University", detail: "Aug 2024" },
    { degree: "BS, Mathematics", school: "KNUST, Ghana", detail: "Nov 2021 · First Class Honours" },
  ],
  skills: [
    { group: "Programming", items: ["Python", "PyTorch", "Scikit-Learn", "PostgreSQL", "Power BI", "LaTeX"] },
    { group: "Machine learning", items: ["Deep learning", "Generative models", "Object detection", "Trajectory prediction"] },
    { group: "Algorithms & optimisation", items: ["Approximation algorithms", "Linear and integer programming"] },
  ],
  beyond: [
    { title: "Running", detail: "Racing around Atlanta; training for a half marathon" },
    { title: "Badminton", detail: "Casual games" },
    { title: "Swimming", detail: "Learning" },
  ],
  teams: "Arsenal · OKC Thunder · Ravens · Oilers",
  // Raced: link to the result. Up next: link to the race page until it's run.
  races: [
    {
      status: "raced",
      title: "Popsicle 10K · Atlanta",
      detail: "Aug 2026 · 5th of 186 · 7:31 /mi",
      href: "https://runsignup.com/Race/Results/78834/IndividualResult/RXdgR?resultSetId=678072#U125996377",
    },
    {
      status: "next",
      title: "Publix Atlanta Half Marathon",
      detail: "March 2027 · training now",
      href: "https://www.atlantatrackclub.org/publix-atlanta-marathon",
    },
  ] as Race[],
};

export const navLinks: LinkItem[] = [
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Teaching", href: "/teaching" },
  { label: "About", href: "/about" },
];

export const pages = {
  about: {
    title: "About",
    lede: about.lede,
  },
  projects: {
    title: "Projects",
    lede: "Course, capstone and side projects, newest first. Each card leads with the result that matters.",
  },
  research: {
    title: "Research",
    lede: "I study how to predict the behaviour of many interacting agents, such as pedestrians in a crowd or players on a pitch, when the future is uncertain. My background is in mathematics, so I care about models that are both expressive and well-posed.",
  },
  teaching: {
    title: "Teaching & honours",
    lede: "Six computer science courses over six terms as a graduate teaching assistant, after two years in the mathematics lab.",
  },
};
