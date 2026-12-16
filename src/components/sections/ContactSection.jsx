import Reveal from "../Reveal.jsx";

export default function ContactSection() {
    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const name = String(formData.get("YOUR NAME") ?? "");
        const email = String(formData.get("YOUR EMAIL") ?? "");
        const message = String(formData.get("YOUR MESSAGE") ?? "");
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`,
        );

        window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
    }

    return (
        <section className="contact-section" id="contact">
            <Reveal className="contact-head">
                <div>
                    <span className="accent-label">HAVE AN IDEA IN MIND?</span>
                    <h2>
                        LET'S MAKE
                        <br />
                        <em>IT HAPPEN.</em>
                    </h2>
                </div>
                <p>
                    For collaborations, creative projects, or just to connect —
                    my inbox is open.
                </p>
            </Reveal>
            <Reveal className="contact-grid">
                <div className="contact-details">
                    <a href="mailto:hello@example.com">
                        <small>EMAIL</small>
                        <strong>hello@example.com ↗</strong>
                    </a>
                    <div>
                        <small>FOLLOW / CONNECT</small>
                        <a
                            href="https://www.facebook.com/nevinadamofficial"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <strong>Facebook&nbsp;&nbsp; ↗</strong>
                        </a>
                        <a
                            href="https://www.instagram.com/nevinadam12"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <strong>Instagram&nbsp;&nbsp; ↗</strong>
                        </a>
                        <a
                            href="https://www.tiktok.com/@nevinadamofficial"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <strong>TikTok&nbsp;&nbsp; ↗</strong>
                        </a>
                    </div>
                    <span className="signature">
                        NVN<span>®</span>
                    </span>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <label>
                            YOUR NAME
                            <input name="YOUR NAME" required placeholder="Name" />
                        </label>
                        <label>
                            YOUR EMAIL
                            <input
                                name="YOUR EMAIL"
                                type="email"
                                required
                                placeholder="Email address"
                            />
                        </label>
                    </div>
                    <label>
                        WHAT'S THIS ABOUT?
                        <input placeholder="Project / collaboration / just saying hi" />
                    </label>
                    <label>
                        YOUR MESSAGE
                        <textarea
                            name="YOUR MESSAGE"
                            required
                            rows="4"
                            placeholder="Tell me a little about it..."
                        />
                    </label>
                    <button type="submit">
                        SEND A MESSAGE <b>↗</b>
                    </button>
                    <p className="form-note">
                        This demo form opens your email app. Add your real email
                        address in the code before publishing.
                    </p>
                </form>
            </Reveal>
        </section>
    );
}
