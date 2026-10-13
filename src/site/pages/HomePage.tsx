import { PROFILE } from '../../config/profile';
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
                    {PROFILE.name} is a {PROFILE.role.toLowerCase()} in Singapore who builds
                    full-stack web applications and developer tools. Recent work includes a live web
                    app, a browser extension published on the Chrome and Firefox stores, and an
                    open-source CLI for Claude Code.
                </p>
                <p>
                    Previously, during an eleven-month internship at Singapore Polytechnic&apos;s
                    Centre of Excellence in Maritime Safety, {PROFILE.name} was the main developer
                    of a VR training simulation for methanol bunkering, used in twelve lab sessions.
                </p>
                <p>
                    {PROFILE.name} graduated from Singapore Polytechnic in 2026 with a Diploma in
                    Information Technology and is looking for a first full-time software engineering
                    role.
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
                    <li>
                        <a href="/contact/">Contact form and socials</a>
                    </li>
                </ul>
            </section>
        </div>
    );
}
