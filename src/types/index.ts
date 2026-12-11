export interface ProjectLink {
    /** Says what happens: 'Open the live app', 'Add to Chrome', 'View on GitHub'. */
    label: string;
    href: string;
    /** A plain link beside the buttons, for a write-up rather than the project itself. */
    secondary?: boolean;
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
    summary: string;
    context: string;
    /** A blank line (\n\n) starts a new paragraph. */
    whatIBuilt: string;
    tools: string[];
    outcome: string;
    videoPreview?: string;
    /** Box shape for a recording that is not 16:9, as CSS aspect-ratio (e.g. '16 / 10'). */
    videoAspect?: string;
    links: ProjectLink[];
}

// Defined beside the parser that produces it (a build-time file that must not
// import from the app), re-exported here with the other content types.
export type { Post } from '../site/posts-markdown';

export interface ExperienceItem {
    org: string;
    role: string;
    period: string;
    /** First-person prose; a blank line (\n\n) starts a new paragraph. */
    about: string;
}

export interface EducationItem {
    institution: string;
    degree: string;
    period: string;
    /** First-person prose; a blank line (\n\n) starts a new paragraph. */
    about: string;
}

export interface SkillGroup {
    category: string;
    tools: string[];
}
