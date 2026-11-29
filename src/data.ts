// All site copy lives here so it is easy to edit in one place.
// Writing rules: plain and conversational, no colons or em dashes in sentences,
// no buzzwords, 2 to 3 short sentences per project.

export const site = {
  name: "Hardik Kafle",
  initials: "HK",
  location: "Brooklyn, NY",
  email: "hpk.kafle@gmail.com",
  linkedin: "https://linkedin.com/in/hkafle",
  github: "https://github.com/hkafle3",
  resume: "/resume.pdf",
  intro:
    "Math and computer science grad from NYU who builds AI tools and likes explaining how things work.",
};

export const about =
  "I studied mathematics and computer science at NYU and graduated in May 2026. I like hard problems, especially where math turns into something people can actually use. I've spent four years teaching math, so I'm used to explaining a concept based on someone's background. Lately I've been building AI tools at hackathons and on my own, and I'm most interested in work that mixes technical problem solving with working with people. Outside of that I do judo, rock climbing, hiking, guitar and write poetry.";

export const education = {
  school: "New York University",
  degree: "BA Mathematics & Computer Science",
  date: "May 2026",
  notes: ["Major GPA 3.9", "Dean's List"],
  interests: [
    "Cryptography",
    "Algebra and number theory",
    "Optimization",
    "Machine learning",
  ],
};

export type Link = { label: string; href: string };

export type Project = {
  title: string;
  tag: string;
  description: string;
  stack: string[];
  image?: string;
  links: Link[];
};

export const projects: Project[] = [
  {
    title: "Ratio",
    tag: "2nd place, Columbia Law School FairTrial AI Hackathon",
    description:
      "An offline AI tool that checks trial records against international fair trial laws and points lawyers to the exact sentence behind every finding. It also has a case chat that cites its sources. Everything runs on one laptop with no internet.",
    stack: ["React", "Python", "SQLite", "Ollama"],
    image: "/images/ratio.webp",
    links: [
      // [ADD LINK] swap in a demo or write-up if you have one
      { label: "GitHub", href: "https://github.com/sahilkharel7/Ratio-Fair-Trial-Hackathon" },
    ],
  },
  {
    title: "TrailBlazer",
    tag: "OpenSpace Award, NASA Space Apps NYC 2026",
    description:
      "A free website to explore about 273,000 NASA telescope photos and spot moving comets. I built it with a team of 3, and we're presenting it at the Hayden Planetarium.",
    stack: ["JavaScript", "Cloudflare", "Python"],
    image: "/images/trailblazer.jpg",
    links: [
      { label: "Live site", href: "https://comet-hunt.comet-hunt.workers.dev" },
      { label: "GitHub", href: "https://github.com/hkafle3/Trailblazer" },
    ],
  },
  {
    title: "InspectAR",
    tag: "Smart glasses inspection",
    description:
      "Software for MicroLumin M6 smart glasses that walks inspectors through a checklist hands-free. It flags damage from a photo in 1 to 3 seconds and runs fully offline.",
    stack: ["Kotlin", "Python", "FastAPI", "Ollama"],
    image: "/images/inspectar.webp",
    links: [{ label: "GitHub", href: "https://github.com/hkafle3/InspectAR" }],
  },
  {
    title: "American Squeeze",
    tag: "Cost of living data",
    description:
      "A data pipeline that pulls three federal data sources into one PostgreSQL database. I use it for cost of living analysis.",
    stack: ["Python", "SQL", "PostgreSQL"],
    links: [{ label: "GitHub", href: "https://github.com/hkafle3/AmericanSqueeze" }],
  },
  {
    title: "IronLung",
    tag: "Rust inference engine",
    description:
      "A neural network inference engine I wrote by hand in Rust for a chest X-ray pneumonia classifier. I also built an attack that flips its predictions with tiny changes to the image.",
    stack: ["Rust", "PyTorch"],
    image: "/images/ironlung.webp",
    links: [{ label: "GitHub", href: "https://github.com/hkafle3/IronLung" }],
  },
  {
    title: "HODIT",
    tag: "Medical diagnosis engine",
    description:
      "A medical diagnosis engine built on Naive Bayes. It reaches 92.9% top-1 accuracy.",
    stack: ["Python", "Naive Bayes"],
    // [ADD LINK] the HODIT repo is private right now
    links: [],
  },
];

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
      "Math and SAT tutoring for 500+ students. I tracked their results to find where they were falling behind, and SAT scores went up by 10%+.",
  },
  {
    role: "Business Implementation Lead",
    org: "NYU Hyperloop",
    date: "Sept 2024 to May 2025",
    description:
      "Built cost and timeline models from MTA ridership data for a proposed NYC to Long Island system. I worked with the engineering, business and policy teams.",
  },
  {
    role: "Fundraising Analyst (volunteer)",
    org: "Belize Play It Forward",
    date: "Sept 2024 to May 2025",
    description:
      "Fundraising and donor data analysis for youth sports programs.",
  },
  {
    role: "Volunteer Reviewer",
    org: "Academic journal",
    description: "Checking references and citations.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "SQL", "TypeScript/JavaScript", "R", "C/C++", "Java", "Kotlin", "Rust"],
  },
  {
    group: "AI",
    items: ["Claude and OpenAI APIs", "RAG", "AI agents", "MCP", "Ollama", "Claude Code"],
  },
  {
    group: "Data and web",
    items: [
      "pandas",
      "scikit-learn",
      "PyTorch",
      "PostgreSQL",
      "React",
      "Next.js",
      "FastAPI",
      "Excel",
      "Tableau/Power BI",
    ],
  },
  {
    group: "Tools",
    items: ["Git", "Docker", "AWS (S3, Athena)", "Jupyter"],
  },
];

export const awards = [
  { title: "OpenSpace Award", detail: "NASA Space Apps Challenge NYC", year: "2026" },
  { title: "2nd place", detail: "Columbia Law School FairTrial AI Hackathon", year: "2026" },
  { title: "Dean's List", detail: "NYU", year: "" },
];
