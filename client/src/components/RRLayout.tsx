import { useEffect, useState, type ReactNode } from "react";
import { ROCK_RISING_NO_AR } from "@/lib/noAr";
import { SiteHeader, type PageKey } from "@/components/SiteMenu";
import { projetos, projetoHref } from "@/data/projetos";
import "@/styles/rr.css";

const onFestivalDomain = () =>
  typeof window !== "undefined" && ["todosnorock.com.br", "www.todosnorock.com.br"].includes(window.location.hostname);

/** Link para uma página do rockribeirao.com.br (absoluto quando estamos no todosnorock.com.br). */
export const rrHref = (path: string) => (onFestivalDomain() ? `https://www.rockribeirao.com.br${path}` : path);

/** Cabeçalho padrão (o mesmo menu em todas as páginas). */
export function RRHeader(props: { current?: PageKey; project?: string; logoHref?: string }) {
  useScrollToHash();
  return <SiteHeader {...props} />;
}

/**
 * Quem chega de outra página por um link com âncora (ex.: /#contato) cai no topo,
 * porque a página ainda está montando quando o navegador procura a seção.
 * Aqui esperamos a seção existir e rolamos até ela; repetimos uma vez depois
 * que as imagens acima dela terminam de carregar e mudam a altura da página.
 */
function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let tries = 0;
    let done = false;
    const go = () => {
      const el = document.getElementById(id);
      if (el) { el.scrollIntoView({ block: "start" }); return true; }
      return false;
    };
    const timer = window.setInterval(() => {
      tries += 1;
      if (go() || tries > 40) { window.clearInterval(timer); done = true; }
    }, 50);
    const again = window.setTimeout(() => { if (done) go(); }, 900);
    // Se a pessoa rolar a página por conta própria, paramos de interferir.
    const stop = () => { window.clearInterval(timer); window.clearTimeout(again); };
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchmove", stop, { once: true, passive: true });
    return () => { stop(); window.removeEventListener("wheel", stop); window.removeEventListener("touchmove", stop); };
  }, []);
}

export function RRFooter({ extra }: { extra?: ReactNode }) {
  return (
    <footer className="ft">
      <style>{`.wa-float{display:none}@media (max-width:760px){.wa-float{display:flex;position:fixed;right:16px;bottom:16px;z-index:60;width:58px;height:58px;border-radius:50%;background:#25d366;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.45)}}`}</style>
      <a className="wa-float" href="https://wa.me/551631850610?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Rock%20Ribeir%C3%A3o." target="_blank" rel="noopener" aria-label="Chamar no WhatsApp">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36A9.4 9.4 0 0 1 2.62 12C2.62 6.8 6.85 2.57 12.06 2.57c2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.8.7.7 5.8.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.4l5.81-1.52a11.3 11.3 0 0 0 5.64 1.44h.01c6.26 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.33-8.03z"/></svg>
      </a>
      <div className="wrap">
        <div className="ft-grid">
          <div>
            <h3>Rock Ribeirão</h3>
            <ul>
              <li><a href={rrHref("/")}>Início</a></li>
              <li><a href={rrHref("/#projetos")}>Projetos</a></li>
              <li><a href="https://todosnorock.com.br">Todos no Rock</a></li>
              <li><a href={rrHref("/hardrock")}>Hard Rock</a></li>
              <li><a href="https://www.circuitorocknacional.com.br">Circuito Rock Nacional</a></li>
              <li><a href={rrHref("/#patrocine")}>Como patrocinar</a></li>
              <li><a href={rrHref("/#contato")}>Contato</a></li>
            </ul>
          </div>
          <div>
            <h3>Projetos</h3>
            <ul>{projetos.map((p) => <li key={p.slug}><a href={projetoHref(p.slug)}>{p.name}</a></li>)}</ul>
          </div>
          <div>
            <h3>Festivais e programas</h3>
            <ul>
              <li><a href="https://todosnorock.com.br">Festival Todos no Rock</a></li>
              <li><a href="https://www.circuitorocknacional.com.br">Desafio Circuito Rock Nacional</a></li>
              <li><a href="https://www.circuitorocknacional.com.br/inscricao">Inscreva sua banda</a></li>
              {ROCK_RISING_NO_AR && <li><a href={rrHref("/rockrising")}>Rock Rising</a></li>}
            </ul>
            <h3 style={{ marginTop: 24 }}>Hard Rock Cafe</h3>
            <ul>
              <li><a href={rrHref("/hardrock#historia")}>Shows de 2024 a 2026</a></li>
            </ul>
          </div>
          <div>
            <h3>Contato</h3>
            <ul>
              <li><a href="mailto:sac@rockribeirao.com.br">sac@rockribeirao.com.br</a></li>
              <li><a href="https://wa.me/551631850610">WhatsApp (16) 3185-0610</a></li>
              <li><a href="https://www.instagram.com/rockribeirao/">Instagram</a></li>
              <li><a href={rrHref("/acessibilidade")}>Declaração de Acessibilidade</a></li>
            </ul>
          </div>
        </div>
        {extra}
        <div className="ft-base"><span>Rock Ribeirão Produções · RST Soluções Ltda. · CNPJ 48.549.855/0001-00</span><span>Ribeirão Preto, SP</span></div>
      </div>
    </footer>
  );
}

export function DownloadIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>
  );
}

/** Formulário de contato (enviado pelo Formspree já usado no site). */
export function ContactForm({ subject, cityField = false, cta = "Enviar mensagem" }: { subject: string; cityField?: boolean; cta?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Guarda o formulário antes do envio: depois do await o React já não aponta mais para ele.
    const form = e.currentTarget;
    setState("sending");
    try {
      const data = new FormData(form);
      data.append("_subject", subject);
      const r = await fetch("https://formspree.io/f/xnjodyqw", { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!r.ok) { setState("error"); return; }
      setState("ok");
      form.reset();
    } catch { setState("error"); }
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">Nome<input name="nome" type="text" autoComplete="name" required /></label>
      <label className="field">Empresa ou prefeitura<input name="empresa" type="text" autoComplete="organization" /></label>
      <label className="field">WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" required /></label>
      <label className="field">E-mail<input name="email" type="email" autoComplete="email" /></label>
      {cityField ? (
        <label className="field">Cidade de interesse<input name="cidade" type="text" /></label>
      ) : (
        <label className="field">Assunto<select name="assunto"><option>Patrocinar um projeto</option><option>Contratar um show</option><option>Elaborar um projeto cultural</option></select></label>
      )}
      <button type="submit" className="btn btn-red" style={{ alignSelf: "flex-start" }} disabled={state === "sending"}>{state === "sending" ? "Enviando…" : cta}</button>
      <p role="status" aria-live="polite" style={{ fontWeight: 700 }}>
        {state === "ok" && "Mensagem enviada. Respondemos em breve."}
        {state === "error" && "Não foi possível enviar. Tente pelo WhatsApp (16) 3185-0610."}
      </p>
    </form>
  );
}
