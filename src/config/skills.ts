export type KnowledgeLevel =
  "Technical interest" | "Currently learning" | "Hands-on experience" | "Demonstrated competence";
export interface TechnicalSkill {
  name: string;
  level: KnowledgeLevel;
  evidenceUrl?: string;
}

// Add only verified skills; interests remain explicitly separate.
export const technicalSkills: TechnicalSkill[] = [];

export const focusAreas = [
  {
    id: "01",
    title: "Computing systems & infrastructure",
    icon: "server",
    summary: "Understanding the foundations that computing systems depend on.",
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
    title: "Cloud & distributed systems",
    icon: "cloud",
    summary: "Exploring how systems scale, coordinate, and stay available.",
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
    title: "Networking & cybersecurity",
    icon: "network",
    summary: "Learning how systems communicate and how to secure those connections.",
    topics: [
      "TCP/IP",
      "DNS",
      "HTTP & HTTPS",
      "Routing & switching",
      "Network architecture",
      "Packet analysis",
      "Firewalls",
      "Network security",
      "Identity & access management",
      "TLS & PKI",
      "Security hardening",
    ],
  },
  {
    id: "04",
    title: "Software engineering & automation",
    icon: "code",
    summary: "Developing repeatable processes with code and configuration.",
    topics: [
      "Python",
      "Bash",
      "Git",
      "GitHub",
      "Software engineering fundamentals",
      "Infrastructure as Code",
      "Terraform",
      "Ansible",
      "Configuration management",
    ],
  },
  {
    id: "05",
    title: "Containers & orchestration",
    icon: "boxes",
    summary: "Studying how applications are packaged, deployed, and connected.",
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
    title: "Reliability & observability",
    icon: "activity",
    summary: "Understanding system behavior, failures, and recovery.",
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
] as const;
