export interface ProjectLink {
    label: string;
    href: string;
}

export interface Project {
    /** URL slug: the project lives at /projects/<id>. */
    id: string;
    /** Short name: the page h1 and the link text on the home index. */
    title: string;
    /** One line under the title, set in italics like an essay dek. */
    subtitle: string;
    year: string;
    /** 'software' projects lead the home page; 'vr' sits below as earlier work. */
    kind: 'software' | 'vr';
    role: string;
    summary: string;
    context: string;
    whatIBuilt: string;
    tools: string[];
    outcome: string;
    videoPreview?: string;
    /** Box shape for a recording that is not 16:9, as CSS aspect-ratio (e.g. '16 / 10'). */
    videoAspect?: string;
    /** One line under the video saying what the clip shows. */
    videoCaption?: string;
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
