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

export interface PricingInfo {
  originalFee: string | null;
  discountedFee: string | null;
  promoDeadline: string | null;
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

export interface ProgramData {
  id: string;
  shortLabel: string;
  brand: string;
  brandBadge: string;
  name: string;
  subtitle: string | null;
  slogan: string;
  description: string;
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
  outcomes: CareerOutcomes;
  pricing: PricingInfo;
  enrollment: EnrollmentInfo;
}

export interface ProgramsCatalog {
  meta: {
    title: string;
    subtitle: string;
    unavailableLabel: string;
    primaryWebsite: string;
    announcementText: string;
  };
  programs: ProgramData[];
}
