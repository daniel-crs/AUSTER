import { ContactActions } from "@/components/contact-actions";
import { contato } from "@/lib/content";

export function Contato() {
  return (
    <section id="contato" className="bg-verde-claro">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col items-start gap-6 px-6 py-12 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-16">
        <h2 className="text-[22px] leading-tight font-semibold text-grafite lg:text-[26px]">
          {contato.titulo}
        </h2>
        <p className="max-w-3xl text-[16px] leading-7 font-normal text-grafite lg:text-[17px]">
          {contato.apoio}
        </p>
        <ContactActions />
      </div>
    </section>
  );
}
