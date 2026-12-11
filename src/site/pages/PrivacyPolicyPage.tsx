import { PROFILE } from '../../config/profile';

export function PrivacyPolicyPage() {
    return (
        <article className="ed-container ed-post">
            <header className="ed-post-head">
                <h1 className="ed-post-title">Privacy policy</h1>
            </header>

            <p>I respect your privacy and collect as little personal information as I can.</p>
            <p>
                This site uses Plausible Analytics, which counts visits without cookies and without
                identifying you. It shows me general traffic and which projects people read.
            </p>
            <p>
                Netlify hosts the site. Like any web host, it processes your IP address and browser
                details to deliver pages and keep the site secure. The Merriweather typeface is
                served from this domain, so no font requests go to a third party.
            </p>
            <p>
                Messages from the contact form go through Formspree, which stores them and forwards
                them to my email. I use your name and email address only to reply to you.
            </p>
            <p>
                I never sell or rent your personal information, and I share it with no one beyond
                the services named above. I keep messages only as long as I need them to reply. Ask
                me and I will delete them.
            </p>
            <p>
                If you have any questions about this policy,{' '}
                <a href={`mailto:${PROFILE.email}`}>email me</a>.
            </p>
        </article>
    );
}
