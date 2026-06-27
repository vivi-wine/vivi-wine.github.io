import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  stagger?: number;
  delay?: number;
}

export function RevealText({ text, className = "", as = "h2", stagger = 0.06, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(words, { yPercent: 0 });
        return;
      }

      gsap.fromTo(
        words,
        { yPercent: 118 },
        {
          yPercent: 0,
          duration: 1.25,
          ease: "expo.out",
          stagger,
          delay,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [stagger, delay]);

  const Tag = as as unknown as React.ElementType;
  return (
    <Tag
      ref={ref as never}
      aria-label={text}
      className={`${className} hyphens-auto [overflow-wrap:anywhere]`}
    >
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="mr-[0.22em] inline-block max-w-full overflow-hidden py-[0.14em] align-bottom last:mr-0"
        >
          <span data-word className="inline-block max-w-full will-change-transform">
            {w}
          </span>
        </span>
      ))}
    </Tag>
  );
}
