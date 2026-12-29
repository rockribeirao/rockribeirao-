import { RRHeader, RRFooter, ContactForm } from "@/components/RRLayout";
import { InstagramFeed } from "@/components/InstagramFeed";

// Feed do Instagram @rockribeirao no Behold (behold.so). Enquanto estiver vazio, a seção não aparece.
const INSTAGRAM_FEED_ID = "3A411oe3P2c2wNhHqxCd";
import { projetos, projetoHref, projetoAsset, GROUPS } from "@/data/projetos";


const SIZES = { festivais: "clamp(44px, 6.4vw, 96px)", shows: "clamp(44px, 5.6vw, 84px)", formacao: "clamp(40px, 4.6vw, 68px)" } as const;

// Pré-seleciona o assunto do formulário de contato ao clicar num atalho.
function setAssunto(v: string) {
  const sel = document.querySelector<HTMLSelectElement>('#contato select[name="assunto"]');
  if (sel) sel.value = v;
}

export default function Home() {
  return (
    <div className="rr">
      <RRHeader current="rr" />
      <main>
        <style>{`
          .rr .btn-wa{background:#25d366;color:#000}
          .rr .btn-wa:hover{background:#1ebe5a}
          .rr .bill-img{width:96px;height:96px;object-fit:cover;flex:none;box-shadow:6px 6px 0 #000}
          .rr .oq-card:hover h3{text-decoration:underline;text-underline-offset:6px}
          .rr .parc-grid{display:flex;flex-wrap:wrap;justify-content:center;padding:1px 0 0 1px}
          .rr .parc-cell{width:calc(100% / 6);border:1px solid #2a2a2a;margin:-1px 0 0 -1px;display:flex;align-items:center;justify-content:center;padding:26px 20px;min-height:130px}
          .rr .parc-cell img{max-width:min(120px,100%);max-height:72px;width:auto;height:auto;object-fit:contain}
          @media (max-width:1000px){.rr .parc-cell{width:calc(100% / 3)}}@media (max-width:760px){.rr .bill-img{width:64px;height:64px;box-shadow:4px 4px 0 #000}.rr .parc-cell{width:calc(100% / 3);min-height:96px;padding:16px 10px}}
        `}</style>
        <section className="s s-red">
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
              <p style={{ fontSize: 18, fontWeight: 800, color: "#ffd23f" }}>Rock, jazz, blues, country, samba, sertanejo e orquestra</p>
              <h1 className="disp" style={{ fontSize: "clamp(52px, 6.6vw, 100px)" }}>A gente monta o palco onde o público está.</h1>
              <p className="lede">Somos uma produtora cultural do interior de São Paulo. Fazemos shows, festivais gratuitos e projetos aprovados nas leis de incentivo, da ideia ao palco e do palco à prestação de contas.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a className="btn btn-ink" href="#patrocine">Quero patrocinar</a>
                <a className="btn btn-line" href="#projetos">Ver os projetos</a>
              </div>
            </div>
            <img src="/site/S01.jpg" alt="Multidão em praça pública diante de um palco iluminado ao anoitecer" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block", boxShadow: "14px 14px 0 #000" }} />
          </div>
        </section>

        <section className="s-black" style={{ padding: "56px 0" }}>
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 28 }}>
            {[["+180", "shows produzidos"], ["+55 mil", "pessoas no público"], ["8", "projetos aprovados na Lei Rouanet"], ["Desde 2024", "no palco do interior de SP"]].map(([n, t]) => (
              <div key={t} style={{ display: "flex", flexDirection: "column", gap: 6, borderTop: "3px solid #cc2200", paddingTop: 14 }}>
                <span className="disp" style={{ fontSize: "clamp(48px, 5vw, 72px)", color: "#ffd23f" }}>{n}</span>
                <span style={{ fontSize: 17, fontWeight: 700 }}>{t}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="s s-black rule-top">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <h2 className="disp" style={{ fontSize: "clamp(44px, 5vw, 72px)" }}>O que a gente faz</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 36 }}>
              {([
                ["Shows", "Produção completa: artistas, palco, divulgação, bilheteria e acerto final. Mais de 180 shows produzidos.", "#contato", "Contratar um show", "Contratar um show"],
                ["Festivais", "Festivais gratuitos de rock, jazz, blues, country e sertanejo em praça pública, com oficinas e acessibilidade.", "https://todosnorock.com.br", "", "Conhecer o Todos no Rock"],
                ["Projetos incentivados", "Oito projetos aprovados na Lei Rouanet, prontos para receber patrocínio.", "#projetos", "", "Ver os projetos"],
                ["Gestão de projetos culturais", "Para prefeituras e instituições: elaboração, captação, execução e prestação de contas.", "#contato", "Elaborar um projeto cultural", "Falar sobre um projeto"],
              ] as const).map(([t, d, href, assunto, cta]) => (
                <a key={t} href={href} onClick={() => assunto && setAssunto(assunto)} className="oq-card" style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 18, borderTop: "3px solid #fff", color: "inherit", textDecoration: "none" }}>
                  <h3 style={{ fontSize: 22 }}>{t}</h3>
                  <p className="muted">{d}</p>
                  <span style={{ fontWeight: 800, color: "#ffd23f", marginTop: "auto" }}>{cta} →</span>
                </a>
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
                  <a key={p.slug} className="bill-row bill-thumb" href={projetoHref(p.slug)}>
                    <span style={{ display: "flex", alignItems: "center", gap: 24, minWidth: 0 }}>
                      <img src={projetoAsset(p.slug, "capa.jpg")} alt="" loading="lazy" className="bill-img" />
                      <span className="disp bill-name" style={{ fontSize: SIZES[g] }}>{p.billName}</span>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 6 }}>
                      <span className="badges">
                        {p.laws.some((l) => l.kind === "rouanet") && <span className="badge b-rouanet">Lei Rouanet</span>}
                      </span>
                      <span style={{ fontSize: 16, lineHeight: 1.5, fontWeight: 500 }}>{p.card}</span>
                    </span>
                  </a>
                ))}
              </div>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20, borderTop: "6px solid #000", paddingTop: 18 }}>
              <p className="disp" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>Local: onde a sua marca estiver.</p>
              <a className="btn btn-ink" href="/Portfolio-Rock-Ribeirao.pdf" target="_blank" rel="noopener">Baixar portfólio completo (PDF)</a>
            </div>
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
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a className="btn btn-paper" href="#contato" onClick={() => setAssunto("Patrocinar um projeto")}>Quero patrocinar</a>
                <a className="btn btn-line" href="/Portfolio-Rock-Ribeirao.pdf" target="_blank" rel="noopener">Baixar portfólio (PDF)</a>
              </div>
            </div>
          </div>
        </section>


        <section className="s s-black">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h2 className="disp" style={{ fontSize: "clamp(40px, 4.6vw, 68px)" }}>Quem já esteve com a gente</h2>
              <p className="muted" style={{ maxWidth: "60ch" }}>Marcas, instituições e parceiros de mídia que já subiram no palco com a Rock Ribeirão.</p>
            </div>
            <div className="parc-grid">
              {[
                ["hard-rock", "Hard Rock Cafe Ribeirão Preto"], ["kiss", "Kiss FM 105.3"], ["school", "School of Rock Ribeirão Preto"], ["north-star", "North Star Concerts"], ["governo-sertaozinho", "Governo de Sertãozinho"], ["dritto", "Dritto Mídia"],
                ["marquesa", "Cervejaria Marquesa"], ["hotel-comfort", "Comfort Hotel Sertãozinho"], ["apoio-iron", "Iron Suplementos"], ["apoio-memo", "Choppeiras Memo"],
                ["transamerica", "Transamerica Ribeirão Preto"], ["verace-pizza", "Verace Pizza"], ["matiz-hotel", "Matiz Vilaboim Hotel Ribeirão Preto"], ["taiwan-hotel", "Taiwan Hotel Ribeirão Preto"], ["hotel-jp", "Hotel JP Ribeirão Preto"], ["ibis", "ibis Ribeirão Preto Shopping"], ["sp330", "SP330 Highway to Hops"], ["gin-shewolf", "Gin SheWolf"], ["lacordaire", "Colégio Prof. Lacordaire Sant'Anna"], ["wyndham-garden", "Wyndham Garden Ribeirão Preto"], ["royal-enfield", "Royal Enfield"], ["viva-midia", "Viva Mídia OOH"], ["imidia", "I'mídia Painéis Publicitários"],
              ].map(([f, alt]) => (
                <div key={f} className="parc-cell"><img src={`/site/parceiros/${f}.png`} alt={alt} loading="lazy" /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="s s-red">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: 18, fontWeight: 800, color: "#ffd23f" }}>Depois de 190 noites no Hard Rock</p>
              <h2 className="disp" style={{ fontSize: "clamp(48px, 6vw, 92px)" }}>2027 na estrada</h2>
              <p className="lede" style={{ maxWidth: "56ch" }}>O palco muda de lugar, a música continua. Em 2027 a Rock Ribeirão leva festivais, shows e projetos para onde o público e as marcas estiverem.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
              {[
                ["Desafio Circuito Rock Nacional", "Duelos semanais de bandas autorais na Kiss FM 105.3, com o Zé do Rock.", "#circuito", "Ver o desafio"],
                ["Festival Todos no Rock", "Rock gratuito em praça pública, com oficinas e acessibilidade.", "https://todosnorock.com.br", "Conhecer o festival"],
                ["Projetos em captação", "Oito projetos aprovados na Lei Rouanet esperando a sua marca.", "#projetos", "Escolher um projeto"],
              ].map(([t, d, href, cta]) => (
                <a key={t} href={href} style={{ background: "#000", color: "#fff", padding: 28, display: "flex", flexDirection: "column", gap: 12, textDecoration: "none" }}>
                  <h3 style={{ fontSize: 24 }}>{t}</h3>
                  <p style={{ color: "#cfcfcf" }}>{d}</p>
                  <span style={{ fontWeight: 800, color: "#ffd23f", marginTop: "auto" }}>{cta} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="circuito" className="s s-black circ-dest rule-top">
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
                <a href="https://www.circuitorocknacional.com.br" target="_blank" rel="noopener" style={{ display: "block", lineHeight: 0 }}>
                  <img src="/site/circuito-logo.png" alt="Circuito Rock Nacional" loading="lazy" style={{ width: 140, height: "auto", display: "block" }} />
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
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "center" }}>
            <img src="/U2%20Cover%20Ribeir%C3%A3o.jpg" alt="Show do U2 Cover Ribeirão no Hard Rock Cafe" loading="lazy" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover", display: "block", boxShadow: "14px 14px 0 #cc2200" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <h2 className="disp" style={{ fontSize: "clamp(44px, 5vw, 72px)" }}>Rock Ribeirão no Hard Rock Cafe</h2>
              <p className="body muted">190 noites e mais de 55 mil pessoas. Relembre tudo que passou por esse palco de 2024 a 2026.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a className="btn btn-red" href="/hardrock">Ver a história</a>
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
              <a className="btn btn-wa" href="https://wa.me/551631850610?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Rock%20Ribeir%C3%A3o." target="_blank" rel="noopener" style={{ alignSelf: "flex-start" }}>Chamar no WhatsApp</a>
            </div>
            <ContactForm subject="Contato pelo site Rock Ribeirão" />
          </div>
        </section>
      </main>
      <RRFooter />
    </div>
  );
}
