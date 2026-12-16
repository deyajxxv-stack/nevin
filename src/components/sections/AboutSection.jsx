import Reveal from "../Reveal.jsx";

const skills = ["SINGER", "TEAM PABLO", "THE VOICE KIDS PH", "MAY BUKAS PA"];

const grandFinalsVideo = "V_aAiB7rVsY";

export default function AboutSection() {
    return (
        <section className="about-section" id="about">
            <Reveal className="about-layout">
                <div className="portrait-wrap">
                    <div className="portrait-placeholder">
                        <img
                            src={`${import.meta.env.BASE_URL}images/nevin-live-performance.jpg`}
                            alt="Nevin Adam Garceniego singing into a microphone on stage"
                            loading="lazy"
                            decoding="async"
                        />
                        <span className="portrait-note">
                            LIVE PERFORMANCE
                            <br />
                            NEVIN ADAM GARCENIEGO
                        </span>
                    </div>
                    <a
                        className="portrait-tag"
                        href={`https://www.youtube.com/watch?v=${grandFinalsVideo}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        WATCH THE GRAND FINALS PERFORMANCE ↗
                    </a>
                </div>
                <div className="about-text">
                    <span className="accent-label">THE SINGER</span>
                    <h2>
                        A VOICE WITH
                        <br />
                        <em>HEART.</em>
                    </h2>
                    <p>
                        Nevin Adam Garceniego is a Filipino singer who became
                        the Season 6 Grand Champion of The Voice Kids
                        Philippines in 2024.
                    </p>
                    <p>
                        As part of Tropa ni Pablo, he reached the live finale
                        and won with a heartfelt rendition of the classic
                        Filipino song “May Bukas Pa.”
                    </p>
                    <div className="skills">
                        {skills.map((skill) => (
                            <span key={skill}>{skill}</span>
                        ))}
                    </div>
                    <a
                        className="text-link"
                        href="https://www.pep.ph/news/local/184450/nevin-adam-garceniego-voice-kids-season-six-grand-champion-a755-20241216"
                        target="_blank"
                        rel="noreferrer"
                    >
                        READ THE WINNER PROFILE <b>↗</b>
                    </a>
                    <a className="text-link" href="#contact">
                        LET'S CREATE SOMETHING <b>↗</b>
                    </a>
                </div>
            </Reveal>
        </section>
    );
}
