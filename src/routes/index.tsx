import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { RevealText } from "@/components/RevealText";
import viviForumApp from "@/assets/vivi/generated/vivi-forum-app.png";
import viviLaunchKit from "@/assets/vivi/generated/vivi-launch-kit.png";
import viviMagisterDevice from "@/assets/vivi/generated/vivi-magister-device.png";
import viviResearchLab from "@/assets/vivi/generated/vivi-research-lab.png";
import viviService from "@/assets/vivi/generated/vivi-service.png";
import viviWineMotion from "@/assets/vivi/generated/vivi-wine-motion.png";

gsap.registerPlugin(ScrollTrigger);

const media = {
  storyVideo:
    "https://idax-dati.s3.eu-west-3.amazonaws.com/vivis/la_nostra_storia/eccellenza_italiana_mondo.mp4",
  productVideo:
    "https://idax-dati.s3.eu-west-3.amazonaws.com/vivis/prodotti/hardware_software_rivoluzione.mp4",
};

const benefits = [
  {
    title: "Primo calice",
    body: "Pressione, ossigenazione e temperatura restano controllate per servire ogni calice con la stessa cura.",
    image: viviWineMotion,
    tone: "bg-[color:var(--cream)]",
  },
  {
    title: "Meno sprechi",
    body: "La bottiglia puo continuare a generare valore invece di fermarsi dopo l'apertura.",
    image: viviResearchLab,
    tone: "bg-[color:var(--mist)]",
  },
  {
    title: "Piu rotazione",
    body: "Il vino al calice diventa una proposta piu ampia, sostenibile e facile da raccontare.",
    image: viviMagisterDevice,
    tone: "bg-[color:var(--cream-elev)]",
  },
  {
    title: "Clienti fedeli",
    body: "Forum Vinarium rende visibile l'esperienza e invita il cliente a tornare per completarla.",
    image: viviForumApp,
    tone: "bg-[color:var(--cream)]",
  },
  {
    title: "AI sommelier",
    body: "Scanner, abbinamenti e consigli aiutano staff e ospiti a scegliere con piu sicurezza.",
    image: viviForumApp,
    tone: "bg-[color:var(--mist)]",
  },
  {
    title: "Formazione",
    body: "La prima attivazione include accompagnamento operativo per portare il sistema dentro il servizio.",
    image: viviService,
    tone: "bg-[color:var(--cream-elev)]",
  },
  {
    title: "Esclusiva",
    body: "L'accesso early-bird punta a proteggere il vantaggio competitivo dei primi partner sul territorio.",
    image: viviLaunchKit,
    tone: "bg-[color:var(--cream)]",
  },
  {
    title: "Supporto",
    body: "Assistenza dedicata e tecnologia protetta accompagnano il locale dopo l'installazione.",
    image: viviResearchLab,
    tone: "bg-[color:var(--mist)]",
  },
];

const capabilities = [
  {
    eyebrow: "01 / Hardware",
    title: "Magister Bibendi",
    body: "Il dispositivo versa vino senza aprire la bottiglia: ago guidato, pressione controllata e ricondizionamento elettronico lavorano insieme per preservare il contenuto.",
  },
  {
    eyebrow: "02 / App",
    title: "Forum Vinarium",
    body: "Una cantina digitale con AI: riconoscimento etichette, calici rimanenti, monitoraggio della qualita e consigli di degustazione.",
  },
  {
    eyebrow: "03 / Valore",
    title: "Vino vivo, sprechi bassi",
    body: "La stessa bottiglia puo essere valorizzata nel tempo, ampliando la vendita al calice e riducendo l'ossidazione prematura.",
  },
];

const cinemaLines = [
  "Il vino non finisce all'apertura.",
  "Ogni bottiglia puo restare viva.",
  "Ogni calice puo conservare valore.",
  "VIVI unisce tradizione, ricerca e AI.",
];

const cinemaCards = [
  {
    title: "Cuore irpino",
    body: "VIVI nasce dalla passione di tre ragazzi irpini e da studi universitari applicati al vino e alla ristorazione.",
    symbol: "AV",
  },
  {
    title: "Ricerca protetta",
    body: "Brevetto depositato, tecnologia protetta e sviluppo continuo per trasformare un problema quotidiano in vantaggio operativo.",
    symbol: "IP",
  },
  {
    title: "Per il servizio",
    body: "Ristoranti, wine bar ed enoteche possono proporre piu etichette al calice senza accettare sprechi come costo inevitabile.",
    symbol: "HO",
  },
  {
    title: "Esperienza digitale",
    body: "Forum Vinarium estende la degustazione con app, AI sommelier, cantina virtuale e tracciamento delle bottiglie ricondizionate.",
    symbol: "AI",
  },
];

const featurePanels = [
  {
    image: viviWineMotion,
    title: "Ogni calice come fosse il primo",
    body: "Magister Bibendi lavora sulla conservazione dopo l'apertura, mantenendo il gusto autentico calice dopo calice.",
    position: "top-[12%] md:top-[16%]",
  },
  {
    image: viviMagisterDevice,
    title: "Mescita automatizzata",
    body: "Il sistema permette di servire piu calici dalla stessa bottiglia, con controllo e ripetibilita nel tempo.",
    position: "top-[28%] md:top-[30%]",
  },
  {
    image: viviForumApp,
    title: "Forum Vinarium",
    body: "L'app mostra vini ricondizionati, calici disponibili e consigli di degustazione per rendere l'esperienza memorabile.",
    position: "top-[44%] md:top-[46%]",
  },
  {
    image: viviResearchLab,
    title: "Tecnologia brevettata",
    body: "Ricerca universitaria, R&D e brevetto internazionale danno ai partner un sistema difficile da replicare.",
    position: "top-[58%] md:top-[60%]",
  },
];

const tech = [
  {
    n: "01",
    t: "Ago guidato e ricondizionamento",
    d: "L'inserimento controllato preserva il tappo e permette alla bottiglia di essere conservata come se fosse nuova, con minor volume interno.",
  },
  {
    n: "02",
    t: "Pressione e ossigenazione",
    d: "La mescita viene controllata per ridurre ossidazione prematura e perdita di qualita organolettica.",
  },
  {
    n: "03",
    t: "Cantina digitale",
    d: "Forum Vinarium traccia bottiglie, calici rimanenti, periodo di conservazione e dati utili al servizio.",
  },
  {
    n: "04",
    t: "AI sommelier",
    d: "Scanner visivo, abbinamenti, temperature ideali e suggerimenti aiutano ospiti e personale a scegliere meglio.",
  },
];

const stats = [
  { v: 7, l: "calici potenziali dalla stessa bottiglia", suffix: "+" },
  { v: 50, l: "ROI per bottiglia al calice indicato", suffix: "%" },
  { v: 45, l: "K euro di risparmio medio annuo sprechi indicato", suffix: "K" },
  { v: 3, l: "ragazzi irpini dietro VIVI", suffix: "" },
];

const specs = [
  ["Societa", "Vivi S.R.L. - Startup innovativa"],
  ["Prodotti", "Magister Bibendi / Forum Vinarium"],
  ["Settore", "Vino, ristorazione, enoteche e hospitality"],
  ["Tecnologia", "Brevetto depositato / tecnologia protetta"],
  ["Compatibilita attuale", "Vino fermo; frizzante e spumanti in sviluppo"],
  ["App", "Scanner, AI sommelier, cantina virtuale, qualita in tempo reale"],
  ["Sede", "Atripalda (AV), Italia"],
  ["Contatto", "vivi.commerciale@gmail.com"],
];

const awards = [
  ["Invitalia", "3° posto nazionale"],
  ["Start Cup Campania", "Premio speciale studenti"],
  ["SeiUniSa", "Classificati 1° posto"],
  ["DevelHope StartCup", "Tra i 5 vincitori della startup"],
];

const offerCards = [
  {
    title: "Posti limitati",
    body: "Primo lotto in produzione limitata, con precedenza per chi entra ora in lista.",
    image: viviLaunchKit,
    span: "md:col-span-5 md:row-span-2",
    min: "min-h-[420px] md:min-h-[620px]",
  },
  {
    title: "Early bird",
    body: "Prezzo riservato e accesso prioritario ai primi tester.",
    image: viviWineMotion,
    span: "md:col-span-3",
    min: "min-h-[250px]",
  },
  {
    title: "Formazione gratis",
    body: "Sessione operativa per portare il sistema dentro il lavoro dello staff.",
    image: viviService,
    span: "md:col-span-4",
    min: "min-h-[250px]",
  },
  {
    title: "Supporto e assistenza",
    body: "Accompagnamento tecnico dedicato dopo l'attivazione.",
    image: viviResearchLab,
    span: "md:col-span-3",
    min: "min-h-[250px]",
  },
  {
    title: "Esclusiva territoriale",
    body: "Un vantaggio competitivo concreto per chi introduce VIVI nella propria zona.",
    image: viviLaunchKit,
    span: "md:col-span-4",
    min: "min-h-[250px]",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    meta: [
      { title: "VIVI - Innovazione italiana per vino e ristorazione" },
      {
        name: "description",
        content:
          "Vivi S.R.L. sviluppa Magister Bibendi e Forum Vinarium: tecnologia italiana per conservare il vino dopo l'apertura, ridurre sprechi e valorizzare ogni calice.",
      },
      {
        property: "og:title",
        content: "VIVI - Ogni calice come fosse il primo",
      },
      {
        property: "og:description",
        content:
          "Magister Bibendi e Forum Vinarium: hardware, app e AI per la nuova esperienza del vino al calice.",
      },
    ],
  }),
  component: Index,
});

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
          { scale: 1.16, y: 70, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 1.3 },
          "-=1.05",
        );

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
          .to(heroImgRef.current, { scale: 1.09, yPercent: -12, ease: "none" }, 0)
          .to("[data-hero-title]", { yPercent: -11, opacity: 0.28, ease: "none" }, 0)
          .to("[data-hero-meta]", { y: -35, opacity: 0, ease: "none" }, 0)
          .to("[data-hero-fog]", { opacity: 0.95, ease: "none" }, 0);
      }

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
          ScrollTrigger.refresh();
        };
        const scheduleRailSync = () => requestAnimationFrame(syncAndUpdateBenefitsRail);

        syncAndUpdateBenefitsRail();
        gsap.ticker.add(updateBenefitsRail);
        window.addEventListener("resize", syncAndUpdateBenefitsRail, { passive: true });
        window.addEventListener("load", syncAndUpdateBenefitsRail, { passive: true });
        track.querySelectorAll("img").forEach((img) => {
          img.addEventListener("load", scheduleRailSync, { passive: true });
        });
        cleanupFns.push(() => {
          gsap.ticker.remove(updateBenefitsRail);
          window.removeEventListener("resize", syncAndUpdateBenefitsRail);
          window.removeEventListener("load", syncAndUpdateBenefitsRail);
          track.querySelectorAll("img").forEach((img) => {
            img.removeEventListener("load", scheduleRailSync);
          });
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: -16,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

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
            end: `+=${featurePanels.length * 78}%`,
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
                el.textContent = obj.v.toFixed(end < 10 ? 0 : 0);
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

      <div
        data-loader
        className="fixed inset-0 z-[100] overflow-hidden bg-[color:var(--menu-brown)] text-[color:var(--cream)]"
        style={{ clipPath: "inset(0 0 0 0)" }}
      >
        <img
          src={viviWineMotion}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full scale-110 object-cover opacity-35 blur-sm"
        />
        <div className="absolute inset-0 bg-[color:var(--menu-brown)]/58" />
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
            className="wordmark text-[clamp(34px,6vw,78px)] text-[color:var(--cream)]"
          >
            VIVI
          </div>
        </div>
      </div>

      <Nav />

      <main id="top" className="relative">
        <section
          ref={heroRef}
          className="relative min-h-screen overflow-hidden bg-[color:var(--menu-brown)] px-4 pt-20 text-[color:var(--cream)] md:px-5"
        >
          <img
            src={viviWineMotion}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full scale-105 object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(34,14,22,0.68),rgba(34,14,22,0.16)_48%,rgba(242,234,218,0.96)_100%)]" />
          <div
            data-hero-fog
            className="absolute inset-x-0 bottom-0 h-[45vh] bg-[linear-gradient(180deg,transparent,rgba(242,234,218,0.98))] opacity-72"
          />

          <div className="relative z-10 flex min-h-[calc(100vh-5rem)] flex-col justify-between border-b border-[color:var(--cream)]/18 pb-10 md:pb-11 lg:pb-12">
            <div ref={heroContentRef} className="pt-2">
              <h1
                data-hero-title
                className="select-none text-[clamp(56px,15vw,208px)] font-semibold leading-[0.84] text-[color:var(--cream)]"
              >
                {["Ogni calice", "come fosse", "il primo"].map((line, index, lines) => (
                  <span key={line} className="block overflow-hidden">
                    <span data-hero-line className="block will-change-transform">
                      {line}
                      {index < lines.length - 1 ? " " : ""}
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            <div
              ref={heroImgRef}
              className="pointer-events-none absolute left-1/2 top-[48%] z-0 hidden aspect-[3/4] h-[62vh] max-h-[660px] min-h-[360px] w-auto -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-sm border border-[color:var(--cream)]/20 bg-[color:var(--menu-brown)]/20 shadow-[0_38px_90px_rgba(24,10,13,0.45)] backdrop-blur-sm will-change-transform md:block"
            >
              <img
                src={viviMagisterDevice}
                alt="Illustrazione di bottiglia e calice per il sistema VIVI"
                className="size-full object-cover"
              />
            </div>

            <div className="relative z-20 grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-end">
              <p
                data-hero-meta
                className="max-w-[390px] text-[18px] font-medium leading-[1.08] text-[color:var(--ink)]/92 md:text-[25px]"
              >
                Innovazione italiana per conservare il vino, ridurre sprechi e valorizzare ogni
                bottiglia al calice.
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
                <span>• Magister Bibendi</span>
                <span>• Forum Vinarium</span>
                <span>• Made in Italy</span>
              </div>
            </div>
          </div>
        </section>

        <section
          ref={cinemaRef}
          className="relative h-screen overflow-hidden bg-[color:var(--ink)] text-[color:var(--cream)]"
        >
          <div data-cinema-bg className="absolute inset-0 will-change-transform">
            <video
              src={media.storyVideo}
              poster={viviService}
              muted
              autoPlay
              loop
              playsInline
              aria-hidden="true"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(204,29,65,0.3),transparent_34%),linear-gradient(180deg,rgba(32,10,19,0.24),rgba(32,10,19,0.75))]" />
          </div>

          <div className="absolute left-4 top-24 z-10 font-mono text-[10px] uppercase text-[color:var(--cream)]/70 md:left-5">
            - 01 / La missione
          </div>

          <div className="absolute inset-0 z-10 grid place-items-center px-5 text-center">
            {cinemaLines.map((line) => (
              <div key={line} className="absolute max-w-[950px] overflow-hidden px-4">
                <h2
                  data-cinema-line
                  className="text-[clamp(34px,6vw,78px)] font-semibold leading-[0.98]"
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
              className={`absolute z-10 w-[min(82vw,320px)] rounded-md border border-[color:var(--cream)]/14 bg-[color:var(--cream)]/10 p-6 shadow-2xl backdrop-blur-xl ${
                index === 0
                  ? "right-4 top-[20%] md:right-10"
                  : index === 1
                    ? "left-4 bottom-[17%] md:left-12"
                    : index === 2
                      ? "right-4 bottom-[11%] md:right-12"
                      : "left-4 top-[18%] md:left-12"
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

        <section
          id="prodotti"
          ref={featurePinRef}
          className="relative h-screen overflow-hidden bg-[color:var(--menu-brown)] text-[color:var(--cream)]"
        >
          <div className="absolute left-4 top-24 z-20 font-mono text-[10px] uppercase text-[color:var(--cream)]/65 md:left-5">
            - 02 / Prodotti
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

          <div className="absolute inset-y-0 right-4 z-20 w-[min(82vw,380px)] md:right-10">
            {featurePanels.map((panel, index) => (
              <article
                key={panel.title}
                data-feature-panel
                className={`absolute right-0 w-full rounded-md border border-[color:var(--cream)]/16 bg-[color:var(--menu-brown)]/72 p-7 shadow-2xl backdrop-blur-2xl ${panel.position}`}
              >
                <div className="mb-14 grid size-12 place-items-center rounded-full border border-[color:var(--cream)]/35 font-mono text-[11px]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h2 className="text-[25px] font-semibold leading-tight">{panel.title}</h2>
                <p className="mt-4 text-[13px] leading-[1.5] text-[color:var(--cream)]/80">
                  {panel.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative px-6 pb-32 md:px-10">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 md:grid-cols-3">
            {capabilities.map((c, i) => (
              <article
                key={c.title}
                data-card
                className={`group relative flex min-h-[420px] flex-col gap-8 rounded-sm p-8 transition-transform duration-500 hover:-translate-y-2 md:p-10 ${
                  i === 1 ? "bg-[color:var(--mist)]" : "bg-[color:var(--cream-elev)]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="eyebrow">{c.eyebrow}</span>
                  <span className="font-mono text-[11px] text-[color:var(--ink)]/50">0{i + 1}</span>
                </div>
                <h3 className="text-h2 mt-auto max-w-[13ch]">{c.title}</h3>
                <p className="max-w-sm text-[14px] leading-[1.55] text-[color:var(--ink)]/75">
                  {c.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="benefici"
          ref={horizRef}
          className="relative min-h-screen bg-[color:var(--cream-elev)]"
        >
          <div className="sticky top-0 h-screen overflow-hidden">
            <div className="absolute inset-0 opacity-[0.09]">
              <img
                src={viviWineMotion}
                alt=""
                aria-hidden="true"
                className="size-full object-cover"
              />
            </div>
            <div className="absolute left-6 top-10 z-20 md:left-10">
              <div className="eyebrow">- 03 / Benefici</div>
              <h2 className="mt-8 hidden max-w-[9ch] text-[clamp(44px,7vw,108px)] font-light leading-[0.9] md:block">
                Valore in movimento.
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
                  className={`grid h-[62vh] w-[78vw] shrink-0 grid-rows-[1fr_auto] overflow-hidden rounded-sm border border-[color:var(--ink)]/12 shadow-[0_24px_70px_rgba(52,24,34,0.13)] md:w-[clamp(360px,34vw,540px)] ${b.tone}`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={b.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="size-full scale-105 object-cover transition-transform duration-700 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(46,10,22,0.42))]" />
                    <span className="absolute bottom-5 left-5 font-mono text-[11px] text-[color:var(--cream)]/82">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="grid min-h-[196px] content-between p-6 md:p-7">
                    <div className="flex items-start justify-between gap-5">
                      <h3 className="max-w-[10ch] text-[clamp(32px,4vw,58px)] font-light leading-[0.93]">
                        {b.title}.
                      </h3>
                      <span className="font-mono text-[10px] uppercase text-[color:var(--stone)]">
                        Benefit
                      </span>
                    </div>
                    <p className="max-w-[33ch] text-[14px] leading-[1.45] text-[color:var(--ink)]/72">
                      {b.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="tecnologia"
          className="grain relative bg-[color:var(--ink)] px-6 py-32 text-[color:var(--cream)] md:px-10 md:py-48"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8">
            <div className="col-span-12 space-y-6 md:col-span-5">
              <div className="eyebrow text-[color:var(--cream)]/60">- 04 / Tecnologia</div>
              <RevealText
                text="Hardware, app e AI nello stesso ecosistema."
                as="h2"
                className="text-display"
              />
              <div className="mt-10 grid grid-cols-2 gap-3">
                <div className="aspect-square overflow-hidden rounded-sm">
                  <img
                    src={viviResearchLab}
                    alt="Tecnologia brevettata VIVI"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-sm">
                  <img
                    src={viviForumApp}
                    alt="Esperienza Forum Vinarium"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
            <ol className="col-span-12 space-y-1 md:col-span-6 md:col-start-7">
              {tech.map((t) => (
                <li
                  key={t.n}
                  data-card
                  className="group grid cursor-default grid-cols-12 gap-4 border-t border-[color:var(--cream)]/15 py-8 last:border-b"
                >
                  <div className="col-span-2 pt-1 font-mono text-[12px] text-[color:var(--cream)]/60">
                    {t.n}
                  </div>
                  <div className="col-span-10">
                    <h3 className="text-h2 relative inline-block">
                      {t.t}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--honey)] transition-all duration-500 group-hover:w-full" />
                    </h3>
                    <p className="mt-3 max-w-prose text-[15px] leading-[1.55] text-[color:var(--cream)]/70">
                      {t.d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mx-auto mt-24 grid max-w-[1440px] grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="border-t border-[color:var(--cream)]/15 pt-6">
                <div className="text-[clamp(40px,4vw,68px)] leading-none">
                  <span data-countup={s.v}>0</span>
                  <span className="ml-1 align-top font-mono text-[18px] text-[color:var(--cream)]/60">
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

        <section id="storia" className="relative px-6 py-32 md:px-10 md:py-48">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-8">
            <div className="relative col-span-12 aspect-[4/5] overflow-hidden rounded-sm md:col-span-6">
              <div data-parallax className="absolute inset-0 -bottom-10 -top-10">
                <video
                  src={media.productVideo}
                  poster={viviMagisterDevice}
                  muted
                  autoPlay
                  loop
                  playsInline
                  aria-label="VIVI hardware e software per il vino"
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="col-span-12 space-y-8 md:col-span-5 md:col-start-8">
              <div className="eyebrow">- 05 / Chi siamo</div>
              <RevealText
                text="Innovazione italiana nata tra universita, vino e ristorazione."
                as="h2"
                className="text-display"
              />
              <p className="text-[15px] leading-[1.6] text-[color:var(--ink)]/80">
                VIVI rivoluziona il settore del vino e della ristorazione attraverso tecnologie
                all'avanguardia nate da studi universitari e dalla passione di tre ragazzi irpini.
              </p>
              <p className="text-[15px] leading-[1.6] text-[color:var(--ink)]/80">
                La missione e ridurre gli sprechi, aumentare la percezione del valore del prodotto
                vinicolo e rendere l'esperienza enologica piu accessibile, sostenibile e memorabile.
              </p>
              <blockquote className="text-h2 max-w-[21ch] border-t border-[color:var(--border)] pt-4 font-light italic">
                "Per vedere il calice sempre mezzo pieno."
              </blockquote>
            </div>
          </div>
        </section>

        <section className="relative bg-[color:var(--cream-elev)] px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1440px]">
            <div className="eyebrow mb-10">- 06 / Scheda rapida</div>
            <dl className="divide-y divide-[color:var(--border)]">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-12 items-baseline gap-4 py-5">
                  <dt className="col-span-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--stone)] md:col-span-3">
                    {k}
                  </dt>
                  <dd className="col-span-7 text-[16px] md:col-span-9 md:text-[18px]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="relative overflow-hidden border-y border-[color:var(--border)] py-10">
          <div className="marquee-track flex whitespace-nowrap text-[clamp(44px,8vw,118px)] leading-none">
            {Array.from({ length: 2 }).map((_, n) => (
              <div key={n} className="flex shrink-0">
                {[
                  "VIVI",
                  "MAGISTER BIBENDI",
                  "FORUM VINARIUM",
                  "MADE IN ITALY",
                  "VINO",
                  "RISTORAZIONE",
                ].map((w, i) => (
                  <span key={i} className="flex items-center gap-8 px-8">
                    <span>{w}</span>
                    <span className="text-[color:var(--honey)]">*</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="relative bg-[color:var(--ink)] px-6 py-24 text-[color:var(--cream)] md:px-10 md:py-36">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <div className="eyebrow text-[color:var(--cream)]/60">- 07 / Riconoscimenti</div>
              <h2 className="text-display mt-8 max-w-[9ch]">Gia scelti dall'innovazione.</h2>
            </div>
            <div className="col-span-12 grid gap-4 md:col-span-7 md:grid-cols-2">
              {awards.map(([name, body], index) => (
                <article
                  key={name}
                  data-card
                  className="min-h-[190px] rounded-sm border border-[color:var(--cream)]/12 bg-[color:var(--cream)]/8 p-6 backdrop-blur"
                >
                  <div className="font-mono text-[11px] text-[color:var(--cream)]/54">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-10 text-[26px] font-semibold leading-tight">{name}</h3>
                  <p className="mt-3 text-[14px] text-[color:var(--cream)]/68">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="lista" className="relative px-6 py-32 md:px-10 md:py-48">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-16 max-w-5xl">
              <div className="eyebrow mb-8">- 08 / Lista esclusiva</div>
              <RevealText text="La prima produzione e limitata." as="h2" className="text-display" />
              <p className="mt-7 max-w-3xl text-[16px] leading-[1.65] text-[color:var(--ink)]/76">
                Chi entra ora nella lista d'attesa ottiene prezzo early-bird, formazione gratuita,
                supporto tecnico prioritario e la possibilita di introdurre per primo questa
                esperienza nella propria zona.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {offerCards.map((card) => (
                <article
                  key={card.title}
                  data-card
                  className={`relative overflow-hidden rounded-sm p-6 text-[color:var(--cream)] md:p-8 ${card.span} ${card.min}`}
                >
                  <img
                    src={card.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,9,17,0.16),rgba(35,9,17,0.74))]" />
                  <div className="relative z-10 flex h-full flex-col justify-end">
                    <h3 className="text-[clamp(24px,3vw,44px)] font-semibold leading-tight">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-[14px] leading-[1.5] text-[color:var(--cream)]/78">
                      {card.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contatti" className="relative px-6 pb-32 md:px-10 md:pb-48">
          <div className="mx-auto max-w-[1440px]">
            <div className="grain relative overflow-hidden rounded-sm bg-[color:var(--mist)] px-8 py-24 text-center md:px-16 md:py-32">
              <div className="eyebrow mb-8">- 09 / Contatti</div>
              <RevealText
                text="Porta VIVI nel tuo locale."
                as="h2"
                className="text-hero mx-auto max-w-[14ch]"
              />
              <p className="mx-auto mt-8 max-w-xl text-[15px] leading-[1.55] text-[color:var(--ink)]/80">
                Scrivici per entrare nella lista, richiedere una demo o valutare Magister Bibendi e
                Forum Vinarium per il tuo ristorante, wine bar o enoteca.
              </p>
              <a
                href="mailto:vivi.commerciale@gmail.com?subject=Richiesta%20informazioni%20VIVI"
                className="group relative mt-12 inline-flex items-center gap-3 overflow-hidden rounded-full bg-[color:var(--ink)] px-8 py-5 font-mono text-[12px] uppercase tracking-[0.18em] text-[color:var(--cream)]"
              >
                <span className="relative z-10">vivi.commerciale@gmail.com</span>
                <span className="relative z-10 transition-transform group-hover:translate-x-1">
                  -&gt;
                </span>
                <span className="absolute inset-0 translate-y-full bg-[color:var(--honey)] transition-transform duration-500 group-hover:translate-y-0" />
              </a>
            </div>
          </div>
        </section>

        <footer className="relative overflow-hidden bg-[color:var(--ink)] px-6 pt-24 text-[color:var(--cream)] md:px-10">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 pb-20">
            <div className="col-span-12 space-y-6 md:col-span-5">
              <div className="eyebrow text-[color:var(--cream)]/60">VIVI S.R.L.</div>
              <h3 className="text-h2 max-w-[15ch]">Innovazione italiana per il vino al calice.</h3>
              <p className="max-w-sm text-[14px] leading-[1.6] text-[color:var(--cream)]/68">
                Startup innovativa made in Italy. Brevetto depositato, tecnologia protetta, Magister
                Bibendi e Forum Vinarium.
              </p>
            </div>
            {[
              { h: "Prodotti", l: ["Magister Bibendi", "Forum Vinarium", "AI Sommelier"] },
              { h: "Azienda", l: ["Chi siamo", "Riconoscimenti", "Atripalda (AV)"] },
              { h: "Legal", l: ["Privacy Policy", "Cookie Policy"] },
            ].map((col) => (
              <div key={col.h} className="col-span-6 space-y-4 md:col-span-2 md:col-start-auto">
                <div className="eyebrow text-[color:var(--cream)]/60">{col.h}</div>
                <ul className="space-y-2">
                  {col.l.map((i) => (
                    <li key={i}>
                      <a
                        href={
                          i === "Privacy Policy"
                            ? "https://www.iubenda.com/privacy-policy/77309331"
                            : i === "Cookie Policy"
                              ? "https://www.iubenda.com/privacy-policy/77309331/cookie-policy"
                              : "#top"
                        }
                        className="text-[14px] transition-colors hover:text-[color:var(--honey)]"
                      >
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 border-t border-[color:var(--cream)]/15 py-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--cream)]/60 md:flex-row">
            <span>© {new Date().getFullYear()} VIVI - Tutti i diritti riservati</span>
            <span>Brevetto depositato • Tecnologia protetta • Made in Italy</span>
          </div>

          <div className="relative -mb-[4vw] w-full overflow-hidden select-none">
            <div
              className="text-center font-light leading-[0.8] tracking-[0.02em]"
              style={{
                fontSize: "clamp(120px, 28vw, 520px)",
                WebkitTextStroke: "1px rgba(250,243,235,0.4)",
                color: "transparent",
              }}
            >
              VIVI
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
