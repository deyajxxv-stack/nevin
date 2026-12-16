import Reveal from "../Reveal.jsx";
import SectionKicker from "../SectionKicker.jsx";

const milestones = [
    {
        number: "01",
        title: "THE BEGINNING",
        description: "Curiosity turns into a creative habit.",
    },
    {
        number: "02",
        title: "THE EXPLORATION",
        description: "Finding a style through edits, visuals, and experiments.",
    },
    {
        number: "03",
        title: "WHAT'S NEXT",
        description: "More ideas. More stories. More things to create.",
    },
];

export default function JourneySection() {
    return (
        <section className="journey-section" id="journey">
            <SectionKicker number="05" title="THE JOURNEY" />
            <Reveal className="journey-grid">
                <div>
                    <span className="accent-label">THE NEXT CHAPTER</span>
                    <h2>
                        STILL
                        <br />
                        <em>IN MOTION.</em>
                    </h2>
                    <p>
                        Every new project is another chance to learn,
                        experiment, and make something better than the last.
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
