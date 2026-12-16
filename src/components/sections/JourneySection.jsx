import Reveal from "../Reveal.jsx";

const milestones = [
    {
        number: "01",
        title: "THE VOICE KIDS / SEASON SIX",
        description: "Nevin competed on the 2024 season of The Voice Kids Philippines.",
    },
    {
        number: "02",
        title: "TROPA NI PABLO",
        description: "He competed as part of Team Pablo, mentored by SB19's Pablo.",
    },
    {
        number: "03",
        title: "GRAND CHAMPION",
        description: "Nevin won the live finale on December 15, 2024.",
    },
];

export default function JourneySection() {
    return (
        <section className="journey-section" id="journey">
            <Reveal className="journey-grid">
                <div>
                    <span className="accent-label">THE WINNING SEASON</span>
                    <h2>
                        THE ROAD
                        <br />
                        <em>TO THE TITLE.</em>
                    </h2>
                    <p>
                        From his season-six journey with Team Pablo to the live
                        finale, Nevin's voice carried him to the championship.
                    </p>
                </div>
                <div className="timeline">
                    {milestones.map((milestone) => (
                        <div key={milestone.number}>
                            <span>{milestone.number}</span>
                            <section>
                                <b>{milestone.title}</b>
                                <p>{milestone.description}</p>
                            </section>
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}
