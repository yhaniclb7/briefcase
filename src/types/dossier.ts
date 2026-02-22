export interface DossierInput {
  personName: string;
  companyName: string;
  role?: string;
  linkedinUrl?: string;
  context?: string;
}

export interface DossierSection {
  title: string;
  icon: string;
  content: string[];
}

export interface Dossier {
  id: string;
  input: DossierInput;
  generatedAt: string;
  sections: {
    personBio: DossierSection;
    companyOverview: DossierSection;
    recentNews: DossierSection;
    talkingPoints: DossierSection;
    keyQuestions: DossierSection;
    dealAngles: DossierSection;
  };
  prepTimeSaved: number; // minutes
}

export interface DossierHistoryEntry {
  id: string;
  personName: string;
  companyName: string;
  generatedAt: string;
  dossier: Dossier;
}
