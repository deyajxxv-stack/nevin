import Reveal from "../Reveal.jsx";

export default function IntroSection() {
    return (
        <section className="intro-section" id="profile">
            <Reveal className="intro-grid">
                <h2>
                    SINGING
                    <br />
                    WITH <em>HEART.</em>
                </h2>
                <div className="intro-copy">
                    <span className="accent-label">MEET NEVIN</span>
                    <p>
                        I'm <strong>Nevin Adam Garceniego</strong>, a Filipino
                        singer and the 2024 grand champion of The Voice Kids
                        Philippines.
                    </p>
                    <p>
                        My journey on the show was shaped by heartfelt
                        performances, the support of Team Pablo, and a love of
                        sharing music with people.
                    </p>
                    <a className="text-link" href="#moments">
                        WATCH THE PERFORMANCES <b>↗</b>
                    </a>
                </div>
            </Reveal>
            <Reveal className="intro-stats">
                <div>
                    <strong>2024</strong>
                    <span>
                        SEASON SIX
                        <br />
                        GRAND FINALS
                    </span>
                </div>
                <div>
                    <strong>WIN</strong>
                    <span>
                        GRAND
                        <br />
                        CHAMPION
                    </span>
                </div>
                <div>
                    <strong>PABLO</strong>
                    <span>
                        TROPA NI
                        <br />
                        PABLO
                    </span>
                </div>
            </Reveal>
        </section>
    );
}
