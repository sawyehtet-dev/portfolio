import { PROFILE } from '../../config/profile';

export function PrivacyPolicyPage() {
    return (
        <article className="ed-container ed-post">
            <header className="ed-post-head">
                <h1 className="ed-post-title">Privacy policy</h1>
                <p className="ed-post-subtitle">
                    I respect your privacy and collect minimal personal information.
                </p>
                <p className="ed-post-meta">Last updated 10 October 2026</p>
            </header>

            <ul className="ed-list">
                <li>
                    <strong>Analytics:</strong> This site uses Plausible Analytics, which counts
                    visits without cookies and without identifying individual visitors. It shows me
                    general traffic and which projects people read.
                </li>
                <li>
                    <strong>Hosting:</strong> Netlify hosts the site. Like any web host, it
                    processes your IP address and browser details to deliver pages and keep the site
                    secure.
                </li>
                <li>
                    <strong>Fonts:</strong> The typeface loads from Google Fonts, so your browser
                    sends your IP address to Google when a page loads.
                </li>
                <li>
                    <strong>Contact:</strong> Messages from the contact form go through Formspree,
                    which stores them and forwards them to my email. I use your name and email
                    address only to reply to you.
                </li>
                <li>
                    <strong>Data sharing:</strong> I never sell or rent your personal information,
                    and I share it with no one beyond the services named above.
                </li>
                <li>
                    <strong>Data retention:</strong> I keep messages only as long as needed to
                    correspond with you. Ask me and I will delete them.
                </li>
            </ul>

            <p style={{ marginTop: '24px', marginBottom: 0 }}>
                If you have any questions about this privacy notice, please{' '}
                <a href={`mailto:${PROFILE.email}`}>reach out</a> to me.
            </p>
        </article>
    );
}
