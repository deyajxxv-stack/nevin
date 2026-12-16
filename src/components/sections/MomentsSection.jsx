import Reveal from "../Reveal.jsx";

const moments = [
    {
        type: "v1",
        videoId: "V_aAiB7rVsY",
        title: "May Bukas Pa — Grand Finals",
        caption: "THE VOICE KIDS PHILIPPINES / GRAND FINALS",
    },
    {
        type: "v2",
        videoId: "zIXQXDOyMo4",
        title: "Standing ovation from Coach Billy",
        caption: "THE VOICE KIDS PHILIPPINES / EXCLUSIVE",
    },
    {
        type: "v3",
        videoId: "MAQLZmM_rvI",
        title: "Season 6 Grand Champion highlights",
        caption: "THE VOICE KIDS PHILIPPINES / WINNER HIGHLIGHTS",
    },
];

export default function MomentsSection() {
    return (
        <section className="moments-section" id="moments">
            <Reveal className="moments-head">
                <h2>
                    THE <em>PERFORMANCES.</em>
                </h2>
                <p>
                    Watch Nevin's performances and winning-season highlights,
                    shared by The Voice Kids Philippines on YouTube.
                </p>
            </Reveal>
            <div className="video-grid">
                {moments.map((moment) => (
                    <Reveal className={`video-card ${moment.type}`} key={moment.videoId}>
                        <div className="video-thumb">
                            <iframe
                                src={`https://www.youtube-nocookie.com/embed/${moment.videoId}?rel=0`}
                                title={moment.title}
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                        <strong>{moment.caption}</strong>
                    </Reveal>
                ))}
            </div>
            <p className="media-credit">
                Videos and performance stills:{" "}
                <a
                    href="https://www.youtube.com/@_TheVoiceKidsPH"
                    target="_blank"
                    rel="noreferrer"
                >
                    The Voice Kids Philippines on YouTube ↗
                </a>
            </p>
        </section>
    );
}
