import Reveal from "../Reveal.jsx";

const moments = [
    {
        type: "v1",
        videoId: "V_aAiB7rVsY",
        title: "MAY BUKAS PA",
        category: "THE VOICE KIDS PHILIPPINES",
        description: "Nevin's grand finals performance",
    },
    {
        type: "v2",
        videoId: "zIXQXDOyMo4",
        title: "STANDING OVATION",
        category: "THE VOICE KIDS PHILIPPINES",
        description: "A standout moment from the season",
    },
    {
        type: "v3",
        videoId: "MAQLZmM_rvI",
        title: "GRAND CHAMPION HIGHLIGHTS",
        category: "THE VOICE KIDS PHILIPPINES",
        description: "Highlights from Nevin's winning season",
    },
    {
        type: "v4",
        videoId: "viso5PxvcTY",
        title: "A MILION DREAMS",
        category: "ALL OUT SUNDAYS",
        description: "Boys of The Voice Kids bring their ‘Million Dreams’ on ‘All-Out Sundays!’ ",
    },
    {
        type: "v5",
        videoId: "dRMqG5B7n9U",
        title: "SURPRISE PERFORMANCE",
        category: "THE VOICE KIDS PHILIPPINES",
        description: "Nevin is back to surprise the judges",
    },
    {
        type: "v6",
        videoId: "s0ZXdeGkh6s",
        title: "THIS IS OUR TIME",
        category: "THE VOICE KIDS PHILIPPINES",
        description: "'The Voice Kids' champs Nevin and Sofia sing 'This Is Our Time'",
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
                    shared by GMA and The Voice Kids Philippines on YouTube.
                </p>
            </Reveal>
            <div className="video-grid">
                {moments.map((moment) => (
                    <Reveal
                        as="a"
                        className={`video-card ${moment.type}`}
                        href={`https://www.youtube.com/watch?v=${moment.videoId}`}
                        key={moment.videoId}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <div className="video-thumb">
                            <img
                                src={`https://img.youtube.com/vi/${moment.videoId}/hqdefault.jpg`}
                                alt=""
                                loading="lazy"
                                decoding="async"
                            />
                            <span className="video-play" aria-hidden="true">
                                <svg viewBox="0 0 24 24" focusable="false">
                                    <path d="M8 5.8c0-.8.9-1.3 1.6-.9l10 6.2a1 1 0 0 1 0 1.8l-10 6.2c-.7.4-1.6-.1-1.6-.9z" />
                                </svg>
                            </span>
                            <div className="video-copy">
                                <span className="video-category">{moment.category}</span>
                                <h3>{moment.title}</h3>
                                <p>{moment.description}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
