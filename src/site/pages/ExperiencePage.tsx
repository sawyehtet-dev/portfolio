import { EXPERIENCE, EDUCATION, SKILLS } from '../../config/editorial-data';

const meta = (period: string, location?: string) => (location ? `${period} · ${location}` : period);

export function ExperiencePage() {
    return (
        <article className="ed-container ed-post">
            <header className="ed-post-head">
                <h1 className="ed-post-title">Experience</h1>
                <p className="ed-post-subtitle">Work, education, and skills</p>
            </header>

            <h2 id="work" className="ed-post-h2">
                Work
            </h2>
            {EXPERIENCE.map(item => (
                <section className="ed-entry" key={`${item.org}-${item.period}`}>
                    <h3 className="ed-entry-title">{item.org}</h3>
                    <p className="ed-entry-role">{item.role}</p>
                    <p className="ed-post-meta">{meta(item.period, item.location)}</p>
                    <ul className="ed-list">
                        {item.bullets.map(bullet => (
                            <li key={bullet}>{bullet}</li>
                        ))}
                    </ul>
                    {item.stack && item.stack.length > 0 && (
                        <p className="ed-tools">
                            <span className="ed-tools-label">Stack:</span> {item.stack.join(', ')}
                        </p>
                    )}
                </section>
            ))}

            <h2 id="education" className="ed-post-h2">
                Education
            </h2>
            {EDUCATION.map(item => (
                <section className="ed-entry" key={`${item.institution}-${item.period}`}>
                    <h3 className="ed-entry-title">{item.institution}</h3>
                    <p className="ed-entry-role">{item.degree}</p>
                    <p className="ed-post-meta">{meta(item.period, item.location)}</p>
                    <ul className="ed-list">
                        {item.bullets.map(bullet => (
                            <li key={bullet}>{bullet}</li>
                        ))}
                    </ul>
                </section>
            ))}

            <h2 id="skills" className="ed-post-h2">
                Skills
            </h2>
            <div className="ed-skills-grid">
                {SKILLS.map(group => (
                    <section className="ed-entry" key={group.category}>
                        <h3 className="ed-entry-title">{group.category}</h3>
                        <p>{group.tools.join(', ')}</p>
                    </section>
                ))}
            </div>
        </article>
    );
}
