import Reveal from "./Reveal.jsx";

export default function SectionKicker({ number, title }) {
    return (
        <Reveal className="section-kicker">
            <span>{number} / {title}</span>
            <span>{getSectionCaption(number)}</span>
        </Reveal>
    );
}

function getSectionCaption(number) {
    const captions = {
        "01": "GET TO KNOW THE PERSON",
        "02": "BEHIND THE CREATION",
        "03": "A COLLECTION OF CREATIVE EXPRESSION",
        "04": "VISUALS IN MOTION",
        "05": "ALWAYS LEARNING, ALWAYS CREATING",
        "06": "GOOD IDEAS START WITH A HELLO",
    };

    return captions[number];
}
