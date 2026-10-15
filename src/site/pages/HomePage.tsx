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
                    I&apos;m {PROFILE.name}, a {PROFILE.role.toLowerCase()} in Singapore. I build
                    useful tools and back them with real tests.
                </p>
                <p>
                    I built Job Helper, a Chrome and Firefox extension that tells Singapore job
                    seekers if they can get a LinkedIn job before they apply (202 tests). I also
                    built Tokey, an open-source tool that shows what each Claude Code prompt costs,
                    and Mood Palette, a live web app that turns how you feel into colours and music.
                </p>
                <p>
                    Before that, during my internship at Singapore Polytechnic&apos;s Centre of
                    Excellence in Maritime Safety, I was the main developer of a VR safety
                    simulation for refuelling ships with methanol. It was used in 12 lab sessions
                    over 11 months.
                </p>
                <p>
                    I graduated from Singapore Polytechnic in 2026 with a Diploma in IT (GPA 3.55).
                    I&apos;m looking for my first full-time full-stack or backend role, and I can
                    start now.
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
