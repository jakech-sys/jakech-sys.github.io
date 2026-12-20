export interface Education {
  university: string;
  degree: string;
  abbreviation: string;
  track?: string;
  graduation: number;
  location?: string;
  startDate?: string;
  endDate?: string;
  specialization?: string;
}

// New qualifications appear on every page that uses the shared education section.
export const education: Education[] = [
  {
    university: "Carnegie Mellon University Africa",
    degree: "Master of Science in Information Technology (MSIT)",
    abbreviation: "MSIT",
    track: "Professional Track",
    graduation: 2028,
    location: "Kigali, Rwanda",
  },
  {
    university: "African Leadership University",
    degree: "Bachelor of Science in Software Engineering",
    abbreviation: "BSc",
    graduation: 2026,
    startDate: "January 2023",
    endDate: "July 2026",
    specialization: "Machine Learning",
  },
];
