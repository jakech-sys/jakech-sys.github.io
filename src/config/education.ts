export interface Education {
  university: string;
  degree: string;
  abbreviation: string;
  track: string;
  graduation: number;
  location: string;
}

// New genuine qualifications appear on About and Résumé automatically.
export const education: Education[] = [
  {
    university: "Carnegie Mellon University Africa",
    degree: "Master of Science in Information Technology (MSIT)",
    abbreviation: "MSIT",
    track: "Professional Track",
    graduation: 2028,
    location: "Kigali, Rwanda",
  },
];
