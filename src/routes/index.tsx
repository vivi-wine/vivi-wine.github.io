import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { RevealText } from "@/components/RevealText";
import viviDeviceExploded from "@/assets/vivi/generated/vivi-device-exploded-premium.webp";
import viviDevicePour from "@/assets/vivi/generated/vivi-device-pour-behind-bottle.webp";
import viviDeviceReference from "@/assets/vivi/generated/vivi-device-reference.jpg";
import viviForumAppUi from "@/assets/vivi/generated/vivi-forum-app-ui-generic.webp";
import viviForumLoyalty from "@/assets/vivi/generated/vivi-forum-loyalty-styled.webp";
import viviForumRotation from "@/assets/vivi/generated/vivi-forum-rotation-styled.webp";
import viviLaunchPilot from "@/assets/vivi/generated/vivi-launch-pilot-styled.webp";
import viviMissionAppCellar from "@/assets/vivi/generated/vivi-mission-app-cellar-generic.webp";
import viviServiceTraining from "@/assets/vivi/generated/vivi-service-training-styled.webp";
import viviSupportStatus from "@/assets/vivi/generated/vivi-support-status-styled.webp";
import viviTeamPhoto from "@/assets/vivi/generated/vivi-team-real-founders.jpeg";
import viviWasteReduction from "@/assets/vivi/generated/vivi-waste-reduction-generic.webp";
import viviWineMotion from "@/assets/vivi/generated/vivi-wine-motion-premium.webp";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    title: "Primo calice",
    body: "Dal primo servizio all'ultimo, pressione, ossigenazione e temperatura restano sotto controllo.",
    image: viviDevicePour,
    tone: "bg-[color:var(--cream)]",
  },
  {
    title: "Meno sprechi",
    body: "Una bottiglia aperta resta una proposta da servire, non un valore da lasciare in cantina.",
    image: viviWasteReduction,
    tone: "bg-[color:var(--mist)]",
  },
  {
    title: "Più rotazione",
    body: "Più etichette al calice danno respiro alla carta vini e nuove occasioni al servizio.",
    image: viviForumRotation,
    tone: "bg-[color:var(--cream-elev)]",
  },
  {
    title: "Clienti fedeli",
    body: "Forum Vinarium accompagna la scelta e dà al cliente un motivo concreto per tornare.",
    image: viviForumLoyalty,
    tone: "bg-[color:var(--cream)]",
  },
];

const cinemaLines = [
  "La bottiglia resta nella tua cantina.",
  "L'applicazione riconosce cosa hai a scaffale.",
  "Il dispositivo entra nel tappo.",
  "Il calice arriva pulito, tracciato, vivo.",
];

const cinemaCards = [
  {
    title: "Scansione da remoto",
    body: "Forum Vinarium legge le bottiglie conservate in orizzontale e mostra quali etichette sono disponibili.",
    symbol: "01",
  },
  {
    title: "Scheda del vino",
    body: "Il locale seleziona una bottiglia e apre la scheda con profilo, temperatura, abbinamenti e stato di conservazione.",
    symbol: "02",
  },
  {
    title: "Uso sul tavolo",
    body: "La bottiglia scelta arriva sul tavolo in legno, il dispositivo entra nel tappo e versa senza interrompere il racconto.",
    symbol: "03",
  },
  {
    title: "Stato aggiornato",
    body: "Dopo il servizio l'applicazione torna alla scheda: giorno di apertura, calici restanti e stato di conservazione aggiornato.",
    symbol: "04",
  },
];

const featurePanels = [
  {
    image: viviDevicePour,
    title: "Ogni calice come fosse il primo",
    body: "Magister Bibendi protegge il servizio dopo l'apertura, per offrire la stessa cura dal primo calice all'ultimo.",
    position: "top-[12%] md:top-[16%]",
  },
  {
    image: viviDeviceReference,
    title: "Mescita automatizzata",
    body: "Il personale serve più calici dalla stessa bottiglia con un gesto controllato e ripetibile.",
    position: "top-[28%] md:top-[30%]",
  },
  {
    image: viviForumAppUi,
    title: "Forum Vinarium",
    body: "L'applicazione riunisce vini disponibili, calici restanti e consigli di degustazione in un'unica vista.",
    position: "top-[44%] md:top-[46%]",
  },
  {
    image: viviDeviceExploded,
    title: "Ricerca applicata",
    body: "Ricerca universitaria, sviluppo tecnico e prove sul campo costruiscono un sistema pensato per il servizio professionale.",
    position: "top-[58%] md:top-[60%]",
  },
];

const tech = [
  {
    n: "01",
    t: "Ago guidato e ricondizionamento",
    d: "L'inserimento controllato preserva il tappo e aiuta la bottiglia aperta a restare utilizzabile più a lungo, con minor volume interno.",
  },
  {
    n: "02",
    t: "Pressione e ossigenazione",
    d: "La mescita viene controllata per ridurre ossidazione prematura e perdita di qualità organolettica.",
  },
  {
    n: "03",
    t: "Cantina digitale",
    d: "Forum Vinarium traccia bottiglie, calici rimanenti, periodo di conservazione e dati utili al servizio.",
  },
  {
    n: "04",
    t: "Scocche, aghi e ugelli personalizzabili",
    d: "La progettazione modulare permette finiture, materiali, aghi e ugelli diversi in base al contesto di servizio e alle funzioni richieste.",
  },
];

const appFlow = [
  [
    "01",
    "Cantina visibile",
    "Le bottiglie restano in orizzontale, ma diventano consultabili dall'applicazione anche prima del servizio.",
  ],
  [
    "02",
    "Scelta guidata",
    "Ogni vino può aprire una scheda con abbinamenti, temperatura, note di servizio e disponibilità al calice.",
  ],
  [
    "03",
    "Tracciamento",
    "Dopo l'uso la scheda si aggiorna con giorno di apertura, calici restanti e finestra di conservazione.",
  ],
];

const customization = [
  "Scocche in finiture diverse per adattarsi al locale",
  "Aghi e ugelli dedicati a funzioni differenti",
  "Componenti ispezionabili per manutenzione e aggiornamenti",
  "Esperienza applicativa collegata al ciclo reale della bottiglia",
];

const stats = [
  { v: 1, l: "bottiglia seguita nel ciclo del servizio", suffix: "" },
  { v: 3, l: "flussi collegati: dispositivo, applicazione e servizio", suffix: "" },
  { v: 4, l: "fasi operative tracciate nell'applicazione", suffix: "" },
  { v: 3, l: "fondatori irpini dietro VIVI", suffix: "" },
];

const specs = [
  ["Società", "Vivi S.R.L. - Impresa innovativa"],
  ["Prodotti", "Magister Bibendi / Forum Vinarium"],
  ["Settore", "Vino, ristorazione, enoteche e ospitalità"],
  ["Tecnologia", "Domanda di brevetto in corso / sviluppo tecnico"],
  ["Compatibilità attuale", "Vino fermo; frizzante e spumanti in sviluppo"],
  ["Applicazione", "Scansione, sommelier digitale, cantina virtuale, qualità in tempo reale"],
  ["Sede", "Atripalda (AV), Italia"],
  ["Contatto", "vivi.commerciale@gmail.com"],
];

const awards = [
  ["Invitalia", "Percorso nazionale per imprese innovative"],
  ["Start Cup Campania", "Percorso universitario per imprese innovative"],
  ["SeiUniSa", "Percorso universitario"],
  ["DevelHope StartCup", "Programma per imprese innovative"],
];

const teamSupport = [
  [
    "Squadra",
    "Tre giovani irpini uniscono vino, ristorazione, progettazione di prodotto e sviluppo applicativo.",
  ],
  [
    "Università",
    "Il progetto nasce da ricerca applicata, prove e competenze tecniche maturate nel percorso universitario.",
  ],
  [
    "Percorsi",
    "Tutoraggio e programmi per imprese innovative hanno accompagnato il percorso e accelerato lo sviluppo.",
  ],
];

const offerCards = [
  {
    title: "Dimostrazione dedicata",
    body: "Vediamo insieme carta vini, servizio e obiettivi del tuo locale.",
    image: viviLaunchPilot,
    imageClass: "object-contain bg-[color:var(--ink)]",
    span: "md:col-span-4",
    min: "min-h-[340px]",
  },
  {
    title: "Formazione operativa",
    body: "La squadra impara a integrare VIVI nel servizio quotidiano.",
    image: viviServiceTraining,
    imageClass: "object-contain bg-[color:var(--cream-elev)]",
    span: "md:col-span-4",
    min: "min-h-[340px]",
  },
  {
    title: "Supporto e assistenza",
    body: "Accompagnamento tecnico dedicato dopo l'attivazione.",
    image: viviSupportStatus,
    imageClass: "object-contain bg-[color:var(--cream-elev)]",
    span: "md:col-span-4",
    min: "min-h-[340px]",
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
          "Magister Bibendi e Forum Vinarium: dispositivo, applicazione e sommelier digitale per la nuova esperienza del vino al calice.",
      },
    ],
  }),
  component: Index,
});

function TechnologySection() {
  return (
    <section
      id="tecnologia"
      className="grain relative bg-[color:var(--ink)] px-6 py-20 text-[color:var(--cream)] md:px-10 md:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-0 gap-y-8 md:gap-8">
        <div className="col-span-12 max-w-3xl space-y-6 lg:col-span-5">
          <div className="eyebrow text-[color:var(--cream)]/60">- 04 / Tecnologia</div>
          <RevealText
            text="Dentro il dispositivo: ago, ugello, pressione e personalizzazione."
            as="h2"
            className="text-display"
          />
          <p className="max-w-xl text-[15px] leading-[1.6] text-[color:var(--cream)]/70">
            Il sistema unisce conservazione e progettazione modulare. Scocche, materiali, aghi e
            ugelli possono adattarsi al servizio e all'identità del locale.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div
            data-image-reveal
            className="overflow-hidden rounded-sm border border-[color:var(--cream)]/14 bg-[color:var(--cream)]/8"
          >
            <img
              src={viviDeviceExploded}
              alt="Vista esplosa del dispositivo VIVI con scocche, aghi e ugelli"
              loading="lazy"
              className="aspect-[16/10] size-full object-cover"
            />
          </div>
        </div>
        <ol className="col-span-12 grid gap-1 lg:col-span-7">
          {tech.map((t) => (
            <li
              key={t.n}
              data-card
              className="group grid cursor-default grid-cols-12 gap-4 border-t border-[color:var(--cream)]/15 py-7 last:border-b"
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
        <div className="col-span-12 grid gap-3 lg:col-span-5">
          {customization.map((item, index) => (
            <div
              key={item}
              data-card
              className="flex items-start gap-4 rounded-sm border border-[color:var(--cream)]/12 bg-[color:var(--cream)]/8 p-5"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[color:var(--cream)]/20 font-mono text-[11px] text-[color:var(--cream)]/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[14px] leading-[1.5] text-[color:var(--cream)]/76">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 grid max-w-[1440px] grid-cols-2 gap-8 md:grid-cols-4">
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
  );
}

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const horizRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const cinemaRef = useRef<HTMLElement>(null);
  const featurePinRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanupFns: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const scrollToCurrentHash = () => {
        const id = window.location.hash.slice(1);
        if (!id) return;

        const target = document.getElementById(decodeURIComponent(id));
        if (!target) return;

        const headerOffset = window.innerWidth >= 768 ? 72 : 64;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: "auto" });
        ScrollTrigger.update();
      };
      const scheduleHashScroll = () => {
        if (!window.location.hash) return;
        requestAnimationFrame(() => requestAnimationFrame(scrollToCurrentHash));
        window.setTimeout(scrollToCurrentHash, 320);
        window.setTimeout(scrollToCurrentHash, 980);
      };

      window.addEventListener("hashchange", scheduleHashScroll);
      window.addEventListener("load", scheduleHashScroll, { passive: true });
      cleanupFns.push(() => {
        window.removeEventListener("hashchange", scheduleHashScroll);
        window.removeEventListener("load", scheduleHashScroll);
      });
      scheduleHashScroll();

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        gsap.set("[data-loader]", { autoAlpha: 0, pointerEvents: "none" });
        gsap.set("[data-site-header]", { yPercent: 0 });
        gsap.set("[data-hero-line]", { yPercent: 0 });
        gsap.set("[data-hero-meta]", { y: 0, opacity: 1 });
        gsap.set("[data-cinema-line]", { yPercent: 0, autoAlpha: 1 });
        gsap.set("[data-cinema-card]", { y: 0, autoAlpha: 1, filter: "blur(0px)" });
        gsap.set("[data-feature-image]", { autoAlpha: 1, scale: 1 });
        gsap.set("[data-feature-panel]", { y: 0, autoAlpha: 1, filter: "blur(0px)" });
        gsap.set("[data-image-reveal]", { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set("[data-image-reveal] img", { scale: 1 });
        gsap.utils.toArray<HTMLElement>("[data-countup]").forEach((el) => {
          el.textContent = el.dataset.countup ?? el.textContent;
        });
        return;
      }

      const desktopMotion = window.matchMedia("(min-width: 768px)").matches;

      const scrollProgressBar = document.querySelector<HTMLElement>("[data-scroll-progress-bar]");
      if (scrollProgressBar) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => gsap.set(scrollProgressBar, { scaleX: self.progress }),
        });
      }

      const loaderProgress = { v: 0 };
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(
        loaderProgress,
        {
          v: 100,
          duration: 0.65,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = `${Math.floor(loaderProgress.v)}%`;
            }
          },
        },
        0,
      )
        .to("[data-loader-bar]", { scaleX: 1, duration: 0.65, ease: "power2.inOut" }, 0)
        .fromTo(
          "[data-loader-logo]",
          { yPercent: 50, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.5 },
          0.06,
        )
        .to(
          "[data-loader]",
          { clipPath: "inset(0 0 100% 0)", duration: 0.62, ease: "expo.inOut" },
          "+=0.04",
        )
        .fromTo("[data-site-header]", { yPercent: -100 }, { yPercent: 0, duration: 0.6 }, "-=0.35")
        .fromTo(
          "[data-hero-media]",
          { scale: 1.16, filter: "saturate(0.78) brightness(0.84)" },
          {
            scale: 1.05,
            filter: "saturate(1) brightness(1)",
            duration: 1.25,
            ease: "power3.out",
          },
          "-=0.55",
        )
        .fromTo(
          heroContentRef.current?.querySelectorAll("[data-hero-line]") ?? [],
          { yPercent: 118 },
          { yPercent: 0, duration: 0.85, stagger: 0.06, ease: "expo.out" },
          "<0.08",
        )
        .fromTo(
          "[data-hero-meta]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.06 },
          "<0.16",
        );

      if (heroRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.9,
            },
          })
          .to("[data-hero-media]", { scale: 1.13, yPercent: 3, ease: "none" }, 0)
          .to("[data-hero-title]", { yPercent: -11, opacity: 0.28, ease: "none" }, 0)
          .to("[data-hero-meta]", { y: -35, opacity: 0, ease: "none" }, 0)
          .to("[data-hero-fog]", { opacity: 0.95, ease: "none" }, 0);
      }

      if (desktopMotion && horizRef.current && trackRef.current) {
        const section = horizRef.current;
        const track = trackRef.current;
        const progress = section.querySelector<HTMLElement>("[data-benefit-progress]");
        const benefitImages = track.querySelectorAll<HTMLElement>("[data-benefit-image]");
        gsap.set(benefitImages, { scale: 1.05, transformOrigin: "center" });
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
          gsap.set(benefitImages, { xPercent: -4 * scrollProgress });
          if (progress) {
            gsap.set(progress, { scaleX: scrollProgress });
          }
        };
        const syncAndUpdateBenefitsRail = () => {
          syncSectionHeight();
          updateBenefitsRail();
          ScrollTrigger.refresh();
          scheduleHashScroll();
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
          yPercent: el.dataset.parallax === "soft" ? -6 : -16,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((el) => {
        if (el.offsetParent === null) return;
        const image = el.querySelector<HTMLElement>("img");
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
        reveal.fromTo(
          el,
          { clipPath: "inset(7% 7% 7% 7%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "expo.out" },
        );
        if (image) {
          reveal.fromTo(image, { scale: 1.08 }, { scale: 1, duration: 1.3, ease: "power3.out" }, 0);
        }
      });

      if (desktopMotion && cinemaRef.current) {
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
            end: "+=220%",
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

      if (desktopMotion && featurePinRef.current) {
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
            end: `+=${featurePanels.length * 60}%`,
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
          filter: desktopMotion ? "blur(8px)" : "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((el, i) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          filter: desktopMotion ? "blur(4px)" : "blur(0px)",
          duration: 0.72,
          ease: "power3.out",
          delay: (i % 4) * 0.06,
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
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
      scheduleHashScroll();
    });
    return () => {
      cleanupFns.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const panelMode = params.get("panel");
    const loopEnabled =
      panelMode === "loop" ||
      params.get("loop") === "1" ||
      params.get("autoscroll") === "1" ||
      params.get("kiosk") === "1";

    if (!loopEnabled) return;

    const pixelsPerSecond = Number(params.get("speed") ?? "90");
    const bottomPauseMs = Number(params.get("pause") ?? "2400");
    const topPauseMs = Number(params.get("topPause") ?? "900");
    const startDelayMs = Number(params.get("delay") ?? "3600");
    const speed = Number.isFinite(pixelsPerSecond) && pixelsPerSecond > 0 ? pixelsPerSecond : 90;
    const bottomPause = Number.isFinite(bottomPauseMs) && bottomPauseMs >= 0 ? bottomPauseMs : 2400;
    const topPause = Number.isFinite(topPauseMs) && topPauseMs >= 0 ? topPauseMs : 900;
    const startDelay = Number.isFinite(startDelayMs) && startDelayMs >= 0 ? startDelayMs : 3600;
    let animationFrame = 0;
    let startTimer = 0;
    let bottomPauseTimer = 0;
    let topPauseTimer = 0;
    let previousTime = 0;
    let active = true;

    const scrollMax = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const requestTick = () => {
      if (!active) return;
      animationFrame = requestAnimationFrame(tick);
    };

    const resetToTop = () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      ScrollTrigger.refresh();
      previousTime = 0;
      topPauseTimer = window.setTimeout(requestTick, topPause);
    };

    const tick = (time: number) => {
      if (!previousTime) previousTime = time;
      const deltaSeconds = Math.min((time - previousTime) / 1000, 0.08);
      previousTime = time;

      const max = scrollMax();
      if (max <= 0) {
        requestTick();
        return;
      }

      const nextY = window.scrollY + speed * deltaSeconds;
      if (nextY >= max - 2) {
        window.scrollTo({ top: max, behavior: "auto" });
        ScrollTrigger.update();
        previousTime = 0;
        bottomPauseTimer = window.setTimeout(resetToTop, bottomPause);
        return;
      } else {
        window.scrollTo({ top: nextY, behavior: "auto" });
        ScrollTrigger.update();
      }

      requestTick();
    };

    window.scrollTo({ top: 0, behavior: "auto" });
    startTimer = window.setTimeout(requestTick, startDelay + topPause);

    return () => {
      active = false;
      window.clearTimeout(startTimer);
      window.clearTimeout(bottomPauseTimer);
      window.clearTimeout(topPauseTimer);
      cancelAnimationFrame(animationFrame);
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
          src={viviDevicePour}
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

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[75] h-[2px] bg-transparent motion-reduce:hidden"
      >
        <div
          data-scroll-progress-bar
          className="h-full w-full origin-left scale-x-0 bg-[color:var(--honey)] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <a
        href="#lista"
        className="fixed bottom-4 right-4 z-40 hidden items-center gap-3 rounded-full border border-[color:var(--cream)]/50 bg-[color:var(--ink)] px-4 py-3 text-[color:var(--cream)] shadow-[0_18px_50px_rgba(34,14,22,0.28)] backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:flex"
        aria-label="Apri la lista d'attesa VIVI"
      >
        <span className="relative grid size-9 place-items-center rounded-full bg-[color:var(--honey)] text-[color:var(--ink)]">
          <span className="absolute size-full animate-ping rounded-full bg-[color:var(--honey)]/30 motion-reduce:animate-none" />
          <span className="relative font-mono text-[11px]">V</span>
        </span>
        <span className="font-mono text-[10px] uppercase leading-tight tracking-[0.14em]">
          Lista
          <br />
          attesa
        </span>
      </a>

      <main id="top" className="relative">
        <section
          ref={heroRef}
          className="relative min-h-[100svh] overflow-hidden bg-[color:var(--menu-brown)] px-4 pt-20 text-[color:var(--cream)] md:px-5"
        >
          <img
            data-hero-media
            src={viviDevicePour}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full scale-105 object-cover object-[58%_48%] opacity-72"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(34,14,22,0.68),rgba(34,14,22,0.16)_48%,rgba(242,234,218,0.96)_100%)]" />
          <div
            data-hero-fog
            className="absolute inset-x-0 bottom-0 h-[45vh] bg-[linear-gradient(180deg,transparent,rgba(242,234,218,0.98))] opacity-72"
          />

          <div className="relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-between border-b border-[color:var(--cream)]/18 pb-5 md:pb-9 lg:pb-10">
            <div ref={heroContentRef} className="pt-2">
              <h1
                data-hero-title
                className="select-none text-[clamp(44px,12vw,58px)] font-semibold leading-[0.95] text-[color:var(--cream)] sm:text-[clamp(50px,10vw,72px)] md:text-[clamp(60px,10.6vw,164px)] md:leading-[0.92] xl:text-[clamp(78px,11.8vw,188px)] xl:leading-[0.9]"
              >
                {["Ogni calice", "come fosse", "il primo"].map((line, index, lines) => (
                  <span key={line} className="block overflow-hidden py-[0.14em]">
                    <span data-hero-line className="block will-change-transform">
                      {line}
                      {index < lines.length - 1 ? " " : ""}
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            <div className="relative z-20 grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-end">
              <div data-hero-meta className="max-w-[430px]">
                <p className="text-[17px] font-medium leading-[1.12] text-[color:var(--ink)]/92 md:text-[24px]">
                  Più vini al calice, meno sprechi e più valore da ogni bottiglia aperta.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 md:mt-5">
                  <a
                    href="#lista"
                    className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[color:var(--ink)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.13em] text-[color:var(--cream)] transition-transform hover:-translate-y-0.5"
                  >
                    Richiedi una demo <span aria-hidden="true">-&gt;</span>
                  </a>
                  <a
                    href="#prodotti"
                    className="font-mono text-[10px] uppercase tracking-[0.13em] text-[color:var(--ink)]/78 underline decoration-[color:var(--ink)]/30 underline-offset-4"
                  >
                    Scopri il sistema
                  </a>
                </div>
              </div>
              <div
                data-hero-meta
                className="hidden font-mono text-[11px] font-medium uppercase text-[color:var(--ink)]/78 lg:block"
              >
                Scorri
              </div>
              <div
                data-hero-meta
                className="hidden flex-wrap gap-3 font-mono text-[10px] font-medium uppercase text-[color:var(--ink)]/82 lg:flex lg:justify-end lg:pr-24 xl:pr-0"
              >
                <span>• Magister Bibendi</span>
                <span>• Forum Vinarium</span>
                <span>• Progettato in Italia</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="missione"
          ref={cinemaRef}
          className="relative overflow-hidden bg-[color:var(--ink)] py-24 text-[color:var(--cream)] md:h-[100svh] md:py-0 motion-reduce:h-auto motion-reduce:overflow-visible motion-reduce:py-28"
        >
          <div
            data-cinema-bg
            className="absolute inset-0 will-change-transform motion-reduce:hidden"
          >
            <img
              src={viviMissionAppCellar}
              alt=""
              aria-hidden="true"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(204,29,65,0.3),transparent_34%),linear-gradient(180deg,rgba(32,10,19,0.24),rgba(32,10,19,0.75))]" />
          </div>

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 font-mono text-[10px] uppercase text-[color:var(--cream)]/70 md:absolute md:left-5 md:top-24 md:px-0 motion-reduce:relative motion-reduce:left-auto motion-reduce:top-auto motion-reduce:mx-auto motion-reduce:max-w-[1440px] motion-reduce:px-6">
            - 01 / La missione
          </div>

          <div className="relative z-10 mx-auto mt-9 max-w-[1440px] px-6 md:hidden">
            <h2
              data-motion-copy
              className="max-w-[11ch] text-[clamp(40px,12vw,58px)] font-semibold leading-[0.96]"
            >
              Dal ripiano al calice, tutto resta visibile.
            </h2>
            <ol className="mt-14 divide-y divide-[color:var(--cream)]/16 border-y border-[color:var(--cream)]/16">
              {cinemaCards.map((card) => (
                <li key={card.title} className="grid grid-cols-[42px_1fr] gap-4 py-6">
                  <span className="font-mono text-[11px] text-[color:var(--honey)]">
                    {card.symbol}
                  </span>
                  <div>
                    <h3 className="text-[22px] font-semibold leading-tight">{card.title}</h3>
                    <p className="mt-2 text-[14px] leading-[1.5] text-[color:var(--cream)]/72">
                      {card.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="absolute inset-0 z-10 hidden place-items-center px-5 text-center md:grid motion-reduce:relative motion-reduce:inset-auto motion-reduce:mx-auto motion-reduce:mt-10 motion-reduce:max-w-[1100px] motion-reduce:place-items-start motion-reduce:gap-5 motion-reduce:px-6 motion-reduce:text-left">
            {cinemaLines.map((line) => (
              <div
                key={line}
                className="absolute max-w-[950px] overflow-hidden px-4 motion-reduce:relative motion-reduce:max-w-none motion-reduce:px-0"
              >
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
              className={`absolute z-10 hidden w-[min(82vw,320px)] rounded-md border border-[color:var(--cream)]/14 bg-[color:var(--cream)]/10 p-6 shadow-2xl backdrop-blur-xl md:block motion-reduce:relative motion-reduce:!bottom-auto motion-reduce:!left-auto motion-reduce:!right-auto motion-reduce:!top-auto motion-reduce:mx-auto motion-reduce:mt-4 motion-reduce:w-[min(88vw,420px)] ${
                index === 0
                  ? "right-4 top-[18%] md:right-10"
                  : index === 1
                    ? "left-4 top-[42%] md:left-12"
                    : index === 2
                      ? "right-4 bottom-[18%] md:right-12"
                      : "left-4 bottom-[8%] md:left-12"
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

        <section id="app" className="relative bg-[color:var(--cream)] px-6 py-20 md:px-10 md:py-40">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-0 gap-y-8 md:gap-8">
            <div className="col-span-12 md:col-span-5">
              <div className="eyebrow">- 02 / Vantaggio digitale</div>
              <RevealText
                text="La tua cantina, visibile prima del servizio."
                as="h2"
                className="text-display mt-8"
              />
              <p className="mt-7 max-w-xl text-[15px] leading-[1.65] text-[color:var(--ink)]/76">
                Forum Vinarium collega scaffale, bottiglia e servizio. Il personale vede quali vini
                sono pronti al calice, apre una scheda personalizzata e aggiorna lo stato dopo ogni
                mescita.
              </p>
              <a
                href="#lista"
                className="mt-7 inline-flex items-center gap-3 border-b border-[color:var(--ink)]/30 pb-1 font-mono text-[10px] uppercase tracking-[0.14em]"
              >
                Valuta Forum Vinarium <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
            <div
              data-image-reveal
              className="relative col-span-12 self-start overflow-hidden rounded-sm bg-[#232325] md:col-span-7"
            >
              <img
                src={viviForumAppUi}
                alt="Applicazione Forum Vinarium con cantina digitale, scheda vino e stato dispositivo"
                loading="lazy"
                className="aspect-[4/3] h-auto w-full bg-[#232325] object-contain"
              />
            </div>
            <div className="col-span-12 grid gap-4 md:grid-cols-3">
              {appFlow.map(([n, title, body]) => (
                <article
                  key={title}
                  data-card
                  className="border-t border-[color:var(--border)] py-6 md:p-7"
                >
                  <div className="font-mono text-[11px] text-[color:var(--stone)]">{n}</div>
                  <h3 className="mt-10 text-[26px] font-semibold leading-tight">{title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.55] text-[color:var(--ink)]/72">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="prodotti"
          ref={featurePinRef}
          className="relative overflow-hidden bg-[color:var(--menu-brown)] py-20 text-[color:var(--cream)] md:h-[100svh] md:py-0 motion-reduce:h-auto motion-reduce:overflow-visible motion-reduce:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-6 md:hidden">
            <div className="font-mono text-[10px] uppercase text-[color:var(--cream)]/65">
              - 03 / Il sistema
            </div>
            <h2
              data-motion-copy
              className="mt-7 max-w-[10ch] text-[clamp(40px,12vw,58px)] font-semibold leading-[0.96]"
            >
              Due prodotti, un solo servizio.
            </h2>
            <div className="mt-12 space-y-14">
              {featurePanels.map((panel, index) => (
                <article key={panel.title}>
                  <div
                    data-image-reveal
                    className="aspect-[4/3] overflow-hidden rounded-sm border border-[color:var(--cream)]/12 bg-black/20"
                  >
                    <img
                      src={panel.image}
                      alt={panel.title}
                      loading={index === 0 ? "eager" : "lazy"}
                      className={`size-full ${
                        index === 0
                          ? "object-cover object-[45%_50%]"
                          : "bg-[color:var(--menu-brown)] object-contain"
                      }`}
                    />
                  </div>
                  <div className="mt-5 grid grid-cols-[42px_1fr] gap-3">
                    <span className="font-mono text-[11px] text-[color:var(--honey)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[26px] font-semibold leading-tight">{panel.title}</h3>
                      <p className="mt-3 text-[14px] leading-[1.5] text-[color:var(--cream)]/74">
                        {panel.body}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="absolute left-4 top-24 z-20 hidden font-mono text-[10px] uppercase text-[color:var(--cream)]/65 md:left-5 md:block">
            - 03 / Prodotti
          </div>

          <div className="absolute inset-y-0 left-0 hidden w-[62vw] overflow-hidden md:block motion-reduce:relative motion-reduce:inset-auto motion-reduce:left-auto motion-reduce:mx-auto motion-reduce:mt-16 motion-reduce:grid motion-reduce:w-full motion-reduce:max-w-[1440px] motion-reduce:grid-cols-1 motion-reduce:gap-4 motion-reduce:overflow-visible motion-reduce:px-6 motion-reduce:md:grid-cols-2 motion-reduce:md:px-10">
            {featurePanels.map((panel, index) => (
              <img
                key={panel.title}
                data-feature-image
                src={panel.image}
                alt=""
                aria-hidden={index !== 0}
                className={`absolute inset-0 size-full will-change-transform motion-reduce:relative motion-reduce:inset-auto motion-reduce:aspect-[16/10] motion-reduce:h-auto motion-reduce:rounded-sm motion-reduce:border motion-reduce:border-[color:var(--cream)]/12 ${
                  index === 0
                    ? "object-cover object-[45%_50%]"
                    : "bg-[color:var(--menu-brown)] object-contain"
                }`}
              />
            ))}
          </div>

          <div className="absolute inset-y-0 right-4 z-20 hidden w-[min(82vw,380px)] md:right-10 md:block motion-reduce:relative motion-reduce:inset-auto motion-reduce:right-auto motion-reduce:mx-auto motion-reduce:mt-6 motion-reduce:grid motion-reduce:w-full motion-reduce:max-w-[1440px] motion-reduce:grid-cols-1 motion-reduce:gap-4 motion-reduce:px-6 motion-reduce:md:grid-cols-2 motion-reduce:md:px-10">
            {featurePanels.map((panel, index) => (
              <article
                key={panel.title}
                data-feature-panel
                className={`absolute right-0 w-full rounded-md border border-[color:var(--cream)]/16 bg-[color:var(--menu-brown)]/72 p-7 shadow-2xl backdrop-blur-2xl motion-reduce:relative motion-reduce:!bottom-auto motion-reduce:!right-auto motion-reduce:!top-auto ${panel.position}`}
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

        <TechnologySection />

        <section
          id="benefici"
          ref={horizRef}
          className="relative bg-[color:var(--cream-elev)] py-20 md:min-h-screen md:py-0 motion-reduce:min-h-0"
        >
          <div className="md:hidden">
            <div className="px-6">
              <div className="eyebrow">- 05 / Benefici</div>
              <h2
                data-motion-copy
                className="mt-7 max-w-[9ch] text-[44px] font-light leading-[0.94]"
              >
                Più valore, bottiglia dopo bottiglia.
              </h2>
            </div>
            <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {benefits.map((benefit, index) => (
                <article
                  key={benefit.title}
                  className={`w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-sm border border-[color:var(--ink)]/12 ${benefit.tone}`}
                >
                  <img
                    src={benefit.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-6">
                    <div className="font-mono text-[10px] text-[color:var(--stone)]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-8 text-[34px] font-light leading-[0.95]">{benefit.title}.</h3>
                    <p className="mt-5 text-[14px] leading-[1.5] text-[color:var(--ink)]/72">
                      {benefit.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="px-6 font-mono text-[9px] uppercase tracking-[0.14em] text-[color:var(--stone)]">
              Scorri per esplorare
            </p>
          </div>

          <div className="sticky top-0 hidden h-[100svh] overflow-hidden md:block motion-reduce:static motion-reduce:h-auto motion-reduce:overflow-visible motion-reduce:py-28">
            <div className="absolute inset-0 opacity-[0.09]">
              <img
                src={viviWineMotion}
                alt=""
                aria-hidden="true"
                className="size-full object-cover"
              />
            </div>
            <div className="absolute left-6 top-10 z-20 motion-reduce:relative motion-reduce:left-auto motion-reduce:top-auto motion-reduce:mx-auto motion-reduce:max-w-[1440px] motion-reduce:px-6 motion-reduce:md:px-10 md:left-10">
              <div className="eyebrow">- 05 / Benefici</div>
              <h2
                data-motion-copy
                className="mt-8 max-w-[9ch] text-[clamp(44px,8vw,128px)] font-light leading-[0.9]"
              >
                Più valore, bottiglia dopo bottiglia.
              </h2>
              <p className="mt-5 max-w-[28ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-[color:var(--stone)]">
                Quattro vantaggi concreti per il servizio al calice.
              </p>
            </div>

            <div className="absolute bottom-9 left-6 right-6 z-20 h-px bg-[color:var(--ink)]/14 motion-reduce:hidden md:left-10 md:right-10">
              <div
                data-benefit-progress
                className="h-full origin-left scale-x-0 bg-[color:var(--ink)]"
              />
            </div>

            <div
              ref={trackRef}
              className="absolute left-0 top-0 flex h-full items-center gap-5 pl-[8vw] pr-[14vw] will-change-transform motion-reduce:relative motion-reduce:left-auto motion-reduce:top-auto motion-reduce:mx-auto motion-reduce:mt-10 motion-reduce:grid motion-reduce:h-auto motion-reduce:max-w-[1440px] motion-reduce:grid-cols-1 motion-reduce:items-stretch motion-reduce:px-6 motion-reduce:pb-4 motion-reduce:md:grid-cols-2 motion-reduce:md:px-10 motion-reduce:lg:grid-cols-4 md:gap-8 md:pl-[min(40vw,560px)]"
            >
              {benefits.map((b, i) => (
                <article
                  key={b.title}
                  data-benefit-panel
                  className={`grid w-[82vw] shrink-0 grid-rows-[auto_auto] overflow-hidden rounded-sm border border-[color:var(--ink)]/12 shadow-[0_28px_90px_rgba(52,24,34,0.16)] motion-reduce:w-auto md:w-[clamp(390px,36vw,580px)] ${b.tone}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={b.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      data-benefit-image
                      className="size-full object-cover will-change-transform"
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

        <section id="storia" className="relative px-6 py-20 md:px-10 md:py-48">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-x-0 gap-y-8 md:gap-8">
            <div
              data-image-reveal
              className="relative col-span-12 aspect-[4/3] overflow-hidden rounded-sm bg-[color:var(--cream-elev)] md:col-span-6"
            >
              <div className="absolute inset-0">
                <img
                  src={viviTeamPhoto}
                  alt="I tre fondatori di VIVI"
                  loading="lazy"
                  className="size-full object-cover object-[58%_50%]"
                />
              </div>
            </div>
            <div className="col-span-12 space-y-8 md:col-span-5 md:col-start-8">
              <div className="eyebrow">- 06 / Chi siamo</div>
              <RevealText
                text="Innovazione italiana nata tra università, vino e ristorazione."
                as="h2"
                className="text-display"
              />
              <p className="text-[15px] leading-[1.6] text-[color:var(--ink)]/80">
                VIVI nasce in Irpinia dall'incontro tra ricerca universitaria, cultura del vino e
                servizio di sala. Tre fondatori trasformano questo incontro in strumenti per la
                ristorazione.
              </p>
              <p className="text-[15px] leading-[1.6] text-[color:var(--ink)]/80">
                Progettiamo un servizio che aiuta i locali a proporre più etichette con meno
                sprechi, senza togliere al vino il suo tempo e alla sala il suo gesto.
              </p>
              <div className="grid gap-3">
                {teamSupport.map(([title, body]) => (
                  <article
                    key={title}
                    data-card
                    className="rounded-sm border border-[color:var(--border)] bg-[color:var(--cream-elev)] p-5"
                  >
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--stone)]">
                      {title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.55] text-[color:var(--ink)]/76">
                      {body}
                    </p>
                  </article>
                ))}
              </div>
              <blockquote className="text-h2 max-w-[21ch] border-t border-[color:var(--border)] pt-4 font-light italic">
                "Per vedere il calice sempre mezzo pieno."
              </blockquote>
            </div>
          </div>
        </section>

        <section className="relative bg-[color:var(--cream-elev)] px-6 py-20 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1440px]">
            <div className="eyebrow mb-10">- 07 / Scheda rapida</div>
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
                  "PROGETTATO IN ITALIA",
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

        <section
          id="riconoscimenti"
          className="relative bg-[color:var(--ink)] px-6 py-20 text-[color:var(--cream)] md:px-10 md:py-36"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-0 gap-y-8 md:gap-8">
            <div className="col-span-12 md:col-span-5">
              <div className="eyebrow text-[color:var(--cream)]/60">- 08 / Riconoscimenti</div>
              <h2 className="text-display mt-8 max-w-[9ch]">
                I percorsi che hanno dato forma a VIVI.
              </h2>
            </div>
            <div className="col-span-12 grid gap-4 md:col-span-7 md:grid-cols-2">
              {awards.map(([name, body], index) => (
                <article
                  key={name}
                  data-card
                  className="group min-h-[190px] rounded-sm border border-[color:var(--cream)]/12 bg-[color:var(--cream)]/8 p-6 backdrop-blur transition-transform duration-500 hover:-translate-y-2 hover:bg-[color:var(--cream)]/12"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[color:var(--cream)]/54">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className="grid size-8 place-items-center rounded-full border border-[color:var(--cream)]/20 transition-transform duration-500 group-hover:translate-x-1">
                      -&gt;
                    </span>
                  </div>
                  <h3 className="mt-10 text-[26px] font-semibold leading-tight">{name}</h3>
                  <p className="mt-3 text-[14px] text-[color:var(--cream)]/68">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="lista" className="relative px-6 py-20 md:px-10 md:py-48">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-12 max-w-5xl md:mb-16">
              <div className="eyebrow mb-8">- 09 / Lista d'attesa</div>
              <RevealText text="Parliamo del tuo locale." as="h2" className="text-display" />
              <p className="mt-7 max-w-3xl text-[16px] leading-[1.65] text-[color:var(--ink)]/76">
                Raccontaci la tua carta vini, la rotazione delle bottiglie e gli obiettivi del
                servizio. Ti risponderemo con aggiornamenti, formazione iniziale e una valutazione
                dedicata dell'introduzione di VIVI nel tuo locale.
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
                    className={`absolute inset-0 size-full ${card.imageClass}`}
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

            <div className="mt-4 grid gap-4 md:grid-cols-12">
              <article
                data-card
                className="rounded-sm border border-[color:var(--border)] bg-[color:var(--cream-elev)] p-6 md:col-span-7 md:p-8"
              >
                <div className="eyebrow">Scheda per la richiesta</div>
                <h3 className="mt-8 text-h2 max-w-[18ch]">
                  Cosa serve per valutare il tuo locale.
                </h3>
                <dl className="mt-8 divide-y divide-[color:var(--border)]">
                  {[
                    ["Tipo locale", "ristorante, enoteca, locale vino o ospitalità"],
                    ["Carta vini", "etichette aperte, rotazione e vendita al calice"],
                    [
                      "Obiettivo",
                      "riduzione sprechi, calici di fascia alta, dimostrazione o collaborazione",
                    ],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-12 gap-4 py-4">
                      <dt className="col-span-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--stone)]">
                        {k}
                      </dt>
                      <dd className="col-span-7 text-[14px] leading-[1.45] text-[color:var(--ink)]/76">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
              <article
                data-card
                className="flex flex-col justify-between rounded-sm bg-[color:var(--ink)] p-6 text-[color:var(--cream)] md:col-span-5 md:p-8"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--cream)]/54">
                    Risposta dedicata
                  </div>
                  <p className="mt-8 text-[24px] font-semibold leading-tight">
                    Entra in lista e ricevi una risposta dedicata dalla squadra VIVI.
                  </p>
                </div>
                <a
                  href="mailto:vivi.commerciale@gmail.com?subject=Lista%20d'attesa%20VIVI&body=Ciao%20VIVI,%0Asono%20interessato%20alla%20lista%20d'attesa.%0A%0ATipo%20locale:%0ACarta%20vini:%0AObiettivo:%0A"
                  className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-[color:var(--cream)] px-5 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ink)]"
                >
                  Prepara la mail <span>-&gt;</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="contatti" className="relative px-6 pb-32 md:px-10 md:pb-48">
          <div className="mx-auto max-w-[1440px]">
            <div className="grain relative overflow-hidden rounded-sm bg-[color:var(--mist)] px-8 py-24 text-center md:px-16 md:py-32">
              <div className="eyebrow mb-8">- 10 / Contatti</div>
              <RevealText
                text="Porta VIVI nel tuo locale."
                as="h2"
                className="text-hero mx-auto max-w-[14ch]"
              />
              <p className="mx-auto mt-8 max-w-xl text-[15px] leading-[1.55] text-[color:var(--ink)]/80">
                Parlaci della tua carta vini e del servizio al calice. Valuteremo insieme Magister
                Bibendi e Forum Vinarium per il tuo ristorante, locale vino o enoteca.
              </p>
              <a
                href="mailto:vivi.commerciale@gmail.com?subject=Richiesta%20informazioni%20VIVI"
                className="group relative mt-12 inline-flex max-w-full items-center gap-3 overflow-hidden rounded-full bg-[color:var(--ink)] px-5 py-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[color:var(--cream)] sm:px-8 sm:text-[12px] sm:tracking-[0.18em]"
              >
                <span className="relative z-10 break-all">vivi.commerciale@gmail.com</span>
                <span className="relative z-10 transition-transform group-hover:translate-x-1">
                  -&gt;
                </span>
                <span className="absolute inset-0 translate-y-full bg-[color:var(--honey)] transition-transform duration-500 group-hover:translate-y-0" />
              </a>
            </div>
          </div>
        </section>

        <footer className="relative overflow-hidden bg-[color:var(--ink)] px-6 pt-24 text-[color:var(--cream)] md:px-10">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-0 gap-y-8 pb-20 md:gap-8">
            <div className="col-span-12 space-y-6 md:col-span-5">
              <div className="eyebrow text-[color:var(--cream)]/60">VIVI S.R.L.</div>
              <h3 className="text-h2 max-w-[15ch]">Innovazione italiana per il vino al calice.</h3>
              <p className="max-w-sm text-[14px] leading-[1.6] text-[color:var(--cream)]/68">
                Impresa innovativa progettata in Italia. Domanda di brevetto in corso, Magister
                Bibendi e Forum Vinarium.
              </p>
            </div>
            {[
              { h: "Prodotti", l: ["Magister Bibendi", "Forum Vinarium", "Sommelier digitale"] },
              { h: "Azienda", l: ["Chi siamo", "Riconoscimenti", "Atripalda (AV)"] },
              { h: "Legale", l: ["Informativa privacy", "Informativa cookie"] },
            ].map((col) => (
              <div key={col.h} className="col-span-6 space-y-4 md:col-span-2 md:col-start-auto">
                <div className="eyebrow text-[color:var(--cream)]/60">{col.h}</div>
                <ul className="space-y-2">
                  {col.l.map((i) => (
                    <li key={i}>
                      <a
                        href={
                          i === "Informativa privacy"
                            ? "https://www.iubenda.com/privacy-policy/77309331"
                            : i === "Informativa cookie"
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
            <span>Domanda di brevetto in corso • Progettato in Italia</span>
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
