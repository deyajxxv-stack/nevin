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
                            src={`https://i.ytimg.com/vi/${grandFinalsVideo}/hqdefault.jpg`}
                            alt="Nevin Garceniego performing May Bukas Pa at The Voice Kids grand finals"
                            loading="lazy"
                        />
                        <span className="portrait-note">
                            MAY BUKAS PA
                            <br />
                            GRAND FINALS / 2024
                        </span>
                    </div>
                    <a
                        className="portrait-tag"
                        href={`https://www.youtube.com/watch?v=${grandFinalsVideo}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        PHOTO: THE VOICE KIDS PHILIPPINES ↗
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
