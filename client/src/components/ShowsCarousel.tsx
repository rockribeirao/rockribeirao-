import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getFutureShows, weekday, parseDate } from "@/data/shows";

// Carrossel dos próximos shows (os que têm banner). Fica na página do Hard Rock.
const MONTHS = ["", "janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

const arrow = (side: "left" | "right"): React.CSSProperties => ({
  position: "absolute", [side]: 12, top: "50%", transform: "translateY(-50%)", width: 44, height: 44, borderRadius: "50%",
  background: "rgba(6,2,14,0.7)", border: "0.5px solid #a190c4", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
});

export function ShowsCarousel({ agendaHref = "#agenda" }: { agendaHref?: string }) {
  const slides = getFutureShows().filter((s) => s.bannerImage);
  const [i, setI] = useState(0);
  const n = slides.length;

  useEffect(() => {
    if (n <= 1) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [n]);

  const cur = slides[n ? i % n : 0];

  return (
    <>
        {cur && (
          <section id="ingressos" className="s-black rule-top" style={{ padding: "32px 0 40px" }} aria-label="Ingressos à venda">
            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px" }}>
              {/* Carrossel: o show atual no centro e os vizinhos aparecendo nas laterais, esmaecidos. */}
              <div style={{ position: "relative" }}>
                <div style={{ overflow: "hidden" }}>
                  <div style={{ display: "flex", transform: `translateX(calc(-${(i % n) * 80}% + 11%))`, transition: "transform 0.5s ease" }}>
                    {slides.map((s, k) => {
                      const on = k === i % n;
                      const href = s.carouselLink || s.link;
                      return (
                        <a key={s.id} href={href} target={href && !href.startsWith("/") ? "_blank" : undefined} rel="noopener noreferrer"
                          aria-hidden={!on} tabIndex={on ? 0 : -1}
                          style={{ flex: "0 0 78%", marginRight: "2%", display: "block", aspectRatio: "1600 / 838", borderRadius: 16, overflow: "hidden",
                            opacity: on ? 1 : 0.4, transform: on ? "scale(1)" : "scale(0.94)", transition: "opacity 0.5s ease, transform 0.5s ease" }}>
                          <img src={s.bannerImage} alt={`Banner do show ${s.name}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        </a>
                      );
                    })}
                  </div>
                </div>
                {n > 1 && (
                  <>
                    <button type="button" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label="Show anterior" style={arrow("left")}><ChevronLeft size={22} /></button>
                    <button type="button" onClick={() => setI((x) => (x + 1) % n)} aria-label="Próximo show" style={arrow("right")}><ChevronRight size={22} /></button>
                  </>
                )}
              </div>
              {n > 1 && (
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 16 }}>
                  {slides.map((s, k) => (
                    <button key={s.id} type="button" onClick={() => setI(k)} aria-label={`Mostrar ${s.name}`} aria-current={k === i % n}
                      style={{ width: k === i % n ? 24 : 8, height: 8, borderRadius: 4, padding: 0, background: k === i % n ? "#cc2200" : "#a190c4", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
                  ))}
                </div>
              )}
              <div className="rr-carousel-info">
                <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                  <h2 className="disp" style={{ fontSize: "clamp(36px, 4.4vw, 60px)" }}>{cur.name}</h2>
                  <span className="muted">
                    {cur.subtitle ? `${cur.subtitle} · ` : ""}{weekday(cur.date)}, {parseDate(cur.date).day} de {MONTHS[parseDate(cur.date).month]}, {cur.time}, {cur.venue}
                  </span>
                </div>
                <div className="rr-carousel-cta">
                  {cur.link && <a className="btn btn-red" href={cur.link}>{cur.linkLabel ? cur.linkLabel.charAt(0) + cur.linkLabel.slice(1).toLowerCase() : "Comprar ingresso"}</a>}
                  <a href={agendaHref} style={{ fontWeight: 700, fontSize: 15 }}>Ver toda a agenda</a>
                </div>
              </div>
            </div>
          </section>
        )}

    </>
  );
}
