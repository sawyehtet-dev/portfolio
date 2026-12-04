import { Contact } from '../sections/Contact';

export function ContactPage() {
    return (
        <article className="ed-container ed-post">
            <header className="ed-post-head">
                <h1 className="ed-post-title">Contact</h1>
                <p className="ed-post-subtitle">
                    Available immediately for full-stack or backend roles in Singapore (S Pass
                    eligible)
                </p>
            </header>
            <Contact />
        </article>
    );
}
