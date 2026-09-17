export interface ProjectLink {
    label: string;
    href: string;
}

/** The single number a skimmer should leave the card with. */
export interface ProjectMetric {
    value: string;
    label: string;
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
    metric?: ProjectMetric;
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
