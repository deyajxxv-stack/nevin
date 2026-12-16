import { useState } from "react";

const navigationLinks = [
    ["HOME", "#home"],
    ["PROFILE", "#about"],
    ["PROJECTS", "#work"],
    ["PORTFOLIO", "#moments"],
    ["JOURNEY", "#journey"],
    ["CONTACT", "#contact"],
];

export default function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="topbar">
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
