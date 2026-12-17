import Reveal from "../Reveal.jsx";

const milestones = [
    {
        year: "2024",
        title: "TEAM PABLO",
        description:
            "Nevin competed on The Voice Kids Philippines Season 6 with coach Pablo.",
    },
    {
        year: "2024",
        title: "THE LIVE FINALE",
        description:
            "He performed “May Bukas Pa” in the Season 6 grand finale.",
    },
    {
        year: "DEC 15, 2024",
        title: "GRAND CHAMPION",
        description:
            "Nevin was crowned The Voice Kids Philippines Season 6 champion.",
    },
    {
        year: "2025",
        title: "UMG ARTIST",
        description:
            "Nevin was signed to UMG Philippines.",
    },
];

export default function CareerSection() {
    return (
        <section className="work-section" id="career">
            <Reveal className="career-heading">
                <h2>
                    CAREER <span>TIMELINE</span>
                </h2>
            </Reveal>
            <div className="career-layout">
                <Reveal as="figure" className="career-portrait">
                    <img
                        src={`${import.meta.env.BASE_URL}images/nevin-career-portrait.png`}
                        alt="Nevin Adam Garceniego in a red suit at The Voice Kids Philippines"
                        width="768"
                        height="1024"
                        loading="lazy"
                        decoding="async"
                    />
                </Reveal>
                <Reveal as="ol" className="career-timeline">
                    {milestones.map((milestone) => (
                        <li
                            className="career-timeline-item"
                            key={`${milestone.year}-${milestone.title}`}
                        >
                            <span className="career-timeline-year">
                                {milestone.year}
                            </span>
                            <h3>{milestone.title}</h3>
                            <p>{milestone.description}</p>
                        </li>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
