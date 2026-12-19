export type KnowledgeLevel =
  "Technical Interest" | "Currently Learning" | "Hands-on Experience" | "Demonstrated Competence";

export interface TechnicalSkill {
  name: string;
  level: KnowledgeLevel;
  evidenceUrl?: string;
}

// Add only verified skills; interests remain explicitly separate.
export const technicalSkills: TechnicalSkill[] = [];

interface TopicFocusArea {
  id: string;
  title: string;
  icon: "server" | "cloud" | "network" | "code" | "boxes" | "activity";
  summary: string;
  topics: readonly string[];
}

export interface AgentLifecycleStage {
  id: "build" | "deploy" | "govern" | "optimize";
  title: string;
  action: string;
  description: string;
  topics: readonly string[];
}

interface LifecycleFocusArea {
  id: string;
  title: string;
  icon: "workflow";
  summary: string;
  stages: readonly AgentLifecycleStage[];
}

export type FocusArea = TopicFocusArea | LifecycleFocusArea;

export const focusAreas = [
  {
    id: "01",
    title: "Computing Systems & Infrastructure",
    icon: "server",
    summary:
      "Understanding the computing foundations, infrastructure components, and operating environments that modern software depends on.",
    topics: [
      "Linux",
      "Operating Systems",
      "Computer Architecture",
      "Server Administration",
      "Virtualization",
      "Compute Infrastructure",
      "Storage Systems",
      "Systems Troubleshooting",
    ],
  },
  {
    id: "02",
    title: "Cloud & Distributed Systems",
    icon: "cloud",
    summary:
      "Exploring how computing systems distribute workloads, coordinate resources, scale, and maintain availability.",
    topics: [
      "Amazon Web Services (AWS)",
      "Microsoft Azure",
      "Google Cloud",
      "Cloud Architecture",
      "Distributed Computing",
      "Distributed Storage",
      "Replication",
      "Consistency",
      "Concurrency",
      "Scalability",
      "Load Balancing",
      "Fault Tolerance",
      "High Availability",
    ],
  },
  {
    id: "03",
    title: "Networking & Cybersecurity",
    icon: "network",
    summary:
      "Understanding how computing systems communicate and how their connections, identities, resources, and data can be secured.",
    topics: [
      "TCP/IP",
      "DNS",
      "HTTP & HTTPS",
      "Routing & Switching",
      "Network Architecture",
      "Packet Analysis",
      "Firewalls",
      "Network Security",
      "Identity & Access Management",
      "TLS & PKI",
      "Zero Trust Architecture",
      "Security Hardening",
    ],
  },
  {
    id: "04",
    title: "Software Engineering & Automation",
    icon: "code",
    summary:
      "Exploring how software, scripting, and declarative configuration enable repeatable and maintainable engineering processes.",
    topics: [
      "Python",
      "Bash",
      "Git",
      "GitHub",
      "Software Engineering Fundamentals",
      "Backend Systems",
      "Infrastructure as Code",
      "Terraform",
      "Ansible",
      "Configuration Management",
      "Infrastructure Automation",
    ],
  },
  {
    id: "05",
    title: "Containers & Orchestration",
    icon: "boxes",
    summary:
      "Studying how applications are packaged, deployed, coordinated, connected, and managed across computing environments.",
    topics: [
      "Docker",
      "Kubernetes",
      "Container Networking",
      "Container Orchestration",
      "Application Deployment",
      "Service Discovery",
      "Workload Management",
      "Resource Management",
    ],
  },
  {
    id: "06",
    title: "Reliability & Observability",
    icon: "activity",
    summary:
      "Understanding system behavior, operational failures, performance, recovery, and the engineering practices that support dependable services.",
    topics: [
      "DevOps",
      "CI/CD",
      "GitHub Actions",
      "Platform Engineering",
      "Site Reliability Engineering (SRE)",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Logging",
      "Metrics",
      "Distributed Tracing",
      "Incident Management",
      "Performance Engineering",
      "AIOps",
    ],
  },
  {
    id: "07",
    title: "AI Agents & Agentic Systems Engineering",
    icon: "workflow",
    summary:
      "Exploring how intelligent agents are developed, deployed, secured, governed, and optimized within modern computing infrastructure.",
    stages: [
      {
        id: "build",
        title: "Development & Evaluation",
        action: "Build",
        description:
          "Design agent architectures, coordinate tools and agents, and evaluate task and response quality.",
        topics: [
          "AI Agents",
          "Large Language Models (LLMs)",
          "Agents CLI",
          "Agent Development Kit (ADK)",
          "Agent Architecture",
          "Agent Orchestration",
          "Multi-Agent Systems",
          "Tool Integration",
          "Function Calling",
          "Kubernetes Investigation & Diagnostics",
          "Agent Testing",
          "Agent Evaluation",
          "LLM-as-a-Judge Evaluation",
        ],
      },
      {
        id: "deploy",
        title: "Deployment & Scalability",
        action: "Deploy & Scale",
        description:
          "Explore managed and containerized runtimes, session continuity, and scalable infrastructure. MCP standardizes connections to tools and external systems; secure access still requires appropriate authentication, authorization, permissions, and policy enforcement.",
        topics: [
          "Agent Runtime",
          "Google Kubernetes Engine (GKE)",
          "Cloud Run",
          "Serverless Computing",
          "Containerized Agent Deployment",
          "Model Context Protocol (MCP)",
          "Secure Kubernetes Tool Integration",
          "Agent Session Management",
          "Memory Bank",
          "Cross-Session Memory",
          "Agent Infrastructure Scalability",
        ],
      },
      {
        id: "govern",
        title: "Security & Governance",
        action: "Govern",
        description:
          "Treat identity, bounded tool access, policy, auditability, and human oversight as essential to dependable intelligent systems.",
        topics: [
          "Agent Identity",
          "Secure Production Identity Framework for Everyone (SPIFFE)",
          "Workload Identity",
          "Zero Trust Architecture",
          "Keyless Authentication",
          "Short-Lived Credentials",
          "Agent Gateway",
          "Least-Privilege Access",
          "Tool Authorization",
          "Approved and Denied Tool Policies",
          "Governance Policies",
          "Auditability",
          "Human Oversight",
        ],
      },
      {
        id: "optimize",
        title: "Observability & Optimization",
        action: "Optimize",
        description:
          "Apply established observability, reliability, and platform practices to agent execution, performance, cost, and operational governance.",
        topics: [
          "Agent observability",
          "Cloud Trace",
          "Cloud Logging",
          "Cloud Monitoring",
          "OpenTelemetry",
          "Agent execution tracing",
          "Tool-call monitoring",
          "Agent performance evaluation",
          "Latency optimization",
          "Token consumption analysis",
          "Token budgets",
          "Execution time budgets",
          "Cost optimization",
          "Governance documentation",
          "Operational reliability",
        ],
      },
    ],
  },
] as const satisfies readonly FocusArea[];

export const engineeringStages = [
  {
    id: "01",
    title: "Understand foundations",
    description: "Start with the systems and networks that computing depends on.",
    areaIds: ["01", "03"],
  },
  {
    id: "02",
    title: "Build platforms",
    description: "Study software, cloud, containers, and distributed services.",
    areaIds: ["02", "04", "05"],
  },
  {
    id: "03",
    title: "Develop intelligent systems",
    description: "Explore how agents are engineered across their lifecycle.",
    areaIds: ["07"],
  },
  {
    id: "04",
    title: "Secure and operate",
    description: "Connect platform reliability, observability, and AIOps.",
    areaIds: ["06"],
  },
] as const;

export function getFocusAreaHighlights(area: FocusArea, limit = 3): string[] {
  if ("topics" in area) return area.topics.slice(0, limit);
  return area.stages.map((stage) => stage.action);
}
