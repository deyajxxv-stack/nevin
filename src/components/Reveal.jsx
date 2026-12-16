import { useEffect, useRef } from "react";

export default function Reveal({
    as: Element = "div",
    className = "",
    children,
    ...props
}) {
    const elementRef = useRef(null);

    useEffect(() => {
        const element = elementRef.current;
        if (!element || !("IntersectionObserver" in window)) {
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("shown");
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.12 },
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <Element
            {...props}
            ref={elementRef}
            className={`${className} reveal`.trim()}
        >
            {children}
        </Element>
    );
}
