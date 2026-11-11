/** The centred link that closes a long page (project case studies, blog posts). */
export function BackToTop() {
    return (
        <div className="ed-back-to-top">
            <a
                href="#top"
                onClick={e => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
            >
                Back to top
            </a>
        </div>
    );
}
