import { useEffect, useState } from "react";

export default function Loader() {
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        const timeout = window.setTimeout(() => setIsDone(true), 450);
        return () => window.clearTimeout(timeout);
    }, []);

    return (
        <div className={`loader${isDone ? " done" : ""}`}>
            <div className="loader-logo">
                N<span>V</span>N
            </div>
            <div className="loadbar">
                <i />
            </div>
            <small>CREATING SOMETHING GOOD</small>
        </div>
    );
}
