export type ThemeVariant = 'emerald' | 'indigo' | 'teal';

export interface RoadmapStage {
  order: number;
  phase?: string | null;
  title: string;
  duration?: string | null;
  description?: string | null;
}

export interface PrivilegeItem {
  title: string;
  details: string[];
}

export interface BenefitGroup {
  title: string;
  description?: string | null;
  items: string[];
}

export interface CapstoneProject {
  note: string;
  description: string;
}

export interface CareerOutcomes {
  roles: string[];
  outputLevel: string | null;
  jobPlacementCommitment: string | null;
}

export interface EnrollmentInfo {
  websiteUrl: string;
  websiteLabel: string;
  keyword: string | null;
  instruction: string;
  schedule: string | null;
  conditions: string | null;
}

export interface ClassroomPhoto {
  src: string;
  caption: string;
  tag: string;
}

export interface ClassroomGallery {
  title: string;
  subtitle: string;
  photos: ClassroomPhoto[];
}

export interface FeedbackItem {
  name: string;
  role: string;
  cohort: string;
  quote: string;
  rating: number;
}

export interface FeedbackSectionData {
  title: string;
  subtitle: string;
  items: FeedbackItem[];
}

export interface ContactChannels {
  hotlineDisplay: string;
  hotlineTel: string;
  zaloDisplay: string;
  zaloUrl: string;
  consultationNote: string;
}

export interface ProgramData {
  id: string;
  themeVariant: ThemeVariant;
  shortLabel: string;
  brand: string;
  brandBadge: string;
  name: string;
  subtitle: string | null;
  slogan: string;
  description: string;
  announcementText: string;
  unavailableLabel: string;
  orientation: string[];
  messaging: string[];
  duration: string;
  learningFormat: string;
  totalSessions: string | null;
  classSize: string;
  techStack: string[];
  roadmapTitle: string;
  roadmapTotalNote: string | null;
  roadmap: RoadmapStage[];
  capstone: CapstoneProject | null;
  privilegesTitle: string;
  privileges: PrivilegeItem[];
  benefitsTitle: string | null;
  benefits: BenefitGroup[];
  classroomGallery: ClassroomGallery;
  feedback: FeedbackSectionData;
  outcomes: CareerOutcomes;
  enrollment: EnrollmentInfo;
  contact: ContactChannels;
}

export type ProgramId =
  | 'ai-engineer-360'
  | 'ai-mobile-app-engineer-pro'
  | 'embedded-iot-engineer';
