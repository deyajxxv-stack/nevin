import Reveal from "../Reveal.jsx";
import SectionKicker from "../SectionKicker.jsx";

const moments = [
    { type: "v1", number: "001", title: <>THE ART OF<br />THE EDIT</>, caption: "01 — FAN EDIT" },
    { type: "v2", number: "002", title: <>VISUAL<br />DIARIES</>, caption: "02 — CREATIVE CUT" },
    { type: "v3", number: "003", title: <>MADE OF<br />MOMENTS</>, caption: "03 — PERSONAL WORK" },
];

export default function MomentsSection() {
    return (
        <section className="moments-section" id="moments">
            <SectionKicker number="04" title="FEATURED MOMENTS" />
            <Reveal className="moments-head">
                <h2>
                    THE <em>PLAYBACK.</em>
                </h2>
                <p>
                    A space for edits, reels, videos, and the projects you want
                    people to press play on.
                </p>
            </Reveal>
            <div className="video-grid">
                {moments.map((moment) => (
                    <Reveal
                        as="a"
                        className={`video-card ${moment.type}`}
                        href="#contact"
                        key={moment.number}
                    >
                        <div className="video-thumb">
                            <span className="play">▶</span>
                            <small>VIDEO / {moment.number}</small>
                            <b>{moment.title}</b>
                        </div>
                        <strong>{moment.caption}</strong>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
