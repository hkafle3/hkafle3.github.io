// Project screenshots are imported so the build gives each file a name based on
// its contents. Replacing an image changes its URL, so nobody sees a cached copy.
import trailblazerImg from "./assets/projects/trailblazer.jpg";
import ratioImg from "./assets/projects/ratio.webp";
import gimliImg from "./assets/projects/gimli.webp";
import inspectarImg from "./assets/projects/inspectar.webp";
import type { IconType } from "react-icons";
import {
  SiPython, SiTypescript, SiJavascript, SiR, SiCplusplus, SiKotlin, SiRust,
  SiAnthropic, SiClaude, SiModelcontextprotocol, SiOllama, SiPandas,
  SiScikitlearn, SiPytorch, SiPostgresql, SiReact, SiNextdotjs, SiFastapi,
  SiGit, SiDocker, SiJupyter,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa6";
import { TbDatabase, TbBrandOpenai, TbFileTypeXls, TbChartBar } from "react-icons/tb";
import { LuSearch, LuBot } from "react-icons/lu";

// All site copy lives here so it is easy to edit in one place.
// Writing rules: plain and conversational, no colons or em dashes in sentences,
// no buzzwords, 2 to 3 short sentences per project.

export const site = {
  name: "Hardik Kafle",
  initials: "HPK",
  location: "Brooklyn, NY",
  email: "hpk.kafle@gmail.com",
  linkedin: "https://linkedin.com/in/hkafle",
  github: "https://github.com/hkafle3",
  resume: "/resume.pdf",
  intro:
    "NYU math and computer science grad from Brooklyn who builds AI tools and loves explaining how things work.",
};

export const about =
  "I recently graduated from NYU with a degree in mathematics and computer science. I love applied mathematics, especially in the security, climate and health domains. Lately I've been building AI tools at hackathons and on my own, and I'm most interested in work that mixes technical problem solving with working with people. Outside of that I'm into judo, rock climbing, hiking, guitar and poetry!";

export const education = {
  school: "New York University",
  degree: "BA Mathematics & Computer Science",
  date: "May 2026",
  interests: ["Quantum computing", "Applied mathematics"],
};

export type Link = { label: string; href: string };

export type Project = {
  title: string;
  tag: string;
  award?: string;
  description: string;
  stack: string[];
  image?: string;
  links: Link[];
};

export const projects: Project[] = [
  {
    title: "TrailBlazer",
    tag: "NASA telescope photo explorer",
    award: "OpenSpace Award, NASA Space Apps NYC 2026",
    description:
      "A free website to explore about 273,000 NASA telescope photos and spot moving comets. I built it with a team of 3, and we're presenting it at the Hayden Planetarium.",
    stack: ["JavaScript", "Cloudflare", "Python"],
    image: trailblazerImg,
    links: [
      { label: "Live site", href: "https://comet-hunt.comet-hunt.workers.dev" },
      { label: "GitHub", href: "https://github.com/hkafle3/Trailblazer" },
    ],
  },  {
    title: "Ratio",
    tag: "AI legal assistant",
    award: "2nd place, Columbia Law School FairTrial AI Hackathon",
    description:
      "An offline AI tool that checks trial records against international fair trial laws and points lawyers to the exact sentence behind every finding. It also has a case chat that cites its sources. Everything runs on one laptop with no internet.",
    stack: ["React", "Python", "SQLite", "Ollama"],
    image: ratioImg,
    links: [
      { label: "Live site", href: "https://ratio-fair-trial.vercel.app" },
      { label: "GitHub", href: "https://github.com/sahilkharel7/Ratio-Fair-Trial-Hackathon" },
    ],
  },  {
    title: "Gimli",
    tag: "Strength training tracker",
    description:
      "A sensor on the barbell and an iPhone app that log your workout for you, with no manual entry. The prototype streams motion over Bluetooth, and the app counts reps and logs each set on its own. I'm building it with a teammate.",
    stack: ["Swift", "SwiftUI", "Python", "Bluetooth LE"],
    image: gimliImg,
    links: [
      { label: "Live site", href: "https://gimli-labs.github.io/Gimli/" },
      {
        label: "Docs",
        href: "https://docs.google.com/document/d/1-rKeeaGmnTHwiKPxjOLUkd6rxhtiPMXWKxCNUu0urbI/edit",
      },
      { label: "GitHub", href: "https://github.com/hkafle3/Gimli" },
    ],
  },
  {
    title: "InspectAR",
    tag: "Smart glasses inspection",
    description:
      "Software for MicroLumin M6 smart glasses that walks inspectors through a checklist hands-free. It flags damage from a photo in 1 to 3 seconds and runs fully offline.",
    stack: ["Kotlin", "Python", "FastAPI", "Ollama"],
    image: inspectarImg,
    links: [{ label: "GitHub", href: "https://github.com/hkafle3/InspectAR" }],
  },];

export type Job = {
  role: string;
  org: string;
  place?: string;
  date?: string;
  description: string;
};

export const experience: Job[] = [
  {
    role: "Instructor",
    org: "Khan's Tutorial",
    place: "Queens, NY",
    date: "July 2022 to present",
    description:
      "Math and SAT tutoring for 500+ students. Helped improve SAT scores by 10% and helped hundreds get into their dream colleges.",
  },
  {
    role: "Business Implementation Lead",
    org: "NYU Hyperloop",
    date: "Sept 2024 to May 2025",
    description:
      "Built cost and timeline models from MTA ridership data for a proposed NYC to Long Island system. I worked with the engineering, business and policy teams.",
  },
  {
    role: "Research Editorial Assistant",
    org: "IJBAS",
    date: "July 2026 to present",
    description:
      "I review papers for the journal before they go out. I trace every reference and citation back to its source to make sure it really says what the paper claims it does.",
  },  {
    role: "Fundraising Analyst",
    org: "Belize Play It Forward",
    date: "Sept 2024 to May 2025",
    description:
      "Fundraising and donor data analysis for youth sports programs.",
  },

];

// Each row scrolls as its own conveyor belt. Rows are grouped by theme but
// not labelled, so keep them roughly equal in length.
export type Skill = { name: string; icon: IconType };
export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", icon: SiPython },
      { name: "SQL", icon: TbDatabase },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "R", icon: SiR },
      { name: "C/C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
      { name: "Kotlin", icon: SiKotlin },
      { name: "Rust", icon: SiRust },
    ],
  },
  {
    group: "AI",
    items: [
      { name: "Claude API", icon: SiAnthropic },
      { name: "OpenAI API", icon: TbBrandOpenai },
      { name: "Claude Code", icon: SiClaude },
      { name: "RAG", icon: LuSearch },
      { name: "AI agents", icon: LuBot },
      { name: "MCP", icon: SiModelcontextprotocol },
      { name: "Ollama", icon: SiOllama },
    ],
  },
  {
    group: "Data and web",
    items: [
      { name: "pandas", icon: SiPandas },
      { name: "scikit-learn", icon: SiScikitlearn },
      { name: "PyTorch", icon: SiPytorch },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "FastAPI", icon: SiFastapi },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Git", icon: SiGit },
      { name: "Docker", icon: SiDocker },
      { name: "AWS (S3, Athena)", icon: FaAws },
      { name: "Jupyter", icon: SiJupyter },
      { name: "Excel", icon: TbFileTypeXls },
      { name: "Tableau/Power BI", icon: TbChartBar },
    ],
  },
];

