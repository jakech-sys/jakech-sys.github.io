export type KnowledgeLevel =
  "Technical interest" | "Currently learning" | "Hands-on experience" | "Demonstrated competence";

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
    summary: "Understanding the computing foundations on which reliable services depend.",
    topics: [
      "Linux",
      "Operating systems",
      "Computer architecture",
      "Server administration",
      "Virtualization",
      "Storage systems",
      "Systems troubleshooting",
    ],
  },
  {
    id: "02",
    title: "Cloud & Distributed Systems",
    icon: "cloud",
    summary: "Exploring how distributed services scale, coordinate, and remain available.",
    topics: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Distributed computing",
      "Distributed storage",
      "Replication",
      "Consistency",
      "Concurrency",
      "Scalability",
      "Load balancing",
      "Fault tolerance",
      "High availability",
    ],
  },
  {
    id: "03",
    title: "Networking & Cybersecurity",
    icon: "network",
    summary: "Studying how systems communicate and how those connections are secured.",
    topics: [
      "TCP/IP",
      "DNS",
      "HTTP and HTTPS",
      "Routing and switching",
      "Network architecture",
      "Packet analysis",
      "Firewalls",
      "Network security",
      "Identity and access management",
      "TLS and PKI",
      "Security hardening",
    ],
  },
  {
    id: "04",
    title: "Software Engineering & Automation",
    icon: "code",
    summary: "Developing repeatable processes through software and infrastructure automation.",
    topics: [
      "Python",
      "Bash",
      "Git",
      "GitHub",
      "Software engineering fundamentals",
      "Infrastructure as code",
      "Terraform",
      "Ansible",
      "Configuration management",
    ],
  },
  {
    id: "05",
    title: "Containers & Orchestration",
    icon: "boxes",
    summary: "Learning how applications are packaged, deployed, and connected.",
    topics: [
      "Docker",
      "Kubernetes",
      "Container networking",
      "Container orchestration",
      "Application deployment",
      "Service discovery",
    ],
  },
  {
    id: "06",
    title: "Reliability & Observability",
    icon: "activity",
    summary: "Understanding system behavior, service health, failures, and recovery.",
    topics: [
      "CI/CD",
      "GitHub Actions",
      "Platform engineering",
      "Site Reliability Engineering",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Logging",
      "Metrics",
      "Distributed tracing",
      "Incident management",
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
          "Artificial intelligence agents",
          "Large language models (LLMs)",
          "Google Agents CLI",
          "Agent Development Kit (ADK)",
          "Agent architecture",
          "Agent orchestration",
          "Multi-agent systems",
          "Tool integration and function calling",
          "Kubernetes investigation and diagnostic tools",
          "Agent evaluation",
          "LLM-as-a-Judge evaluation",
          "Agent testing",
          "Task and response quality evaluation",
        ],
      },
      {
        id: "deploy",
        title: "Deployment & Scalability",
        action: "Deploy & Scale",
        description:
          "Explore managed and containerized runtimes, session continuity, and scalable infrastructure. MCP standardizes connections to tools and external systems; secure access still requires appropriate authentication, authorization, permissions, and policy enforcement.",
        topics: [
          "Agent Runtime (Google Cloud)",
          "Google Kubernetes Engine (GKE)",
          "Google Cloud Run",
          "Serverless agent deployment",
          "Containerized agent deployment",
          "Model Context Protocol (MCP)",
          "Secure integration with Kubernetes clusters",
          "Agent session management",
          "Memory Bank (Google Cloud)",
          "Cross-session memory",
          "Agent infrastructure scalability",
        ],
      },
      {
        id: "govern",
        title: "Security & Governance",
        action: "Govern",
        description:
          "Treat identity, bounded tool access, policy, auditability, and human oversight as essential to dependable intelligent systems.",
        topics: [
          "Agent Identity (Google Cloud)",
          "Secure Production Identity Framework for Everyone (SPIFFE)",
          "Zero Trust architecture",
          "Keyless authentication",
          "Short-lived workload credentials",
          "Identity and Access Management (IAM)",
          "Least-privilege access",
          "Agent Gateway (Google Cloud)",
          "Tool authorization",
          "Approved and denied tool policies",
          "Governance policies",
          "Auditability",
          "Human oversight",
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
          "Google Cloud Trace",
          "Google Cloud Logging",
          "Google Cloud Monitoring",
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
