import { PROFILE, SOCIAL_LINKS } from '../../config/profile';
import { PROJECTS, EXPERIENCE, EDUCATION } from '../../config/editorial-data';
import { POSTS, postMonth } from '../../config/posts';
import type { Project } from '../../types';
import { postPath, projectPath } from '../routes';

function ProjectList({ projects }: { projects: Project[] }) {
    return (
        <ul className="ed-list">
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
 * The front door, laid out like darioamodei.com's: a short bio, then plain
 * lists of links. Every project, the full experience, and the contact form are
 * their own pages, so this stays one screen or so instead of a long scroll.
 * Full-stack work leads; the Unity VR projects sit below as earlier work.
 */
export function HomePage() {
    return (
        <div className="ed-container">
            <div className="ed-bio">
                <p className="ed-bio-lead">
                    I&apos;m {PROFILE.name}, a {PROFILE.role.toLowerCase()} in Singapore. I build
                    web apps and developer tools.
                </p>
                <p>
                    I built Mood Palette, which turns how you feel into colours and music. I also
                    built Job Helper, a browser extension that tells job seekers in Singapore if
                    they can get a LinkedIn job before they apply, and Tokey, which shows what each
                    Claude Code prompt costs while it runs.
                </p>
                <p>
                    Before that, I interned at Singapore Polytechnic&apos;s Centre of Excellence in
                    Maritime Safety. I was the main developer of a VR safety simulation for
                    refuelling ships with methanol, and it ran in 12 lab sessions over 11 months.
                </p>
                <p>
                    I graduated from Singapore Polytechnic in 2026 with a Diploma in Information
                    Technology. I&apos;m available immediately for full-stack or backend software
                    engineering roles in Singapore (S Pass eligible).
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
                    <ul className="ed-list">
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
                <h2 className="ed-index-heading">Experience</h2>
                <ul className="ed-list">
                    {EXPERIENCE.map(item => (
                        <li key={`${item.org}-${item.period}`}>
                            {item.role} at {item.org},{' '}
                            <span className="ed-nowrap">{item.period}</span>
                        </li>
                    ))}
                    {EDUCATION.map(item => (
                        <li key={`${item.institution}-${item.period}`}>
                            {item.degree} at {item.institution},{' '}
                            <span className="ed-nowrap">{item.period}</span>
                        </li>
                    ))}
                    <li>
                        <a href="/experience/">Experience, education, and skills</a>
                    </li>
                    <li>
                        <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer">
                            Résumé
                        </a>{' '}
                        (PDF)
                    </li>
                </ul>
            </section>

            <section className="ed-index-section">
                <h2 className="ed-index-heading">Contact</h2>
                <ul className="ed-list">
                    <li>
                        <a href={`mailto:${PROFILE.email}`}>Email</a> ({PROFILE.email})
                    </li>
                    {SOCIAL_LINKS.filter(link => link.label !== 'X').map(link => (
                        <li key={link.href}>
                            <a href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="/contact/">Contact form and socials</a>
                    </li>
                </ul>
            </section>
        </div>
    );
}
