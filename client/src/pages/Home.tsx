import { RRHeader, RRFooter, ContactForm } from "@/components/RRLayout";
import { InstagramFeed } from "@/components/InstagramFeed";

// Feed do Instagram @rockribeirao no Behold (behold.so). Enquanto estiver vazio, a seção não aparece.
const INSTAGRAM_FEED_ID = "3A411oe3P2c2wNhHqxCd";
import { projetos, projetoHref, GROUPS } from "@/data/projetos";


const SIZES = { festivais: "clamp(52px, 7.6vw, 116px)", shows: "clamp(44px, 5.6vw, 84px)", formacao: "clamp(40px, 4.6vw, 68px)" } as const;

export default function Home() {
  return (
    <div className="rr">
      <RRHeader current="rr" />
      <main>
        <section className="s s-red">
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <h1 className="disp" style={{ fontSize: "clamp(46px, 5.6vw, 86px)" }}>Rock, jazz, blues, country, samba, sertanejo e orquestra. A gente monta o palco onde o público está.</h1>
              <p className="lede">Somos uma produtora cultural do interior de São Paulo. Fazemos shows, festivais gratuitos e projetos aprovados nas leis de incentivo, da ideia ao palco e do palco à prestação de contas.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a className="btn btn-ink" href="#projetos">Ver os projetos</a>
                <a className="btn btn-line" href="#contato">Falar com a gente</a>
              </div>
            </div>
            <img src="/site/S01.jpg" alt="Multidão em praça pública diante de um palco iluminado ao anoitecer" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block", boxShadow: "14px 14px 0 #000" }} />
          </div>
        </section>

        <section id="circuito" className="s s-black circ-dest">
          <style>{`
            .rr .circ-dest{position:relative;overflow:hidden;isolation:isolate}
            .rr .circ-dest picture,.rr .circ-dest picture img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:right center;z-index:-2}
            .rr .circ-dest::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#000 0%,rgba(0,0,0,.92) 38%,rgba(0,0,0,.35) 70%,rgba(0,0,0,.15) 100%)}
            @media (max-width:760px){.rr .circ-dest::before{background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,.82) 45%,rgba(0,0,0,.92) 100%)}}
          `}</style>
          <picture aria-hidden="true">
            <source media="(max-width: 760px)" srcSet="/site/circuito-fundo-mobile.jpg" />
            <img src="/site/circuito-fundo.jpg" alt="" loading="lazy" />
          </picture>
          <div className="wrap">
            <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 600 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <a href="https://www.circuitorocknacional.com.br" target="_blank" rel="noopener" style={{ display: "block", lineHeight: 0, transform: "rotate(-2deg)", boxShadow: "0 10px 28px rgba(0,0,0,.55)" }}>
                  <img src="/site/circuito-logo.jpg" alt="Circuito Rock Nacional" loading="lazy" style={{ width: 150, height: "auto", display: "block" }} />
                </a>
                <img src="/site/kiss-fm.png" alt="Kiss FM 105.3" loading="lazy" style={{ width: 100, height: "auto", display: "block" }} />
              </div>
              <p style={{ fontSize: 17, fontWeight: 800, color: "#ffd23f" }}>Destaque · Kiss FM 105.3 Ribeirão Preto</p>
              <h2 className="disp" style={{ fontSize: "clamp(44px, 5vw, 76px)" }}>Desafio Circuito Rock Nacional</h2>
              <p className="lede">Toda semana duas bandas de rock nacional se enfrentam e o público decide no voto, de segunda a sexta, no site. A música mais votada fecha o Circuito Rock Nacional no sábado, às 11h, na Kiss FM 105.3 de Ribeirão Preto, com o Zé do Rock, e entra na playlist do programa no Spotify.</p>
              <p style={{ fontSize: 16, color: "#cfcfcf" }}>Para se inscrever: banda brasileira, com música autoral (em português ou inglês) publicada no Spotify e no YouTube.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a className="btn btn-red" href="https://www.circuitorocknacional.com.br/inscricao" target="_blank" rel="noopener">Inscrever minha banda</a>
                <a className="btn btn-line" href="https://www.circuitorocknacional.com.br" target="_blank" rel="noopener">Votar no duelo da semana</a>
              </div>
            </div>
          </div>
        </section>

        <section className="s s-black rule-top">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <h2 className="disp" style={{ fontSize: "clamp(44px, 5vw, 72px)" }}>O que a gente faz</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 36 }}>
              {[
                ["Shows", "Produção completa: artistas, palco, divulgação, bilheteria e acerto final. Mais de 180 shows no Hard Rock Cafe."],
                ["Festivais", "Festivais gratuitos de rock, jazz, blues, country e sertanejo em praça pública, com oficinas e acessibilidade."],
                ["Projetos incentivados", "Oito projetos aprovados na Lei Rouanet, prontos para receber patrocínio."],
                ["Gestão de projetos culturais", "Para prefeituras e instituições: elaboração, captação, execução e prestação de contas."],
              ].map(([t, d]) => (
                <div key={t} style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 18, borderTop: "3px solid #fff" }}>
                  <h3 style={{ fontSize: 22 }}>{t}</h3>
                  <p className="muted">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projetos" className="s s-yellow">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <p style={{ fontSize: 20, fontWeight: 800 }}>Rock Ribeirão apresenta</p>
                <h2 className="disp" style={{ fontSize: "clamp(48px, 6vw, 88px)" }}>Projetos para patrocinar</h2>
              </div>
              <p style={{ maxWidth: "34ch", fontWeight: 600 }}>Todos aprovados e prontos para captação. Cada um tem página própria e apresentação para baixar.</p>
            </div>
            {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
              <div key={g} style={{ display: "flex", flexDirection: "column" }}>
                <h3 style={{ marginBottom: 6, fontSize: 18, fontWeight: 800 }}>{GROUPS[g].title}</h3>
                {projetos.filter((p) => p.group === g).map((p) => (
                  <a key={p.slug} className="bill-row" href={projetoHref(p.slug)}>
                    <span className="disp bill-name" style={{ fontSize: SIZES[g] }}>{p.billName}</span>
                    <span style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 6 }}>
                      <span className="badges">
                        {p.laws.filter((l) => l.kind === "rouanet" || l.kind === "proac").map((l) => (
                          <span key={l.label} className={`badge ${l.kind === "rouanet" ? "b-rouanet" : "b-proac"}`}>{l.kind === "rouanet" ? "Lei Rouanet" : "ProAC ICMS"}</span>
                        ))}
                      </span>
                      <span style={{ fontSize: 16, lineHeight: 1.5, fontWeight: 500 }}>{p.card}</span>
                    </span>
                  </a>
                ))}
              </div>
            ))}
            <p className="disp" style={{ fontSize: "clamp(28px, 3vw, 40px)", borderTop: "6px solid #000", paddingTop: 18 }}>Local: onde a sua marca estiver.</p>
          </div>
        </section>

        <section id="patrocine" className="s s-purple">
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 56 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h2 className="disp" style={{ fontSize: "clamp(48px, 5.6vw, 84px)" }}>Seu imposto pode virar um festival com a sua marca</h2>
              <p className="lede" style={{ color: "#ece6fb" }}>Parte do imposto que sua empresa já paga pode ir para um projeto cultural. Você escolhe o projeto e a gente ajusta cidade, data e formato ao seu público.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
                <div style={{ background: "#000", padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                  <span className="badge b-rouanet" style={{ alignSelf: "flex-start" }}>Lei Rouanet</span>
                  <p style={{ color: "#d6d6d6", fontSize: 16 }}>Imposto de Renda. Para empresas no lucro real, até 4% do IR devido. Pessoas físicas também podem apoiar.</p>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h3 style={{ fontSize: 22 }}>Como funciona</h3>
              <ol style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column" }}>
                {["Conversamos sobre a sua marca e o seu público.", "Você escolhe o projeto, a cidade e a data.", "O aporte é feito pela lei de incentivo.", "O evento acontece e você recebe o relatório com fotos, público e alcance."].map((t, k, a) => (
                  <li key={k} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 16, padding: "18px 0", borderTop: "2px solid #fff", borderBottom: k === a.length - 1 ? "2px solid #fff" : undefined }}>
                    <span className="disp" style={{ fontSize: 44 }}>{k + 1}</span><span>{t}</span>
                  </li>
                ))}
              </ol>
              <a className="btn btn-paper" href="#contato" style={{ alignSelf: "flex-start" }}>Quero patrocinar</a>
            </div>
          </div>
        </section>

        <section className="s s-black">
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "center" }}>
            <img src="/U2%20Cover%20Ribeir%C3%A3o.jpg" alt="Show do U2 Cover Ribeirão no Hard Rock Cafe" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover", display: "block", boxShadow: "14px 14px 0 #cc2200" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <h2 className="disp" style={{ fontSize: "clamp(44px, 5vw, 72px)" }}>Rock Ribeirão no Hard Rock Cafe</h2>
              <p className="body muted">Mais de 180 shows e mais de 55 mil pessoas. Veja a agenda, compre ingressos e confira tudo que já passou por esse palco.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a className="btn btn-red" href="/hardrock">Agenda e história</a>
              </div>
            </div>
          </div>
        </section>

        {INSTAGRAM_FEED_ID && <InstagramFeed feedId={INSTAGRAM_FEED_ID} handle="rockribeirao" text="Agenda, bastidores e os melhores momentos dos shows." />}

        <section id="contato" data-contato className="s s-black rule-top">
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 56 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <h2 className="disp" style={{ fontSize: "clamp(48px, 5.6vw, 84px)" }}>Vamos fazer acontecer?</h2>
              <p className="body muted">Patrocínio, contratação de shows ou elaboração de projetos culturais.</p>
              <p style={{ fontSize: 19, lineHeight: 1.8, fontWeight: 700 }}><a href="mailto:sac@rockribeirao.com.br">sac@rockribeirao.com.br</a><br /><a href="https://wa.me/551631850610">WhatsApp (16) 3185-0610</a></p>
            </div>
            <ContactForm subject="Contato pelo site Rock Ribeirão" />
          </div>
        </section>
      </main>
      <RRFooter />
    </div>
  );
}
