import { PROFILE, SOCIAL_LINKS } from '../../config/profile';
import { PROJECTS } from '../../config/editorial-data';
import { POSTS, postMonth } from '../../config/posts';
import type { Project } from '../../types';
import { postPath, projectPath } from '../routes';

function ProjectList({ projects }: { projects: Project[] }) {
    return (
        <ul className="ed-index-list">
            {projects.map(project => (
                <li key={project.id}>
                    <a href={projectPath(project)}>{project.title}</a>{' '}
                    <span className="ed-nowrap">({project.year})</span>
                    <span className="ed-index-dek">{project.subtitle}</span>
                </li>
            ))}
        </ul>
    );
}

/**
 * The front door, laid out like darioamodei.com's: a short bio about who I am,
 * then plain lists where every bullet is a link. The work is named once, in
 * the lists, not again in the bio. Full-stack work leads; the Unity VR
 * projects sit below as earlier work.
 */
export function HomePage() {
    return (
        <div className="ed-container">
            <div className="ed-bio">
                <p>
                    I&apos;m {PROFILE.name}, a {PROFILE.role.toLowerCase()} in Singapore. I build
                    web apps end to end, from React front ends to Node.js APIs, and small tools for
                    other developers.
                </p>
                <p>
                    I graduated from Singapore Polytechnic in 2026 with a Diploma in Information
                    Technology. While studying, I spent 11 months as a research intern, building VR
                    safety training in Unity.
                </p>
            </div>

            <section className="ed-index-section">
                <h2 className="ed-index-heading">Projects</h2>
                <ProjectList projects={PROJECTS.filter(p => p.kind === 'software')} />
            </section>

            <section className="ed-index-section">
                <h2 className="ed-index-heading">Earlier VR work</h2>
                <ProjectList projects={PROJECTS.filter(p => p.kind === 'vr')} />
            </section>

            {/* No heading over an empty list: the section appears with the first post. */}
            {POSTS.length > 0 && (
                <section className="ed-index-section">
                    <h2 className="ed-index-heading">Blog</h2>
                    <ul className="ed-index-list">
                        {POSTS.map(post => (
                            <li key={post.slug}>
                                <a href={postPath(post)}>{post.title}</a>{' '}
                                <span className="ed-nowrap">({postMonth(post)})</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section className="ed-index-section">
                <h2 className="ed-index-heading">Experience and contact</h2>
                <ul className="ed-index-list">
                    <li>
                        <a href="/experience/">Work, education and skills</a>
                    </li>
                    <li>
                        <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer">
                            Résumé
                        </a>{' '}
                        (PDF)
                    </li>
                    <li>
                        <a href={`mailto:${PROFILE.email}`}>Email</a> ({PROFILE.email})
                    </li>
                    {SOCIAL_LINKS.map(link => (
                        <li key={link.href}>
                            <a href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="/contact/">Send me a message</a>
                    </li>
                </ul>
            </section>
        </div>
    );
}
