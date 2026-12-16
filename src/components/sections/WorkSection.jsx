import Reveal from "../Reveal.jsx";
import SectionKicker from "../SectionKicker.jsx";

const projects = [
    {
        className: "p-wide",
        artClass: "art-one",
        label: "NVN VISUAL STUDY / 001",
        title: "Fan edits & visual stories",
        description: "Frames that capture a feeling.",
        art: (
            <div className="poster-words">
                FEEL
                <br />
                <i>THE</i>
                <br />
                FRAME.
            </div>
        ),
    },
    {
        className: "",
        artClass: "art-two",
        label: "TYPE EXPERIMENT / 002",
        title: "Graphic experiments",
        description: "Typography, contrast, and form.",
        art: (
            <div className="type-poster">
                TYPE
                <br />
                <em>IS</em>
                <br />
                ENERGY.
            </div>
        ),
    },
    {
        className: "",
        artClass: "art-three",
        label: "MOTION STUDY / 003",
        title: "Motion & digital content",
        description: "Visuals made to move.",
        art: (
            <div className="orb">
                <span>
                    MOVE
                    <br />
                    WITH
                    <br />
                    FEELING
                </span>
            </div>
        ),
    },
];

export default function WorkSection() {
    return (
        <section className="work-section" id="work">
            <SectionKicker number="03" title="SELECTED WORK" />
            <Reveal className="work-heading">
                <h2>
                    MADE TO
                    <br />
                    <em>STAND OUT.</em>
                </h2>
                <p>
                    A few creative directions, experiments, and visual stories.
                    Replace these sample tiles with your actual projects.
                </p>
            </Reveal>
            <div className="project-grid">
                {projects.map((project, index) => (
                    <Reveal
                        as="a"
                        className={`project ${project.className}`.trim()}
                        href="#contact"
                        key={project.label}
                    >
                        <div className={`project-art ${project.artClass}`}>
                            <span className="art-label">{project.label}</span>
                            {project.art}
                            <span className="art-index">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                        </div>
                        <div className="project-caption">
                            <div>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                            </div>
                            <b>↗</b>
                        </div>
                    </Reveal>
                ))}
            </div>
            <div className="work-bottom">
                <span>MORE WORK IN THE MAKING</span>
                <span>
                    CREATIVITY HAS NO FINAL FORM <b>✳</b>
                </span>
            </div>
        </section>
    );
}
