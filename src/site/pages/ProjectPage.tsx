import { PROJECTS } from '../../config/editorial-data';
import type { Project } from '../../types';
import { LazyVideo } from '../../components/LazyVideo';
import { projectPath } from '../routes';

const isExternal = (href: string) => href.startsWith('http');

/**
 * One project, set like an essay page on darioamodei.com: big title, italic
 * dek, a muted meta line, then prose under plain section headings. The one
 * thing his essays never carry is a demo, so the video gets a figure of its
 * own that runs wider than the text column on large screens, with a caption.
 */
export function ProjectPage({ project }: { project: Project }) {
    const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

    return (
        <article className="ed-container ed-post">
            <header className="ed-post-head">
                <h1 className="ed-post-title">{project.title}</h1>
                <p className="ed-post-subtitle">{project.subtitle}</p>
                <p className="ed-post-meta">
                    {project.role} · {project.context}
                </p>
                {project.links.length > 0 ? (
                    <p className="ed-post-links">
                        {project.links.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                target={isExternal(link.href) ? '_blank' : undefined}
                                rel={isExternal(link.href) ? 'noopener noreferrer' : undefined}
                            >
                                {link.label}
                            </a>
                        ))}
                    </p>
                ) : (
                    project.linkNote && <p className="ed-post-note">{project.linkNote}</p>
                )}
            </header>

            {project.videoPreview && (
                <figure className="ed-figure">
                    <div
                        className="ed-case-media"
                        style={
                            project.videoAspect ? { aspectRatio: project.videoAspect } : undefined
                        }
                    >
                        <LazyVideo
                            className="ed-case-video"
                            src={project.videoPreview}
                            poster={project.videoPreview.replace(/\.mp4$/, '.jpg')}
                            ariaLabel={`Demo video for ${project.title}`}
                        />
                    </div>
                    <figcaption>A short, muted recording of {project.title} in use.</figcaption>
                </figure>
            )}

            <p>{project.summary}</p>

            <h2 className="ed-post-h2">How I built it</h2>
            <p>{project.whatIBuilt}</p>

            <h2 className="ed-post-h2">Outcome</h2>
            <p>{project.outcome}</p>

            <h2 className="ed-post-h2">Built with</h2>
            <p>{project.tools.join(', ')}</p>

            <footer className="ed-post-foot">
                <p>
                    Next project: <a href={projectPath(next)}>{next.title}</a>
                </p>
                <p>
                    <a href="/">All projects</a>
                </p>
            </footer>
        </article>
    );
}
