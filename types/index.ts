// ===== RESUME TYPES =====
export interface Resume {
  id: string;
  fileName: string;
  fileType: "pdf" | "docx";
  text: string;
  contact?: ContactInfo;
  sections?: ParsedSections;
}

export interface ParsedSections {
  summary?: string;
  experience?: ExperienceItem[];
  projects?: ProjectItem[];
  skills?: string[];
  education?: EducationItem[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string; // e.g., "Jan 2020 - Present"
  bullets: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  technologies?: string[];
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  year: string;
}

// ===== JOB DESCRIPTION =====
export interface JobDescription {
  text: string;
  keywords?: string[];
  requiredSkills?: string[];
}

// ===== ATS SCORE =====
export interface ATSScore {
  overall: number;
  keywordMatch: number;
  skillsAlignment: number;
  experienceRelevance: number;
  formatting: number;
}

// ===== ANALYSIS =====
export interface Analysis {
  id: string;
  resumeId: string;
  resumeFileName: string;
  jobTitle?: string;
  company?: string;
  jobDescription?: string;
  atsScore: ATSScore;
  missingKeywords?: {
    highPriority: string[];
    mediumPriority: string[];
  };
  createdAt: Date;
}

// ===== HISTORY (for Sidebar) =====
export interface HistoryItem {
  id: string;
  resumeFileName: string;
  jobTitle?: string;
  company?: string;
  atsScore: number;
  createdAt: Date;
}

export interface BulletImprovement {
  original: string;
  improved: string;
  reasoning: string;
}

export interface ContactInfo {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  portfolio?: string;
}

// ===== NEW COMPREHENSIVE ANALYSIS TYPES =====

export interface BulletImprovementExtended {
  original: string;
  improved: string;
  issues: string[];
}

export interface ProjectConversion {
  original: string;
  improved: string;
  technologies: string[];
}

export interface SectionAnalysis {
  score: number;
  feedback: string;
  suggestions: string[];
  original?: string;
  improved?: string;
  bulletImprovements?: BulletImprovementExtended[];
  conversions?: ProjectConversion[]; // Fixed: was "conversion"
}

export interface WeakVerb {
  weak: string; // Fixed: "Responsible for"
  strong: string[]; // Fixed: ["Led", "Managed"]
}

export interface InterviewQuestion {
  question: string;
  why: string;
  basedOn: string; // Fixed: was missing entirely
}

export interface ProjectIdea{
  title: string;
  description: string;
  techStack: string[];
  timeToComplete: string;
  difficulty: string;
  demonstrates: string[];
} 

export interface ComprehensiveAnalysis {
  overallScore: number; // Fixed typo: was "overallScrore"
  atsBreakdown: {
    keywordMatch: number;
    skillsAlignment: number;
    experienceRelevance: number;
    formatting: number;
  };
  honestFeedback: string;
  missingKeywords: {
    highPriority: string[];
    mediumPriority: string[];
  };
  presentKeywords: string[];
  sections: {
    summary: SectionAnalysis;
    experience: SectionAnalysis;
    projects: SectionAnalysis;
    skills: SectionAnalysis;
    education: SectionAnalysis;
  };
  weakVerbs: WeakVerb[];
  skillGaps: string[];
  interviewQuestions: InterviewQuestion[];
  projectIdeas: ProjectIdea[];
}
