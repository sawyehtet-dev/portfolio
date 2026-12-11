import { PROJECTS } from '../../config/editorial-data';
import type { Project } from '../../types';
import { LazyVideo } from '../../components/LazyVideo';
import { projectPath } from '../routes';

const isExternal = (href: string) => href.startsWith('http');

/** "React, TypeScript and Node.js": British English, no comma before "and". */
const toolList = new Intl.ListFormat('en-GB');

/**
 * One project, set like a short essay on darioamodei.com: big title, italic
 * dek, a muted meta line and the project's own links, the demo, then two
 * plain sections and a quiet line naming the stack. Pages are two screens
 * long, so there is no Contents list.
 */
export function ProjectPage({ project }: { project: Project }) {
    const index = PROJECTS.indexOf(project);
    const previous = PROJECTS[index - 1];
    const next = PROJECTS[index + 1];

    return (
        <article className="ed-container ed-post">
            <header id="overview" className="ed-post-head">
                <h1 className="ed-post-title">{project.title}</h1>
                <p className="ed-post-subtitle">{project.subtitle}</p>
                <p className="ed-post-meta">{project.context}</p>
                {project.links.length > 0 && (
                    <p className="ed-post-links">
                        {project.links.map(link => (
                            <a
                                key={link.href}
                                className={link.secondary ? 'ed-link-quiet' : 'ed-btn'}
                                href={link.href}
                                target={isExternal(link.href) ? '_blank' : undefined}
                                rel={isExternal(link.href) ? 'noopener noreferrer' : undefined}
                            >
                                {link.label}
                            </a>
                        ))}
                    </p>
                )}
            </header>

            {project.videoPreview && (
                <figure id="demo" className="ed-figure">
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
                </figure>
            )}

            <p>{project.summary}</p>

            <h2 id="how-i-built-it" className="ed-post-h2">
                How I built it
            </h2>
            {project.whatIBuilt.split('\n\n').map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
            ))}

            <h2 id="outcome" className="ed-post-h2">
                Outcome
            </h2>
            <p>{project.outcome}</p>

            <p className="ed-tools">Built with {toolList.format(project.tools)}.</p>

            <footer id="next-project" className="ed-post-foot">
                {previous && (
                    <p>
                        <span className="ed-foot-label">Previous project:</span>{' '}
                        <a href={projectPath(previous)}>{previous.title}</a>
                    </p>
                )}
                {next && (
                    <p>
                        <span className="ed-foot-label">Next project:</span>{' '}
                        <a href={projectPath(next)}>{next.title}</a>
                    </p>
                )}
                <p>
                    <a href="/">All projects</a>
                </p>
            </footer>
        </article>
    );
}
