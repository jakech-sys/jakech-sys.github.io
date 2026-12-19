export interface Certification {
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  verificationUrl?: string;
  publicCredentialId?: string;
  badge?: string;
}

// Add only authentic, verified entries.
export const certifications: Certification[] = [];
