import { useEffect, useRef, useState } from "react";

/** Becomes true, and stays true, once half of the element is above the bottom of the viewport. */
export function useOnVisible<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    const check = () => {
      if (!ref.current) return;
      const { top, height } = ref.current.getBoundingClientRect();
      if (top + height / 2 < window.innerHeight) {
        setVisible(true);
        stop();
      }
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(check);
    };

    window.addEventListener("scroll", schedule);
    window.addEventListener("resize", schedule);
    schedule();
    return stop;
  }, []);

  return [ref, isVisible] as const;
}
