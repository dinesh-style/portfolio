import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function StatCounter({ end = 600, duration = 1600 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.75 });

  useEffect(() => {
    if (!inView) {
      return undefined;
    }

    let frameId;
    const start = performance.now();

    const tick = (timestamp) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [duration, end, inView]);

  return (
    <span ref={ref} className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
      {count}+
    </span>
  );
}
