import Reveal from "../Reveal.jsx";
import SectionKicker from "../SectionKicker.jsx";

export default function IntroSection() {
    return (
        <section className="intro-section" id="profile">
            <SectionKicker number="01" title="THE INTRODUCTION" />
            <Reveal className="intro-grid">
                <h2>
                    MORE THAN
                    <br />
                    JUST <em>VISUALS.</em>
                </h2>
                <div className="intro-copy">
                    <span className="accent-label">A LITTLE ABOUT ME</span>
                    <p>
                        I'm <strong>Nevin Garceniego</strong> — a creative mind
                        drawn to visuals, storytelling, and the details that
                        make an idea memorable.
                    </p>
                    <p>
                        From fan edits to graphic experiments, I enjoy exploring
                        different styles and turning inspiration into something
                        with its own identity.
                    </p>
                    <a className="text-link" href="#about">
                        DISCOVER MY STORY <b>↗</b>
                    </a>
                </div>
            </Reveal>
            <Reveal className="intro-stats">
                <div>
                    <strong>01</strong>
                    <span>
                        CREATIVE
                        <br />
                        POINT OF VIEW
                    </span>
                </div>
                <div>
                    <strong>∞</strong>
                    <span>
                        IDEAS TO
                        <br />
                        EXPLORE
                    </span>
                </div>
                <div>
                    <strong>NVN</strong>
                    <span>
                        ONE PERSONAL
                        <br />
                        SIGNATURE
                    </span>
                </div>
            </Reveal>
        </section>
    );
}
