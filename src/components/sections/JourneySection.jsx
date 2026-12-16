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
                   <h2>
                        UPCOMING
                        <br />
                        <em>EVENTS.</em>
                    </h2>
                    <h3>
                        COMING SOON
                    </h3>
                </div>
            </Reveal>
        </section>
    );
}
