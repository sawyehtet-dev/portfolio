import { EXPERIENCE, EDUCATION, SKILLS } from '../../config/editorial-data';

/** "React, Node.js and Express": British English, no comma before "and". */
const list = new Intl.ListFormat('en-GB');

/** A place: its name, one quiet line for the role and dates, then prose. */
function Entry(props: { title: string; role: string; period: string; about: string }) {
    const { title, role, period, about } = props;
    return (
        <section className="ed-entry">
            <h3 className="ed-entry-title">{title}</h3>
            <p className="ed-post-meta">
                {role}, <span className="ed-nowrap">{period}</span>
            </p>
            {about.split('\n\n').map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
            ))}
        </section>
    );
}

/** Work, education and skills, written like the rest of the site, in one column. */
export function ExperiencePage() {
    return (
        <article className="ed-container ed-post">
            <header className="ed-post-head">
                <h1 className="ed-post-title">Experience</h1>
                <p className="ed-post-subtitle">Work, education and skills</p>
            </header>

            <h2 className="ed-post-h2">Work</h2>
            {EXPERIENCE.map(item => (
                <Entry
                    key={item.org}
                    title={item.org}
                    role={item.role}
                    period={item.period}
                    about={item.about}
                />
            ))}

            <h2 className="ed-post-h2">Education</h2>
            {EDUCATION.map(item => (
                <Entry
                    key={item.institution}
                    title={item.institution}
                    role={item.degree}
                    period={item.period}
                    about={item.about}
                />
            ))}

            <h2 className="ed-post-h2">Skills</h2>
            {SKILLS.map(group => (
                <section className="ed-entry" key={group.category}>
                    <h3 className="ed-entry-title">{group.category}</h3>
                    <p className="ed-tools">{list.format(group.tools)}</p>
                </section>
            ))}
        </article>
    );
}
