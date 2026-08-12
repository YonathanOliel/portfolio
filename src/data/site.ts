export const site = {
  name: "Yonathan Oliel",
  altName: "Jhonny",
  role: "Solutions Engineer",
  location: "Tel Aviv, Israel",
  email: "jhonnyoliel@gmail.com",
  phone: "050 740 4651",
  linkedin: "https://www.linkedin.com/in/jhonny-oliel",
  github: "https://github.com/YonathanOliel",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  // Kept deliberately plain. It says what I do, not how special I am.
  headline: "I build the plumbing behind data platforms, then help the people using them.",
  sub: "Solutions Engineer with a real DevOps and data platform background. I spend most of my time between the infrastructure and the people who depend on it, turning messy technical problems into things teams can actually use.",
  quickFacts: [
    "Cloud native data platform, 5,000+ datasets",
    "80+ enterprise users supported directly",
    "Computer Science background",
  ],
};

export const about = {
  paragraphs: [
    "I started on the engineering side, building the DevOps backbone for a large internal data platform in the Matzpen unit. CI/CD from scratch, Kubernetes and OpenShift, Helm, monitoring, the parts that are invisible when they work and very loud when they do not.",
    "The more I owned those systems, the more I ended up sitting with the people using them. Demos, onboarding, debugging someone's access problem at 9am, then feeding what I learned back into the product. That mix is the part I actually enjoy: I like taking a vague complaint and following it down to the architecture decision that caused it.",
    "So my work sits in two places at once. Technical enough to design and run the platform, close enough to the users to know why any of it matters. That is the space Solutions Engineering lives in, and it is where I am strongest.",
  ],
  principles: [
    {
      title: "Start with the problem",
      body: "I try not to reach for a technology until I understand what is actually breaking for someone. Most of the good decisions come from that first step.",
    },
    {
      title: "Own it end to end",
      body: "I was trusted to own platform components from pipeline design through storage and production incidents. I like carrying something the whole way, not just the fun middle part.",
    },
    {
      title: "Make it usable",
      body: "A system nobody understands is a system nobody uses. A lot of my impact came from documentation, enablement and removing friction, not just from code.",
    },
  ],
  quote:
    "When architecture is planned badly, the problem is never only technical. It shows up in how stable the system stays, in the customer experience, and in how easily teams can keep moving.",
};

export type Capability = {
  group: string;
  note: string;
  items: string[];
};

export const capabilities: Capability[] = [
  {
    group: "Solutions Engineering",
    note: "The part where a customer problem becomes an architecture.",
    items: [
      "Solutions Engineering",
      "Technical Customer Success",
      "Technical discovery",
      "Solution design",
      "System architecture",
      "Technical demos and enablement",
      "Onboarding",
      "Requirements into PRD input",
      "Stakeholder management",
      "Technical writing",
      "Root cause analysis",
    ],
  },
  {
    group: "Infrastructure and DevOps",
    note: "The backbone I built and operated day to day.",
    items: [
      "Kubernetes",
      "OpenShift",
      "Docker",
      "Helm charts",
      "YAML",
      "GitLab CI/CD",
      "CI/CD pipeline design",
      "Platform engineering",
      "Infrastructure as code",
      "Airflow",
      "Grafana",
      "Splunk",
      "Linux",
      "Bash",
    ],
  },
  {
    group: "Data Platforms",
    note: "Where the datasets actually live.",
    items: [
      "Data lakes and Amazon S3",
      "Trino",
      "Apache Kafka",
      "OpenMetadata",
      "Metadata modeling",
      "Elastic Stack (ELK)",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQL",
      "Iceberg",
      "Hive",
      "RBAC and data governance",
    ],
  },
  {
    group: "Teaching and communication",
    note: "Years of explaining technical things to people who are not in the room yet.",
    items: [
      "Academic tutoring",
      "Python instruction",
      "Workshop facilitation",
      "Public speaking",
      "Curriculum development",
      "Mentoring",
      "Technical training",
    ],
  },
  {
    group: "AI and automation",
    note: "Mostly self driven projects over the past year.",
    items: [
      "LLM applications",
      "Provider abstraction layers",
      "RAG and semantic search",
      "MCP integrations",
      "Python and TypeScript",
      "Workflow automation",
    ],
  },
];

// Computer science fundamentals from my degree and tutoring.
export const foundations: string[] = [
  "Algorithms",
  "Data structures",
  "Discrete mathematics",
  "Theory of computation",
  "Computer architecture",
  "Computer networking",
  "Object oriented programming",
  "Software development",
];

// Languages, frameworks and tools I have worked with but do not lead with day to day.
export const alsoWorkedWith: string[] = [
  "Java",
  "JavaScript",
  "C",
  "C++",
  "HTML and CSS",
  "Node.js",
  "Flask",
  "Django",
  "FastAPI",
  "Pandas",
  "Kivy",
  "Bootstrap",
  "jQuery",
  "PHP",
  "Kali Linux",
  "Ethical hacking",
];

export type Interest = { title: string; body: string };

export const interests: Interest[] = [
  {
    title: "Teaching people to code",
    body: "Alongside the platform work I tutored computer science students in Java, data structures and algorithms, and taught Python to kids as a technology instructor. Explaining a hard idea in plain language is still one of my favorite parts of the job.",
  },
  {
    title: "Building with LLMs and agents",
    body: "Most of my spare time this past year went into AI projects: a job search agent, a car diagnosis assistant, MCP tools. I learn this by shipping small things and watching where they break.",
  },
  {
    title: "Thinking in architecture",
    body: "I like the moment a vague problem turns into boxes and arrows. Good architecture is quiet. You mostly notice it when it is missing.",
  },
];

export type RoleFamily = { family: string; note: string; titles: string[] };

// Framed as a few coherent role families, not a wall of job titles.
export const rolesIntro =
  "My work sits between engineering and the people using it, so a few role families fit naturally. These are the ones where I add the most value.";

export const roleFamilies: RoleFamily[] = [
  {
    family: "Platform and DevOps",
    note: "Building and running the infrastructure, pipelines and observability behind a platform.",
    titles: [
      "DevOps Engineer",
      "Platform Engineer",
      "Kubernetes and OpenShift Engineer",
      "Cloud Infrastructure Engineer",
      "Site Reliability Engineer",
      "CI/CD and Automation Engineer",
    ],
  },
  {
    family: "Solutions Engineering and Architecture",
    note: "Turning a customer problem into an architecture, then helping the team actually adopt it.",
    titles: [
      "Solutions Engineer",
      "Technical Solutions Engineer",
      "Solutions Architect",
      "Technical Consultant",
      "Customer Solutions Engineer",
    ],
  },
  {
    family: "Data Platform",
    note: "The storage, catalog and pipelines that make large datasets usable.",
    titles: [
      "Data Platform Engineer",
      "Data Infrastructure Engineer",
      "DataOps Engineer",
      "Cloud Data Engineer",
    ],
  },
  {
    family: "Technical Customer and Product",
    note: "Sitting between the platform and the people who depend on it.",
    titles: [
      "Technical Customer Success",
      "Technical Account Manager",
      "Customer Success Engineer",
      "Technical Product Manager",
      "Developer Experience Engineer",
    ],
  },
];

export type Metric = { value: string; label: string };

export const impact: Metric[] = [
  { value: "30%", label: "fewer support tickets after building the documentation and enablement system" },
  { value: "60%", label: "less time spent searching for data once the catalog was in place" },
  { value: "20%", label: "less storage used after an automated compression job" },
  { value: "5,000+", label: "datasets running through the platform I helped operate" },
];

export type CaseStudy = {
  id: string;
  title: string;
  oneLiner: string;
  tags: string[];
  challenge: string;
  role: string;
  solution: string;
  decision: string;
  impact: string[];
  stack: string[];
  diagram: "catalog" | "cicd" | "liaison";
};

export const caseStudies: CaseStudy[] = [
  {
    id: "data-catalog",
    title: "A data catalog for a platform nobody could search",
    oneLiner: "5,000+ datasets, and no reliable way to find the right one.",
    tags: ["Data Platform", "Search", "Solutions"],
    challenge:
      "The platform had grown to thousands of datasets. People knew the data they needed was in there somewhere, they just could not find it. The complaint kept coming back in different forms: wrong dataset, duplicated work, long back and forth with the teams who happened to know where things lived.",
    role:
      "I was the one hearing the complaints and running the platform, so I picked it up. I specified the need from the recurring user pain, then built the catalog on ELK and OpenMetadata with the indexing and metadata modeling behind it.",
    solution:
      "A catalog layer that indexed and modeled metadata across every dataset, so a user could search and actually land on the right thing instead of asking a person. It closed the loop between the raw storage and the humans who needed to reason about it.",
    decision:
      "The interesting call was treating this as a discovery and metadata problem, not a UI problem. Making the datasets describe themselves was what removed the bottleneck. A prettier search box over bad metadata would have changed nothing.",
    impact: [
      "Cut data search time by 60% for the operational users",
      "Removed the dataset visibility bottleneck that generated repeat questions",
    ],
    stack: ["Elasticsearch", "Kibana", "OpenMetadata", "Python", "Metadata modeling"],
    diagram: "catalog",
  },
  {
    id: "cicd",
    title: "CI/CD from scratch for the data lake services",
    oneLiner: "Manual releases replaced with one repeatable automated flow.",
    tags: ["DevOps", "Kubernetes", "Automation"],
    challenge:
      "Releases for the data lake services were manual. Every change carried the friction and risk that comes with doing things by hand, and it did not scale as the platform grew.",
    role:
      "I architected and built the pipelines from the ground up for the data lake services, then owned them. Helm charts, Kubernetes manifests, the Docker images, all of it.",
    solution:
      "GitLab CI/CD pipelines that build the Docker images, package the services with Helm and deploy them onto the OpenShift cluster automatically. A change goes in and comes out the other side deployed, the same way every time.",
    decision:
      "I leaned hard on Helm and templated manifests so the services stayed consistent instead of each one drifting into its own snowflake. Consistency was worth more here than cleverness.",
    impact: [
      "Replaced manual releases with a repeatable, fully automated flow",
      "Made deployments predictable across the data lake services",
    ],
    stack: ["GitLab CI/CD", "Helm", "Docker", "OpenShift", "Kubernetes"],
    diagram: "cicd",
  },
  {
    id: "liaison",
    title: "Being the person between the platform and its users",
    oneLiner: "80+ enterprise users, one technical point of contact.",
    tags: ["Solutions", "Customer Success", "Product"],
    challenge:
      "The platform was capable but not obvious. Users hit architecture, storage and access problems constantly, and every one of those turned into a ticket that pulled engineering away from building.",
    role:
      "I became the primary technical liaison for the users. I ran demos and enablement sessions, resolved the architecture and access issues directly, and built a full documentation system so people could help themselves.",
    solution:
      "Two moving parts. Enablement and documentation on one side, so common problems stopped becoming tickets. A feedback loop on the other side, where recurring pain got translated into structured proposals and PRD input, and some of that shipped as real features.",
    decision:
      "I treated tickets as signal, not noise. Patterns in what people got stuck on told me exactly what to document and what to push into the product. That is what turned support work into product work.",
    impact: [
      "Cut ticket volume by 30% through documentation and enablement",
      "Turned recurring pain points into shipped features, including a compartmentalization redesign",
    ],
    stack: ["Technical enablement", "Documentation", "Grafana", "Splunk", "PRD input"],
    diagram: "liaison",
  },
];

export type Project = {
  name: string;
  repo: string;
  blurb: string;
  stack: string[];
  status: string;
  kind: "AI" | "Web" | "Tooling";
};

export const projects: Project[] = [
  {
    name: "AI Job Agent Israel",
    repo: "https://github.com/YonathanOliel/ai-job-agent-israel",
    blurb:
      "A personal job search agent for the Israeli market, not another job board. You upload a resume once, it builds a career profile, finds matching roles, explains why each one fits and ranks them by real chance of getting hired. Hebrew first, full RTL.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Prisma", "RAG", "LLM providers"],
    status: "In active development",
    kind: "AI",
  },
  {
    name: "CarGPT",
    repo: "https://github.com/YonathanOliel/cargpt",
    blurb:
      "An AI assistant for car maintenance built as a B2B2C product for drivers and garages. Free text symptoms go in, a probabilistic diagnosis comes out, with safety guardrails so brakes and steering never get downplayed. Clean architecture and a provider agnostic AI layer.",
    stack: ["TypeScript", "NestJS", "Next.js 14", "JWT and RBAC", "AI abstraction"],
    status: "Foundation and hardening done",
    kind: "AI",
  },
  {
    name: "Shopify MCP server",
    repo: "https://github.com/YonathanOliel/shopify-mcp-v1",
    blurb:
      "Exploring the Model Context Protocol by wiring a Shopify integration an AI agent can call directly. Mostly a way to learn how MCP tools behave in practice.",
    stack: ["Python", "MCP"],
    status: "Learning project",
    kind: "Tooling",
  },
  {
    name: "MERN Estate",
    repo: "https://github.com/YonathanOliel/mern-estate",
    blurb:
      "A full stack real estate app with auth, listings and search. A solid run through the MERN stack from database to UI.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind"],
    status: "Personal project",
    kind: "Web",
  },
];

export const footer = {
  note: "Built by hand with React, Vite and Tailwind. No template.",
};
