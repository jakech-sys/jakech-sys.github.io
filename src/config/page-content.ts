// Editable page prose and metadata. Layout/styling stay in routes and components.
export const pageContent = {
  index: {
    introduction: "I am pursuing an MSIT and building a foundation for infrastructure engineering.",
    focus:
      "I am interested in how networks, cloud platforms, and operating systems provide the foundations for dependable services and intelligent agent systems.",
    approachEyebrow: "AN ENGINEERING PRINCIPLE",
    approachDescription:
      "My work should make clear what I tested, what I observed, and what still requires verification.",
    opportunitiesEyebrow: "CONTACT",
    opportunitiesDescription:
      "I welcome conversations about infrastructure, cloud, networking, platform engineering, and the systems that support intelligent agents.",
    metadata: {
      title: "John Akech | Infrastructure, Platform & Agent Systems Engineering",
      description:
        "John Akech is an MSIT student at Carnegie Mellon University Africa exploring infrastructure, cloud, distributed systems, and agent systems engineering.",
    },
  },
  about: {
    eyebrow: "ABOUT JOHN",
    introduction:
      "I am pursuing the Master of Science in Information Technology Professional Track at Carnegie Mellon University Africa, where I am building a broad foundation in computing.",
    interests:
      "I am interested in how decisions at one layer shape another: network behavior affects service reliability, while operational choices influence security and recovery. I want to understand those connections rather than treat each technology in isolation. I am also exploring how intelligent agents depend on these same foundations to operate responsibly.",
    careerDirection:
      "My immediate goal is to prepare for infrastructure, cloud, networking, or platform engineering internships, where I can learn from experienced teams and contribute carefully scoped work. Over time, I hope to explore the infrastructure and operational practices that make intelligent agent systems reliable and secure.",
    learningApproach:
      "I approach new topics by asking how they work, testing assumptions where possible, and recording what I observe. I keep technical interests separate from skills I have demonstrated, and I want my practical understanding to grow through documented work.",
    questions: [
      {
        topic: "Reliability",
        prompt: "How do services behave when a component fails?",
      },
      {
        topic: "Security",
        prompt: "What should be protected, and how should access be limited?",
      },
      {
        topic: "Maintainability",
        prompt: "Can another person understand and operate the system?",
      },
    ],
    metadata: {
      title: "About John Akech | Infrastructure Engineering",
      description:
        "Meet John Akech, an MSIT student at Carnegie Mellon University Africa exploring computing infrastructure, cloud platforms, distributed systems, and agent engineering.",
    },
    title: "Curiosity, grounded in systems",
  },
  resume: {
    eyebrow: "PROFESSIONAL PROFILE",
    summary:
      "MSIT student at Carnegie Mellon University Africa with interests in computing infrastructure, cloud platforms, distributed systems, and agentic systems engineering. Focused on understanding how modern computing systems are built, connected, secured, automated, and operated at scale.",
    metadata: {
      title: "Résumé | John Akech",
      description:
        "John Akech's professional profile, MSIT education, and interests in infrastructure, platform, and agent systems engineering.",
    },
  },
  contact: {
    eyebrow: "CONTACT",
    introduction:
      "I welcome conversations about infrastructure engineering, cloud platforms, distributed systems, and the engineering foundations of intelligent agents.",
    metadata: {
      title: "Contact | John Akech",
      description:
        "Contact John Akech in Kigali, Rwanda about infrastructure, cloud, distributed systems, and platform engineering opportunities.",
    },
    title: "Good conversations start here",
  },
} as const;
