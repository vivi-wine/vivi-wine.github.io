import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { RevealText } from "@/components/RevealText";
import atmosHero from "@/assets/atmos-hero.jpg";
import interiorMorning from "@/assets/interior-morning.jpg";
import macroLed from "@/assets/macro-led.jpg";
import macroFilter from "@/assets/macro-filter.jpg";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    title: "Sleep",
    body: "Warm evening light and cleaner air help the bedroom settle before you do.",
    image: interiorMorning,
    tone: "bg-[color:var(--cream)]",
  },
  {
    title: "Stress relief",
    body: "A low, steady glow gives the room a calmer rhythm without asking for attention.",
    image: macroLed,
    tone: "bg-[color:var(--sage)]",
  },
  {
    title: "Clearer skin",
    body: "Red light moments are built into the object, so recovery feels like part of the room.",
    image: atmosHero,
    tone: "bg-[color:var(--cream)]",
  },
  {
    title: "Mood",
    body: "Full-spectrum light moves from crisp daylight to amber evening with a slow cadence.",
    image: macroLed,
    tone: "bg-[color:var(--cream-elev)]",
  },
  {
    title: "Cognition",
    body: "Daylight tones support focus while the purifier quietly keeps the air moving.",
    image: macroFilter,
    tone: "bg-[color:var(--cream)]",
  },
  {
    title: "Allergy relief",
    body: "Fine dust, pollen, and dander are captured before they collect in the places you rest.",
    image: macroFilter,
    tone: "bg-[color:var(--sage)]",
  },
  {
    title: "Cleaner lungs",
    body: "Continuous filtration is tuned for daily life: quiet, automatic, and always present.",
    image: interiorMorning,
    tone: "bg-[color:var(--cream-elev)]",
  },
  {
    title: "Productivity",
    body: "Better air and brighter mornings make the workspace feel lighter without visual noise.",
    image: atmosHero,
    tone: "bg-[color:var(--cream)]",
  },
];

const capabilities = [
  {
    eyebrow: "01 / Air",
    title: "Clean air, always.",
    body: "A medical-grade HEPA H13 layer removes 99.95% of airborne particulates — pollen, dander, smoke, ultrafine dust — before they ever reach you.",
  },
  {
    eyebrow: "02 / Light",
    title: "Light that follows the sun.",
    body: "Tunable full-spectrum LEDs trace the day from amber dawn to cool noon back to candle-warm evening — quietly tuning your circadian rhythm.",
  },
  {
    eyebrow: "03 / Calm",
    title: "Quiet by design.",
    body: "A low-noise impeller and felt-lined chamber bring filtration below 22dB. Presence is sensed, never heard.",
  },
];

const cinemaLines = [
  "A home should breathe with you.",
  "Light your days.",
  "Rest with your nights.",
  "Make wellness part of the room.",
];

const cinemaCards = [
  {
    title: "Clean air",
    body: "Medical-grade filtration removes fine particulates before they reach you.",
    symbol: "01",
  },
  {
    title: "Natural rhythm",
    body: "Full-spectrum light warms and cools with the day instead of demanding attention.",
    symbol: "02",
  },
  {
    title: "Quiet presence",
    body: "A calm object that works in the background, designed to be kept for years.",
    symbol: "03",
  },
  {
    title: "Built to belong",
    body: "Materials, light, and airflow are treated as one interior object instead of separate gadgets.",
    symbol: "04",
  },
];

const featurePanels = [
  {
    image: atmosHero,
    title: "Air and light",
    body: "ATMOS combines filtration and circadian lighting inside one quiet piece of furniture.",
    position: "top-[18%] md:top-[22%]",
  },
  {
    image: macroLed,
    title: "Mood lighting",
    body: "The LED body shifts from soft amber to clear daylight with a slow, natural cadence.",
    position: "top-[38%] md:top-[40%]",
  },
  {
    image: macroFilter,
    title: "Filtered calm",
    body: "Layered filtration and a tuned impeller keep the experience silent and continuous.",
    position: "top-[54%] md:top-[56%]",
  },
];

const tech = [
  {
    n: "01",
    t: "HEPA H13 filtration",
    d: "Three-stage capture — pre-filter, activated carbon, true HEPA — rated to 0.1 micron.",
  },
  {
    n: "02",
    t: "Full-spectrum tunable LED",
    d: "2700K–6500K with circadian schedule, 95 CRI, dimmable to 1%.",
  },
  {
    n: "03",
    t: "Particulate sensor",
    d: "Laser PM2.5 and VOC sensing, auto-modulating fan speed in real time.",
  },
  {
    n: "04",
    t: "Low-noise impeller",
    d: "Custom 7-blade impeller suspended on silicone dampers. 22dB at night mode.",
  },
];

const specs = [
  ["Dimensions", "Ø 280 × 720 mm"],
  ["Materials", "Oak / Walnut / Linen-pressed shell"],
  ["CADR", "320 m³/h"],
  ["Filter life", "12 months"],
  ["Power", "45W typical"],
  ["Connectivity", "Wi-Fi · BLE"],
  ["Warranty", "5 years"],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AYOCIN — Where design meets your well-being" },
      {
        name: "description",
        content:
          "AYOCIN creates smart interior pieces that combine advanced health technology with elegant, timeless design. Meet ATMOS — air and light, in one quiet object.",
      },
      { property: "og:title", content: "AYOCIN — Where design meets your well-being" },
      {
        property: "og:description",
        content: "Smart wellness furniture from Amsterdam. Meet ATMOS.",
      },
    ],
  }),
  component: Index,
});

import { createFileRoute } from "@tanstack/react-router";

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const horizRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const cinemaRef = useRef<HTMLElement>(null);
  const featurePinRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanupFns: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        gsap.set("[data-loader]", { autoAlpha: 0, pointerEvents: "none" });
        return;
      }

      // Reference-style preloader: measured progress, then a soft vertical curtain.
      const loaderProgress = { v: 0 };
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(
        loaderProgress,
        {
          v: 100,
          duration: 1.35,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = `${Math.floor(loaderProgress.v)}%`;
            }
          },
        },
        0,
      )
        .to("[data-loader-bar]", { scaleX: 1, duration: 1.35, ease: "power2.inOut" }, 0)
        .fromTo(
          "[data-loader-logo]",
          { yPercent: 50, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9 },
          0.12,
        )
        .to(
          "[data-loader]",
          { clipPath: "inset(0 0 100% 0)", duration: 1.05, ease: "expo.inOut" },
          "+=0.2",
        )
        .fromTo("[data-site-header]", { yPercent: -100 }, { yPercent: 0, duration: 0.9 }, "-=0.45")
        .fromTo(
          heroContentRef.current?.querySelectorAll("[data-hero-line]") ?? [],
          { yPercent: 118 },
          { yPercent: 0, duration: 1.15, stagger: 0.08, ease: "expo.out" },
          "-=0.65",
        )
        .fromTo(
          "[data-hero-meta]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 },
          "-=0.8",
        )
        .fromTo(
          heroImgRef.current,
          { scale: 1.18, y: 70, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 1.3 },
          "-=1.05",
        );

      // Hero uses reference-style parallax instead of a long pin, so the next section never goes blank.
      if (heroRef.current && heroImgRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.9,
            },
          })
          .to(heroImgRef.current, { scale: 1.12, yPercent: -14, ease: "none" }, 0)
          .to("[data-hero-title]", { yPercent: -12, opacity: 0.32, ease: "none" }, 0)
          .to("[data-hero-meta]", { y: -35, opacity: 0, ease: "none" }, 0)
          .to("[data-hero-fog]", { opacity: 0.94, ease: "none" }, 0);
      }

      // Horizontal benefits scroller
      if (horizRef.current && trackRef.current) {
        const section = horizRef.current;
        const track = trackRef.current;
        const progress = section.querySelector<HTMLElement>("[data-benefit-progress]");
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
        const syncSectionHeight = () => {
          section.style.height = `${distance() + window.innerHeight}px`;
        };
        const updateBenefitsRail = () => {
          const scrollDistance = Math.max(1, section.offsetHeight - window.innerHeight);
          const scrollProgress = gsap.utils.clamp(
            0,
            1,
            -section.getBoundingClientRect().top / scrollDistance,
          );

          gsap.set(track, { x: -distance() * scrollProgress });
          if (progress) {
            gsap.set(progress, { scaleX: scrollProgress });
          }
        };
        const syncAndUpdateBenefitsRail = () => {
          syncSectionHeight();
          updateBenefitsRail();
        };

        syncAndUpdateBenefitsRail();
        gsap.ticker.add(updateBenefitsRail);
        window.addEventListener("resize", syncAndUpdateBenefitsRail, { passive: true });
        cleanupFns.push(() => {
          gsap.ticker.remove(updateBenefitsRail);
          window.removeEventListener("resize", syncAndUpdateBenefitsRail);
        });
      }

      // Parallax product image
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: -16,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Pinned cinematic story: one background, masked lines, drifting glass notes.
      if (cinemaRef.current) {
        const lines = cinemaRef.current.querySelectorAll<HTMLElement>("[data-cinema-line]");
        const cards = cinemaRef.current.querySelectorAll<HTMLElement>("[data-cinema-card]");

        gsap.set(lines, { yPercent: 80, autoAlpha: 0 });
        gsap.set(lines[0], { yPercent: 0, autoAlpha: 1 });
        gsap.set(cards, { y: 42, autoAlpha: 0, filter: "blur(10px)" });
        gsap.set(cards[0], { y: 0, autoAlpha: 1, filter: "blur(0px)" });

        const cinemaTl = gsap.timeline({
          scrollTrigger: {
            trigger: cinemaRef.current,
            start: "top top",
            end: "+=285%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });

        cinemaTl.to("[data-cinema-bg]", { scale: 1.16, yPercent: -9, ease: "none" }, 0);
        lines.forEach((line, index) => {
          if (index === 0) return;
          const previousLine = lines[index - 1];
          const at = (index - 1) * 0.78 + 0.45;
          cinemaTl
            .to(
              previousLine,
              { yPercent: -72, autoAlpha: 0, duration: 0.34, ease: "power3.inOut" },
              at,
            )
            .fromTo(
              line,
              { yPercent: 72, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, duration: 0.42, ease: "power3.out" },
              at + 0.04,
            );
        });
        cards.forEach((card, index) => {
          if (index === 0) return;
          const previousCard = cards[index - 1];
          const at = (index - 1) * 0.78 + 0.58;
          cinemaTl
            .to(
              previousCard,
              { y: -26, autoAlpha: 0, filter: "blur(8px)", duration: 0.32, ease: "power3.inOut" },
              at,
            )
            .fromTo(
              card,
              { y: 34, autoAlpha: 0, filter: "blur(10px)" },
              { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.44, ease: "power3.out" },
              at + 0.04,
            );
        });
      }

      // Product close-up panels, pinned with crossfading image crops.
      if (featurePinRef.current) {
        const images = featurePinRef.current.querySelectorAll<HTMLElement>("[data-feature-image]");
        const panels = featurePinRef.current.querySelectorAll<HTMLElement>("[data-feature-panel]");

        gsap.set(images, { autoAlpha: 0, scale: 1.08 });
        gsap.set(images[0], { autoAlpha: 1, scale: 1 });
        gsap.set(panels, { autoAlpha: 0, y: 42, filter: "blur(10px)" });
        gsap.set(panels[0], { autoAlpha: 1, y: 0, filter: "blur(0px)" });

        const featureTl = gsap.timeline({
          scrollTrigger: {
            trigger: featurePinRef.current,
            start: "top top",
            end: "+=210%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });

        featurePanels.forEach((_, index) => {
          if (index === 0) return;
          const previousIndex = index - 1;
          const at = previousIndex * 0.78 + 0.52;
          featureTl
            .to(
              panels[previousIndex],
              { autoAlpha: 0, y: -30, filter: "blur(8px)", duration: 0.32, ease: "power3.inOut" },
              at,
            )
            .to(
              images[previousIndex],
              { autoAlpha: 0, scale: 0.98, duration: 0.34, ease: "power2.inOut" },
              at,
            )
            .to(images[index], { autoAlpha: 1, scale: 1, duration: 0.44, ease: "power2.out" }, at)
            .fromTo(
              panels[index],
              { autoAlpha: 0, y: 34, filter: "blur(10px)" },
              { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.44, ease: "power3.out" },
              at + 0.06,
            );
        });
      }

      // Card and copy stagger
      gsap.utils.toArray<HTMLElement>("[data-motion-copy]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          filter: "blur(8px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((el, i) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.9,
          ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Number count-ups
      gsap.utils.toArray<HTMLElement>("[data-countup]").forEach((el) => {
        const end = Number(el.dataset.countup ?? "100");
        const obj = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              v: end,
              duration: 1.6,
              ease: "power1.out",
              onUpdate: () => {
                el.textContent = obj.v.toFixed(end < 10 ? 2 : 0);
              },
            });
          },
        });
      });

      ScrollTrigger.refresh();
    });
    return () => {
      cleanupFns.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <>
      <SmoothScroll />

      {/* Loader */}
      <div
        data-loader
        className="fixed inset-0 z-[100] overflow-hidden bg-[color:var(--warm-shadow)] text-[color:var(--cream)]"
        style={{ clipPath: "inset(0 0 0 0)" }}
      >
        <img
          src={atmosHero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full scale-110 object-cover opacity-45 blur-sm"
        />
        <div className="absolute inset-0 bg-[color:var(--warm-shadow)]/45" />
        <div className="absolute left-4 right-4 top-7 h-px bg-[color:var(--cream)]/18 md:left-5 md:right-5">
          <div
            data-loader-bar
            className="h-full w-full origin-left scale-x-0 bg-[color:var(--cream)]"
          />
        </div>
        <div
          ref={counterRef}
          className="absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[11px] text-[color:var(--cream)]/80"
        >
          0%
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            data-loader-logo
            className="wordmark text-[clamp(30px,5vw,64px)] text-[color:var(--cream)]"
          >
            AYOCIN
          </div>
        </div>
      </div>

      <Nav />

      <main id="top" className="relative">
        {/* HERO */}
        <section
          ref={heroRef}
          className="relative min-h-screen overflow-hidden bg-[color:var(--warm-shadow)] px-4 pt-20 text-[color:var(--cream)] md:px-5"
        >
          <img
            src={interiorMorning}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full scale-105 object-cover opacity-40 blur-[2px]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(47,36,32,0.22),rgba(47,36,32,0.06)_44%,rgba(194,181,158,0.92)_100%)]" />
          <div
            data-hero-fog
            className="absolute inset-x-0 bottom-0 h-[45vh] bg-[linear-gradient(180deg,transparent,rgba(194,181,158,0.98))] opacity-70"
          />

          <div className="relative z-10 flex min-h-[calc(100vh-5rem)] flex-col justify-between border-b border-[color:var(--cream)]/18 pb-10 md:pb-11 lg:pb-12">
            <div ref={heroContentRef} className="pt-2">
              <h1
                data-hero-title
                className="select-none text-[clamp(58px,16vw,210px)] font-semibold leading-[0.82] text-[color:var(--cream)]"
              >
                {["Where design", "meets your", "well-being"].map((line) => (
                  <span key={line} className="block overflow-hidden">
                    <span data-hero-line className="block will-change-transform">
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            <div
              ref={heroImgRef}
              className="pointer-events-none absolute left-1/2 top-[45%] z-0 h-[72vh] w-[min(62vw,520px)] -translate-x-1/2 -translate-y-1/2 will-change-transform"
            >
              <img
                src={atmosHero}
                alt="ATMOS smart wellness object"
                className="size-full object-contain object-center drop-shadow-[0_35px_80px_rgba(35,24,20,0.35)]"
                width={1280}
                height={1600}
              />
            </div>

            <div className="relative z-20 grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-end">
              <p
                data-hero-meta
                className="max-w-[340px] text-[18px] font-medium leading-[1.05] text-[color:var(--ink)]/90 md:text-[24px]"
              >
                AYOCIN crafts smart interior pieces that bring air, light, and calm into your home.
              </p>
              <div
                data-hero-meta
                className="hidden font-mono text-[11px] font-medium uppercase text-[color:var(--ink)]/78 md:block"
              >
                Scroll down
              </div>
              <div
                data-hero-meta
                className="flex flex-wrap gap-3 font-mono text-[11px] font-medium uppercase text-[color:var(--ink)]/82 md:justify-end"
              >
                <span>• Air purification</span>
                <span>• Full-spectrum lighting</span>
                <span>• Red light calm</span>
              </div>
            </div>
          </div>
          <style>{`
            @keyframes scrollcue {
              0% { transform: translateY(-100%); }
              60% { transform: translateY(0); }
              100% { transform: translateY(100%); }
            }
          `}</style>
        </section>

        {/* CINEMATIC MANIFESTO */}
        <section
          ref={cinemaRef}
          className="relative h-screen overflow-hidden bg-[color:var(--ink)] text-[color:var(--cream)]"
        >
          <div data-cinema-bg className="absolute inset-0 will-change-transform">
            <img
              src={interiorMorning}
              alt=""
              aria-hidden="true"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(217,164,65,0.28),transparent_34%),linear-gradient(180deg,rgba(19,23,16,0.2),rgba(19,23,16,0.62))]" />
          </div>

          <div className="absolute left-4 top-24 z-10 font-mono text-[10px] uppercase text-[color:var(--cream)]/70 md:left-5">
            — 01 / Belief
          </div>

          <div className="absolute inset-0 z-10 grid place-items-center px-5 text-center">
            {cinemaLines.map((line) => (
              <div key={line} className="absolute max-w-[900px] overflow-hidden px-4">
                <h2
                  data-cinema-line
                  className="text-[clamp(36px,6vw,76px)] font-semibold leading-[0.98]"
                >
                  {line}
                </h2>
              </div>
            ))}
          </div>

          {cinemaCards.map((card, index) => (
            <article
              key={card.title}
              data-cinema-card
              className={`absolute z-10 w-[min(78vw,300px)] rounded-md border border-[color:var(--cream)]/14 bg-[color:var(--cream)]/10 p-6 shadow-2xl backdrop-blur-xl ${
                index === 0
                  ? "right-4 top-[22%] md:right-10"
                  : index === 1
                    ? "left-4 bottom-[18%] md:left-12"
                    : "right-4 bottom-[12%] md:right-12"
              }`}
            >
              <div className="mb-14 grid size-12 place-items-center rounded-full border border-[color:var(--cream)]/35 font-mono text-[11px]">
                {card.symbol}
              </div>
              <h3 className="text-[22px] font-semibold leading-tight">{card.title}</h3>
              <p className="mt-3 text-[13px] leading-[1.45] text-[color:var(--cream)]/82">
                {card.body}
              </p>
            </article>
          ))}
        </section>

        {/* ATMOS REVEAL */}
        <section
          id="atmos"
          ref={featurePinRef}
          className="relative h-screen overflow-hidden bg-[color:var(--menu-brown)] text-[color:var(--cream)]"
        >
          <div className="absolute left-4 top-24 z-20 font-mono text-[10px] uppercase text-[color:var(--cream)]/65 md:left-5">
            — 02 / The object
          </div>

          <div className="absolute inset-y-0 left-0 w-[62vw] overflow-hidden">
            {featurePanels.map((panel, index) => (
              <img
                key={panel.title}
                data-feature-image
                src={panel.image}
                alt=""
                aria-hidden={index !== 0}
                className={`absolute inset-0 size-full object-cover will-change-transform ${
                  index === 0 ? "object-[45%_50%]" : "object-center"
                }`}
              />
            ))}
          </div>

          <div className="absolute inset-y-0 right-4 z-20 w-[min(78vw,330px)] md:right-10">
            {featurePanels.map((panel, index) => (
              <article
                key={panel.title}
                data-feature-panel
                className={`absolute right-0 w-full rounded-md border border-[color:var(--cream)]/16 bg-[color:var(--menu-brown)]/72 p-7 shadow-2xl backdrop-blur-2xl ${panel.position}`}
              >
                <div className="mb-16 grid size-12 place-items-center rounded-full border border-[color:var(--cream)]/35 font-mono text-[11px]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h2 className="text-[26px] font-semibold leading-tight">{panel.title}</h2>
                <p className="mt-4 text-[13px] leading-[1.5] text-[color:var(--cream)]/80">
                  {panel.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="relative px-6 md:px-10 pb-32">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-3 gap-4">
            {capabilities.map((c, i) => (
              <article
                key={c.title}
                data-card
                className={`group relative p-8 md:p-10 rounded-sm flex flex-col gap-8 min-h-[420px] transition-transform duration-500 hover:-translate-y-2 ${
                  i === 1 ? "bg-[color:var(--sage)]" : "bg-[color:var(--cream-elev)]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="eyebrow">{c.eyebrow}</span>
                  <span className="font-mono text-[11px] text-[color:var(--ink)]/50">0{i + 1}</span>
                </div>
                <h3 className="text-h2 mt-auto max-w-[12ch]">{c.title}</h3>
                <p className="text-[14px] leading-[1.55] text-[color:var(--ink)]/75 max-w-sm">
                  {c.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* HORIZONTAL BENEFITS */}
        <section
          id="benefits"
          ref={horizRef}
          className="relative min-h-screen bg-[color:var(--cream-elev)]"
        >
          <div className="sticky top-0 h-screen overflow-hidden">
            <div className="absolute inset-0 opacity-[0.08]">
              <img
                src={interiorMorning}
                alt=""
                aria-hidden="true"
                className="size-full object-cover"
              />
            </div>
            <div className="absolute left-6 top-10 z-20 md:left-10">
              <div className="eyebrow">— 03 / Benefits</div>
              <h2 className="mt-8 hidden max-w-[8ch] text-[clamp(44px,7vw,108px)] font-light leading-[0.9] tracking-[-0.03em] md:block">
                Wellness in motion.
              </h2>
            </div>

            <div className="absolute bottom-9 left-6 right-6 z-20 h-px bg-[color:var(--ink)]/14 md:left-10 md:right-10">
              <div
                data-benefit-progress
                className="h-full origin-left scale-x-0 bg-[color:var(--ink)]"
              />
            </div>

            <div
              ref={trackRef}
              className="absolute left-0 top-0 flex h-full items-center gap-5 pl-[8vw] pr-[14vw] will-change-transform md:gap-8 md:pl-[min(40vw,560px)]"
            >
              {benefits.map((b, i) => (
                <article
                  key={b.title}
                  data-benefit-panel
                  className={`grid h-[62vh] w-[78vw] shrink-0 grid-rows-[1fr_auto] overflow-hidden rounded-sm border border-[color:var(--ink)]/12 shadow-[0_24px_70px_rgba(52,42,34,0.13)] md:w-[clamp(360px,34vw,540px)] ${b.tone}`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={b.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="size-full scale-105 object-cover transition-transform duration-700 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(46,34,29,0.42))]" />
                    <span className="absolute bottom-5 left-5 font-mono text-[11px] text-[color:var(--cream)]/82">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="grid min-h-[190px] content-between p-6 md:p-7">
                    <div className="flex items-start justify-between gap-5">
                      <h3 className="max-w-[9ch] text-[clamp(34px,4.2vw,62px)] font-light leading-[0.9] tracking-[-0.03em]">
                        {b.title}.
                      </h3>
                      <span className="font-mono text-[10px] uppercase text-[color:var(--stone)]">
                        Benefit
                      </span>
                    </div>
                    <p className="max-w-[31ch] text-[14px] leading-[1.45] text-[color:var(--ink)]/72">
                      {b.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section
          id="technology"
          className="relative bg-[color:var(--ink)] text-[color:var(--cream)] py-32 md:py-48 px-6 md:px-10 grain"
        >
          <div className="mx-auto max-w-[1440px] grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5 space-y-6">
              <div className="eyebrow text-[color:var(--cream)]/60">— 04 / Technology</div>
              <RevealText text="Engineered to disappear." as="h2" className="text-display" />
              <div className="grid grid-cols-2 gap-3 mt-10">
                <div className="aspect-square overflow-hidden rounded-sm">
                  <img
                    src={macroLed}
                    alt="LED ring macro"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-sm">
                  <img
                    src={macroFilter}
                    alt="HEPA filter macro"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
            <ol className="col-span-12 md:col-span-6 md:col-start-7 space-y-1">
              {tech.map((t) => (
                <li
                  key={t.n}
                  data-card
                  className="group grid grid-cols-12 gap-4 py-8 border-t border-[color:var(--cream)]/15 last:border-b cursor-default"
                >
                  <div className="col-span-2 font-mono text-[12px] text-[color:var(--cream)]/60 pt-1">
                    {t.n}
                  </div>
                  <div className="col-span-10">
                    <h3 className="text-h2 relative inline-block">
                      {t.t}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--honey)] transition-all duration-500 group-hover:w-full" />
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.55] text-[color:var(--cream)]/70 max-w-prose">
                      {t.d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* big numbers */}
          <div className="mx-auto max-w-[1440px] mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { v: 99.95, l: "% particulates captured", suffix: "%" },
              { v: 22, l: "dB night mode", suffix: "dB" },
              { v: 320, l: "m³/h CADR", suffix: "" },
              { v: 12, l: "months filter life", suffix: "" },
            ].map((s) => (
              <div key={s.l} className="border-t border-[color:var(--cream)]/15 pt-6">
                <div className="text-[clamp(40px,4vw,68px)] tracking-[-0.03em] leading-none">
                  <span data-countup={s.v}>0</span>
                  <span className="font-mono text-[18px] align-top ml-1 text-[color:var(--cream)]/60">
                    {s.suffix}
                  </span>
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--cream)]/60">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STORY */}
        <section id="story" className="relative px-6 md:px-10 py-32 md:py-48">
          <div className="mx-auto max-w-[1440px] grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 md:col-span-6 relative aspect-[4/5] overflow-hidden rounded-sm">
              <div data-parallax className="absolute inset-0 -top-10 -bottom-10">
                <img
                  src={interiorMorning}
                  alt="Morning interior"
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-8 space-y-8">
              <div className="eyebrow">— 05 / Story</div>
              <RevealText
                text="Wellness should feel like furniture, not a gadget."
                as="h2"
                className="text-display"
              />
              <p className="text-[15px] leading-[1.6] text-[color:var(--ink)]/80">
                We started AYOCIN in Amsterdam to challenge a quiet assumption — that health
                technology has to look like health technology. Plastic shells. Blinking lights. Apps
                that demand attention.
              </p>
              <p className="text-[15px] leading-[1.6] text-[color:var(--ink)]/80">
                ATMOS is our answer: a piece you place in a room because it belongs there, that
                happens to clean the air you breathe and tune the light around you — gently, all
                day, for years.
              </p>
              <blockquote className="text-h2 italic font-light max-w-[20ch] pt-4 border-t border-[color:var(--border)]">
                "An object you'd keep for a decade."
              </blockquote>
            </div>
          </div>
        </section>

        {/* SPECS */}
        <section className="relative bg-[color:var(--cream-elev)] py-24 md:py-32 px-6 md:px-10">
          <div className="mx-auto max-w-[1440px]">
            <div className="eyebrow mb-10">— 06 / Specifications</div>
            <dl className="divide-y divide-[color:var(--border)]">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-12 gap-4 py-5 items-baseline">
                  <dt className="col-span-5 md:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--stone)]">
                    {k}
                  </dt>
                  <dd className="col-span-7 md:col-span-9 text-[16px] md:text-[18px]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="relative py-10 border-y border-[color:var(--border)] overflow-hidden">
          <div className="flex marquee-track whitespace-nowrap text-[clamp(48px,8vw,120px)] tracking-[-0.03em] leading-none">
            {Array.from({ length: 2 }).map((_, n) => (
              <div key={n} className="flex shrink-0">
                {["AYOCIN", "ATMOS", "AMSTERDAM", "2025", "AYOCIN", "ATMOS"].map((w, i) => (
                  <span key={i} className="px-8 flex items-center gap-8">
                    <span>{w}</span>
                    <span className="text-[color:var(--honey)]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* PRE-ORDER */}
        <section id="preorder" className="relative px-6 md:px-10 py-32 md:py-48">
          <div className="mx-auto max-w-[1440px]">
            <div className="relative bg-[color:var(--sage)] rounded-sm px-8 md:px-16 py-24 md:py-32 text-center overflow-hidden grain">
              <div className="eyebrow mb-8">— 07 / Pre-order</div>
              <RevealText
                text="Be among the first."
                as="h2"
                className="text-hero max-w-[14ch] mx-auto"
              />
              <p className="mt-8 max-w-md mx-auto text-[15px] leading-[1.55] text-[color:var(--ink)]/80">
                First-ordered, first-delivered. Shipping mid-2025 across Europe.
              </p>
              <a
                href="https://shop.ayocin.com"
                className="group mt-12 inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] px-8 py-5 font-mono text-[12px] uppercase tracking-[0.18em] overflow-hidden relative"
              >
                <span className="relative z-10">Pre-order ATMOS</span>
                <span className="relative z-10 transition-transform group-hover:translate-x-1">
                  →
                </span>
                <span className="absolute inset-0 bg-[color:var(--honey)] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative bg-[color:var(--ink)] text-[color:var(--cream)] pt-24 px-6 md:px-10 overflow-hidden">
          <div className="mx-auto max-w-[1440px] grid grid-cols-12 gap-8 pb-20">
            <div className="col-span-12 md:col-span-5 space-y-6">
              <div className="eyebrow text-[color:var(--cream)]/60">Newsletter</div>
              <h3 className="text-h2 max-w-[14ch]">Slow news from a quiet brand.</h3>
              <form className="flex items-center border-b border-[color:var(--cream)]/30 pb-3 max-w-sm">
                <input
                  type="email"
                  placeholder="your@email"
                  className="flex-1 bg-transparent outline-none font-mono text-[14px] placeholder:text-[color:var(--cream)]/40"
                  aria-label="Email"
                />
                <button type="submit" aria-label="Subscribe" className="font-mono text-[14px]">
                  →
                </button>
              </form>
            </div>
            {[
              { h: "Shop", l: ["ATMOS", "Filters", "Accessories"] },
              { h: "Company", l: ["Story", "Journal", "Press"] },
              { h: "Legal", l: ["Terms", "Privacy", "Cookies"] },
            ].map((col) => (
              <div key={col.h} className="col-span-6 md:col-span-2 md:col-start-auto space-y-4">
                <div className="eyebrow text-[color:var(--cream)]/60">{col.h}</div>
                <ul className="space-y-2">
                  {col.l.map((i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-[14px] hover:text-[color:var(--honey)] transition-colors"
                      >
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mx-auto max-w-[1440px] flex flex-col md:flex-row justify-between gap-4 py-6 border-t border-[color:var(--cream)]/15 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--cream)]/60">
            <span>© 2025 AYOCIN · Amsterdam, NL</span>
            <span>Where design meets your well-being</span>
          </div>

          {/* giant wordmark */}
          <div className="relative w-full overflow-hidden -mb-[4vw] select-none pointer-events-none">
            <div
              className="text-center font-light leading-[0.8] tracking-[0.02em]"
              style={{
                fontSize: "clamp(120px, 28vw, 520px)",
                WebkitTextStroke: "1px rgba(250,243,235,0.4)",
                color: "transparent",
              }}
            >
              AYOCIN
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
