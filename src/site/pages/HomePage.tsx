import { PROFILE, SOCIAL_LINKS } from '../../config/profile';
import { PROJECTS, EXPERIENCE, EDUCATION } from '../../config/editorial-data';
import type { Project } from '../../types';
import { projectPath } from '../routes';

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

function ProjectList({ projects }: { projects: Project[] }) {
    return (
        <ul className="ed-list">
            {projects.map(project => (
                <li key={project.id}>
                    <a href={projectPath(project)}>{project.title}</a>,{' '}
                    {lowerFirst(project.subtitle)}{' '}
                    <span className="ed-nowrap">({project.year})</span>
                </li>
            ))}
        </ul>
    );
}

const byId = (id: string) => PROJECTS.find(p => p.id === id)!;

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
                <p>
                    I&apos;m a full-stack {PROFILE.role.toLowerCase()} based in Singapore. My
                    background is building web applications end to end: React and TypeScript front
                    ends, Node.js and Express APIs, MongoDB, and the test suites that keep them
                    working.
                </p>
                <p>
                    Most recently I built{' '}
                    <a href={projectPath(byId('mood-palette'))}>Mood Palette</a>, a live web app
                    that turns a written reflection into a color palette and a matching track,{' '}
                    <a href={projectPath(byId('job-helper'))}>Job Helper for LinkedIn</a>, a
                    published browser extension that tells job seekers in Singapore which jobs they
                    can actually get, and <a href={projectPath(byId('tokey'))}>Tokey</a>, an
                    open-source CLI that shows what a Claude Code session costs while it runs.
                </p>
                <p>
                    Earlier, I was a Unity VR developer intern at Singapore Polytechnic&apos;s
                    Centre of Excellence in Maritime Safety. I graduated from Singapore Polytechnic
                    in 2026 with a Diploma in Information Technology.
                </p>
                <p>
                    I&apos;m open to software engineering roles. You can{' '}
                    <a href={`mailto:${PROFILE.email}`}>email me</a> or read my{' '}
                    <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer">
                        résumé (PDF)
                    </a>
                    .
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
                        <a href="/experience">Experience, education, and skills</a>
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
                    {SOCIAL_LINKS.map(link => (
                        <li key={link.label}>
                            <a href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.label}
                            </a>{' '}
                            ({link.handle})
                        </li>
                    ))}
                    <li>
                        <a href="/contact">Contact form</a>
                    </li>
                </ul>
            </section>
        </div>
    );
}
