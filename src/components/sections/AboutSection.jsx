import Reveal from "../Reveal.jsx";
import SectionKicker from "../SectionKicker.jsx";

const skills = ["VISUAL DESIGN", "FAN EDITS", "PHOTO / VIDEO", "DIGITAL CONTENT"];

export default function AboutSection() {
    return (
        <section className="about-section" id="about">
            <SectionKicker number="02" title="THE PROFILE" />
            <Reveal className="about-layout">
                <div className="portrait-wrap">
                    <div className="portrait-placeholder">
                        <div className="portrait-initials">
                            N<span>G</span>
                        </div>
                        <span className="portrait-note">
                            YOUR PORTRAIT
                            <br />
                            GOES HERE
                        </span>
                    </div>
                    <span className="portrait-tag">FIG. 01 — THE CREATIVE</span>
                </div>
                <div className="about-text">
                    <span className="accent-label">MEET THE CREATIVE</span>
                    <h2>
                        IDEAS WITH
                        <br />
                        <em>IDENTITY.</em>
                    </h2>
                    <p>
                        Every project starts with curiosity. I like mixing
                        strong visuals, expressive typography, and a little
                        experimentation to create work that feels distinct.
                    </p>
                    <p>
                        This portfolio is a snapshot of my creative journey —
                        the things I've made, the styles I'm exploring, and the
                        ideas still taking shape.
                    </p>
                    <div className="skills">
                        {skills.map((skill) => (
                            <span key={skill}>{skill}</span>
                        ))}
                    </div>
                    <a className="text-link" href="#contact">
                        LET'S CREATE SOMETHING <b>↗</b>
                    </a>
                </div>
            </Reveal>
        </section>
    );
}
