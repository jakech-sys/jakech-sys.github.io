export interface ProfessionalExperience {
  organization: string;
  position: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate?: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
  accomplishments: string[];
}

// Add only authentic, verified entries.
export const experience: ProfessionalExperience[] = [];
