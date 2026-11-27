import { posicionamento } from "@/lib/content";

export function Posicionamento() {
  return (
    <section id="posicionamento" className="bg-cinza-claro">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-6 px-6 py-12 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-16">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-7 w-1 shrink-0 bg-azul-aco lg:h-8" />
          <h2 className="text-[22px] leading-tight font-semibold text-grafite lg:text-[26px]">
            {posicionamento.titulo}
          </h2>
        </div>
        <p className="max-w-4xl text-[16px] leading-7 font-normal text-grafite lg:text-[17px]">
          {posicionamento.corpo}
        </p>
        <p className="text-[13px] leading-[18px] font-normal text-grafite">{posicionamento.nota}</p>
      </div>
    </section>
  );
}
