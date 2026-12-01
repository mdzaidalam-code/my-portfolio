import { useEffect, useRef, useState } from "react";


export default function Reveal({children , className = ""}){
    const ref = useRef(null);
    const [visiblity , setVisibility] = useState(false);

    useEffect(() => {
        const element = ref.current;
    if(!element) return;

    const reduceMotion = window.matchMedia("(prefer-reduce-motion : reduce)").matches
    if (reduceMotion || !"IntersectionObserver" in window) {
        setVisibility(true);
        return
    }

    const observer = new IntersectionObserver(
        ([Entry]) => {
            if (Entry.isIntersecting) {
                setVisibility(true)
                observer.disconnect()
            }
        },
        {threshold : 0.15}
    )

    observer.observe(element)

    return() => observer.disconnect()
    },[])

return(
    <div ref={ref} className={`transition-all duration-700 ease-out ${visiblity ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>
        {children}
    </div>
)
}
