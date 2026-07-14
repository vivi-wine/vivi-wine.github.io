import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { label: "Prodotti", href: "#prodotti" },
    { label: "Applicazione", href: "#app" },
    { label: "Tecnologia", href: "#tecnologia" },
    { label: "Benefici", href: "#benefici" },
    { label: "Storia", href: "#storia" },
    { label: "Contatti", href: "#contatti" },
  ];

  return (
    <>
      <header
        data-site-header
        className={`fixed top-0 left-0 right-0 z-[60] border-b transition-colors duration-700 ${
          open
            ? "border-[color:var(--cream)]/15 text-[color:var(--cream)]"
            : scrolled
              ? "border-[color:var(--ink)]/12 bg-[color:var(--cream)]/45 text-[color:var(--ink)] backdrop-blur-2xl"
              : "border-[color:var(--ink)]/12 text-[color:var(--cream)]"
        }`}
      >
        <div className="h-16 md:h-[72px] px-4 md:px-5 flex items-center justify-between">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="wordmark text-[13px] md:text-[15px]"
          >
            VIVI
          </a>

          <div className="hidden lg:flex items-center gap-7 font-mono text-[10px] uppercase tracking-[0.16em]">
            {links.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="opacity-80 transition-opacity hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <a
              href="#lista"
              className="hidden min-h-10 items-center rounded-full border border-current/45 px-4 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors hover:bg-current hover:text-[color:var(--menu-brown)] md:inline-flex"
            >
              Richiedi demo
            </a>
            <button
              type="button"
              aria-label={open ? "Chiudi menu" : "Apri menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="relative grid size-10 place-items-center rounded-full border border-current/70 transition-transform duration-500 hover:scale-105"
            >
              <span
                className={`absolute h-px w-4 bg-current transition-transform duration-500 ${
                  open ? "translate-y-0 rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-current transition-transform duration-500 ${
                  open ? "translate-y-0 -rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[55] bg-[color:var(--menu-brown)] text-[color:var(--cream)] transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="flex min-h-[100svh] flex-col justify-between px-4 pb-8 pt-28 md:px-5 md:pt-32">
          <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:items-start">
            <div className="space-y-1">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={`block origin-left text-[clamp(34px,5vw,72px)] font-medium leading-[1.05] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-3 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${160 + index * 75}ms` : "0ms" }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <aside
              className={`rounded-sm border border-[color:var(--cream)]/14 bg-[color:var(--cream)]/8 p-5 transition-all duration-700 ${
                open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: open ? "520ms" : "0ms" }}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--cream)]/50">
                Percorso lista d'attesa
              </div>
              <div className="mt-7 space-y-4">
                {[
                  "Lasci il contatto del locale",
                  "Ricevi aggiornamenti dalla squadra VIVI",
                  "Prenoti dimostrazione, formazione e zona",
                ].map((step, index) => (
                  <div key={step} className="flex gap-3">
                    <span className="font-mono text-[11px] text-[color:var(--cream)]/42">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[14px] leading-[1.35] text-[color:var(--cream)]/78">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="grid gap-8 border-t border-[color:var(--cream)]/15 pt-8 md:grid-cols-[auto_1fr_auto] md:items-end">
            <a
              href="#lista"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="group inline-flex w-fit items-center gap-4 rounded-full border border-[color:var(--cream)]/60 bg-[color:var(--cream)] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[color:var(--menu-brown)]"
            >
              Entra in lista
              <span className="grid size-9 place-items-center rounded-full bg-[color:var(--menu-brown)] text-[color:var(--cream)] transition-transform duration-500 group-hover:translate-x-1">
                -&gt;
              </span>
            </a>
            <p className="max-w-sm font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[color:var(--cream)]/45">
              © 2026. VIVI S.R.L. Tutti i diritti riservati
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--cream)]/45">
              Atripalda / Italia
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
