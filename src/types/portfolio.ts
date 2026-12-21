export type ProjectCategory =
  | 'Product Design'
  | 'UI/UX Design'
  | 'Branding'
  | 'Graphic Design'
  | 'Logo Design';

export type GraphicCategory =
  | 'Product Launch Campaigns'
  | 'E-commerce & Digital Campaigns'
  | 'Social Media Design'
  | 'Email Marketing'
  | 'Print & Editorial Design'
  | 'Creative Art Direction';

export interface DesignSystemToken {
  label: string;
  value: string;
}

export interface CaseStudyDetails {
  overview: {
    purpose: string;
    duration: string;
    role: string;
    team: string;
    contextNote: string;
  };
  problem: {
    statement: string;
    painPoints: string[];
  };
  research: {
    methods: string[];
    insights: string[];
  };
  strategy: {
    direction: string;
    priorities: string[];
  };
  process: {
    iaSummary: string;
    userFlowSteps: string[];
    wireframeNotes: string[];
  };
  design: {
    visualDirection: string;
    designSystemTokens: DesignSystemToken[];
    keyHighlights: string[];
  };
  validation: {
    approach: string;
    findings: string[];
    iterations: string[];
  };
  outcome: {
    summary: string;
    learnings: string[];
    nextSteps: string[];
  };
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  published?: boolean;
  projectNumber?: string;
  shortLabels?: string;
  roleScope?: string;
  graphicCategory?: GraphicCategory;
  workScope?: 'Commercial Work' | 'Self-Initiated Concept Project';
  aspectOrientation?: 'landscape' | 'portrait';
  projectType: string;
  subtitle: string;
  year: string;
  role: string;
  timeline: string;
  tools: string[];
  featured: boolean;
  order: number;
  coverImage: string;
  summary: string;
  deliverables: string[];
  designObjectives?: string[];
  campaignApplications?: string[];
  accessibilityNotes: string;
  caseStudy: CaseStudyDetails;
}

export interface CapabilityItem {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  linkedProjectSlug: string;
  linkedProjectLabel: string;
  scopeItems: string[];
}

export interface ResumeExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Commercial Experience' | 'Product Design Practice';
  highlights: string[];
}

export interface PortfolioProfile {
  name: string;
  title: string;
  location: string;
  availability: string;
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroDescription: string;
  disciplines: string[];
  introHeadline: string;
  introBody: string;
  tools: string[];
  email: string;
  linkedinUrl: string;
  responseExpectation: string;
  privacyNotice: string;
  resumeEducation: string;
  resumeExperience: ResumeExperienceItem[];
  capabilities: CapabilityItem[];
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: ProjectItem[];
}

export type InquiryType =
  | 'Job opportunity'
  | 'Freelance project'
  | 'Collaboration'
  | 'Other inquiry';

export interface InquiryItem {
  id: string;
  type: InquiryType;
  name: string;
  email: string;
  company: string;
  serviceInterest?: string;
  message: string;
  createdAt: string;
  status: 'new' | 'reviewed';
}
