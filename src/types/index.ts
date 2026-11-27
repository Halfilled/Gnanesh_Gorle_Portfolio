export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  features: string[];
  techStack: string[];
  workflowSteps: { step: string; title: string; description: string; tech: string }[];
  liveDemo?: string;
  githubUrl: string;
  isVerified: boolean;
  accentColor: string;
  images?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  roomName: string;
  roomDesc: string;
  roomIcon: string;
  skills: {
    name: string;
    description: string;
    tags: string[];
    relatedProject?: string;
    level: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  dateOrMetric: string;
  category: 'Hackathon' | 'Leadership' | 'Competitive' | 'Certification';
  summary: string;
  impactDetails: string[];
  badge: string;
  accent: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  mode: string;
  summary: string;
  achievements: string[];
  skillsUsed: string[];
}

export interface BeyondCodeCard {
  id: string;
  title: string;
  category: string;
  abstractTheme: string;
  subtitle: string;
  description: string;
  visualGraphic: string; // SVG identifier or graphic type
  imagePath?: string;
  polaroidCaption?: string;
  tapeColor?: string;
  rotation?: string;
  palette: { primary: string; secondary: string; bg: string };
  coordinates: { x: number; y: number };
}
