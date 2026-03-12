export interface Project {
  id: string;
  name: string;
  mission: string;
  stack: string[];
  achievements: string[];
  features?: string[];
  orbitRadius: number;
  orbitSpeed: number;
  color: string;
}

export const projects: Project[] = [
  {
    id: "sales-oracle",
    name: "Sales Oracle",
    mission: "AI voice assistant that analyzes sales pitches and generates personalized scripts.",
    stack: ["React", "FastAPI", "Azure OpenAI", "Azure Speech", "PostgreSQL"],
    achievements: [
      "9 languages supported",
      "<10s analysis time",
      "40% token reduction"
    ],
    orbitRadius: 10,
    orbitSpeed: 0.15,
    color: "#4df3ff"
  },
  {
    id: "visual-seer",
    name: "Visual Seer",
    mission: "Visual search engine over 14k fashion items.",
    stack: ["CLIP", "FAISS", "FastAPI"],
    achievements: [
      "Sub‑second similarity search",
      "Local model hosting (zero API cost)"
    ],
    orbitRadius: 14,
    orbitSpeed: 0.1,
    color: "#b16cff"
  },
  {
    id: "data-alchemist",
    name: "Data Alchemist",
    mission: "Convert messy Excel sheets into dashboards and AI insights.",
    stack: ["React", "FastAPI", "Pandas", "SQLAlchemy"],
    achievements: [
      "Automatic schema detection",
      "<10 second insights"
    ],
    orbitRadius: 18,
    orbitSpeed: 0.08,
    color: "#33ffcc"
  },
  {
    id: "financial-compiler",
    name: "Financial Compiler",
    mission: "Compile Excel data into deterministic regulator‑safe reports.",
    stack: ["Python", "FastAPI", "SQLite", "DocxTemplate"],
    features: [
      "Traceable calculations",
      "Deterministic rule engine"
    ],
    achievements: [
      "Regulator-safe compliance",
      "Automated docx generation"
    ],
    orbitRadius: 22,
    orbitSpeed: 0.05,
    color: "#ffcc33"
  },
  {
    id: "funnel-navigator",
    name: "Funnel Navigator",
    mission: "Visualize marketing funnel across time.",
    stack: ["React", "Flask", "PostgreSQL"],
    features: [
      "Exposure → Awareness → Usage"
    ],
    achievements: [
      "Full-funnel visualization",
      "Time-series analysis"
    ],
    orbitRadius: 26,
    orbitSpeed: 0.03,
    color: "#ff3366"
  }
];

export const centralCore = {
  id: "ai-safety-core",
  name: "AI Safety Core (RT‑ICA)",
  mission: "A runtime layer that intercepts AI outputs and validates reasoning.",
  stack: ["Python", "FastAPI", "Reflexion", "RFHL pipelines"],
  features: [
    "Self correction loops",
    "Policy gating",
    "Deterministic reasoning validation"
  ],
  achievements: [
    "Real-time interception",
    "Safety-first reasoning"
  ],
  color: "#ffffff"
};
