export interface ProjectLink {
    label: string;
    href: string;
}

export interface Project {
    id: string;
    title: string;
    role: string;
    summary: string;
    context: string;
    whatIBuilt: string;
    tools: string[];
    outcome: string;
    videoPreview?: string;
    links: ProjectLink[];
    /** Shown in place of links when there is no public URL to give. */
    linkNote?: string;
}

export interface ExperienceItem {
    org: string;
    role: string;
    period: string;
    location?: string;
    bullets: string[];
    stack?: string[];
}

export interface EducationItem {
    institution: string;
    degree: string;
    period: string;
    location?: string;
    bullets: string[];
}

export interface SkillGroup {
    category: string;
    tools: string[];
}
