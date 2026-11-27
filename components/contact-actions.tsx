import { contato } from "@/lib/content";

const controle =
  "inline-flex max-w-full shrink-0 items-center justify-center rounded px-6 py-3 text-center text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-verde-profundo";

export function ContactActions() {
  return (
    <div className="flex w-full flex-wrap items-center gap-4 lg:flex-nowrap">
      <a
        href={contato.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${controle} border border-transparent bg-verde-profundo text-branco-institucional`}
      >
        {contato.whatsapp.rotulo}
      </a>
      <a
        href={contato.email.href}
        className={`${controle} border border-verde-profundo bg-branco-institucional text-grafite`}
      >
        {contato.email.rotulo}
      </a>
    </div>
  );
}
