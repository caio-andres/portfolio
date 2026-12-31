import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { DISCORD_INVITE, social, socials } from "@/lib/site";

const linkedin = social("linkedin");
// O LinkedIn já é o contato principal; a lista ao lado mostra o resto.
const otherSocials = socials.filter((s) => s.id !== "linkedin");

export function ContactPanel() {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-h1 font-bold text-white">Bora conversar?</h2>
        <p className="mt-4 max-w-[52ch] text-body text-muted">
          O jeito mais rápido é pelo LinkedIn. Pode mandar vaga, convite para palestra, parceria para a comunidade ou aquela
          dúvida que surgiu num vídeo.
        </p>

        <div className="mt-8 border border-line p-5">
          <p className="meta">linkedin</p>
          <p className="mt-1 font-mono text-lead break-all text-white">{linkedin.handle}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ExternalLink href={linkedin.url} className="btn-primary">
              <SocialIcon id="linkedin" size={16} />
              Chamar no LinkedIn
            </ExternalLink>
          </div>
        </div>

        <p className="mt-6 max-w-[52ch] text-small text-muted">
          Quer entrar na comunidade?{" "}
          <ExternalLink href={DISCORD_INVITE} className="link">
            O convite do Discord é aberto
          </ExternalLink>
          .
        </p>
      </div>

      <div>
        <h3 className="text-h3 font-semibold text-white">Onde mais me achar</h3>
        <ul className="mt-5 border-t border-line">
          {otherSocials.map((s) => (
            <li key={s.id} className="border-b border-line">
              <ExternalLink
                href={s.url}
                className="group flex min-h-14 items-center gap-4 py-3 text-fg transition-colors hover:text-white"
                srHint={false}
              >
                <SocialIcon id={s.id} size={20} className="text-muted transition-colors group-hover:text-blue-text" />
                <span className="text-body">{s.label}</span>
                <span className="ml-auto font-mono text-small text-faint">{s.handle}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="text-faint group-hover:text-blue-text" />
                <span className="sr-only">(abre em nova aba)</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
