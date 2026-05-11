import {
  Box,
  Brain,
  Code2,
  Cpu,
  Database,
  FileText,
  Lock,
  Network,
  PackagePlus,
  Pencil,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
  Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SubjectItem {
  title: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export const subjects: SubjectItem[] = [
  {
    title: "DBMS",
    slug: "dbms",
    description: "Master relational models, normalization, and query logic.",
    icon: Database,
    accent: "from-cyan-400 to-sky-600",
  },
  {
    title: "OS",
    slug: "os",
    description: "Understand scheduling, processes, and memory control.",
    icon: Cpu,
    accent: "from-violet-400 to-fuchsia-600",
  },
  {
    title: "CN",
    slug: "cn",
    description: "Build confidence in protocols, routing, and packet flow.",
    icon: Network,
    accent: "from-emerald-400 to-teal-600",
  },
  {
    title: "TOC",
    slug: "toc",
    description: "Explore logic machines, automata, and formal languages.",
    icon: Sparkles,
    accent: "from-orange-400 to-rose-600",
  },
  {
    title: "COA",
    slug: "coa",
    description: "Decode processor design, pipelining, and assembly basics.",
    icon: Terminal,
    accent: "from-amber-400 to-orange-600",
  },
  {
    title: "Digital Logic",
    slug: "digital-logic",
    description: "Practice gates, circuits, and binary design patterns.",
    icon: Zap,
    accent: "from-sky-400 to-indigo-600",
  },
  {
    title: "SPM",
    slug: "spm",
    description: "Learn software planning, lifecycle, and quality control.",
    icon: Pencil,
    accent: "from-green-400 to-lime-600",
  },
  {
    title: "SE",
    slug: "se",
    description: "Strengthen software engineering principles and metrics.",
    icon: Box,
    accent: "from-rose-400 to-pink-600",
  },
  {
    title: "DSA",
    slug: "dsa",
    description: "Sharpen algorithm thinking with arrays, trees, and graphs.",
    icon: Layers,
    accent: "from-slate-400 to-zinc-600",
  },
  {
    title: "OOPS",
    slug: "oops",
    description: "Practice object-oriented concepts and design patterns.",
    icon: Brain,
    accent: "from-fuchsia-400 to-purple-600",
  },
  {
    title: "Compiler Design",
    slug: "compiler-design",
    description: "Understand parsing, translation, and compiler stages.",
    icon: FileText,
    accent: "from-cyan-400 to-blue-600",
  },
  {
    title: "AI",
    slug: "ai",
    description: "Tackle logic, search, and intelligent decision-making.",
    icon: ShieldCheck,
    accent: "from-indigo-400 to-violet-600",
  },
  {
    title: "ML",
    slug: "ml",
    description: "Explore models, evaluation, and pattern recognition.",
    icon: PackagePlus,
    accent: "from-lime-400 to-emerald-600",
  },
  {
    title: "Cyber Security",
    slug: "cyber-security",
    description: "Study threat modeling, encryption, and defense tactics.",
    icon: Lock,
    accent: "from-rose-400 to-amber-600",
  },
  {
    title: "Web Technology",
    slug: "web-technology",
    description: "Build full stack awareness with APIs and browser flow.",
    icon: Code2,
    accent: "from-sky-400 to-cyan-600",
  },
];
