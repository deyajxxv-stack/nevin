import { useEffect, useState } from "react";

const navigationLinks = [
    ["HOME", "#home"],
    ["PROFILE", "#about"],
    ["PORTFOLIO", "#moments"],
    ["EVENTS", "#events"],
    ["CAREER", "#career"],
    ["CONTACT", "#contact"],
];

const socialLinks = [
    {
        label: "Facebook",
        href: "https://www.facebook.com/nevinadamofficial",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8z" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/nevinadam12",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="social-icon-dot" cx="17.5" cy="6.5" r=".7" />
            </svg>
        ),
    },
    {
        label: "TikTok",
        href: "https://www.tiktok.com/@nevinadamofficial",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16.6 3h-3.3v12a2.1 2.1 0 1 1-2.1-2.1c.4 0 .7.1 1 .2V9.7a5.4 5.4 0 1 0 4.4 5.3V9.1a8.3 8.3 0 0 0 4.4 1.3V7.1c-2.4 0-4.4-1.7-4.4-4.1Z" />
            </svg>
        ),
    },
];

export default function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isMenuOpen]);

    return (
        <header className={`topbar${isMenuOpen ? " menu-open" : ""}`}>
            <a className="brand" href="#home">
                N<span>V</span>N<sup>®</sup>
            </a>
            <nav
                className={`nav${isMenuOpen ? " open" : ""}`}
                id="primary-navigation"
            >
                {navigationLinks.map(([label, href]) => (
                    <a
                        href={href}
                        key={label}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {label}
                    </a>
                ))}
                <div className="nav-socials" aria-label="Social media">
                    {socialLinks.map(({ label, href, icon }) => (
                        <a
                            href={href}
                            key={label}
                            aria-label={label}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {icon}
                        </a>
                    ))}
                </div>
            </nav>
            <a className="hire" href="#contact">
                LET'S TALK <b>↗</b>
            </a>
            <button
                className="menu"
                type="button"
                aria-label="Toggle menu"
                aria-controls="primary-navigation"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
                {isMenuOpen ? "✕" : "☰"}
            </button>
        </header>
    );
}
