export interface ResumeLink {
  label: string;
  href: string;
}

export interface ResumeEducation {
  institution: string;
  location: string;
  degree: string;
  dates: string;
}

export interface ResumeProject {
  name: string;
  stack: string;
  links: ResumeLink[];
  bullets: string[];
}

export interface ResumeExperience {
  role: string;
  dates: string;
  organization: string;
  location: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeData {
  name: string;
  location: string;
  contacts: ResumeLink[];
  education: ResumeEducation[];
  projects: ResumeProject[];
  experience: ResumeExperience[];
  skills: ResumeSkillGroup[];
}
