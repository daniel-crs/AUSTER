import { atributos } from "@/lib/content";

export function Atributos() {
  return (
    <section id="atributos" className="bg-cinza-claro">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-8 px-6 py-12 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-16">
        <h2 className="text-[22px] leading-tight font-semibold text-grafite lg:text-[26px]">
          {atributos.titulo}
        </h2>
        <ul className="flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-0">
          {atributos.itens.map((item, indice) => (
            <li key={item.nome} className="flex min-w-0 flex-1">
              {indice > 0 ? (
                <span aria-hidden="true" className="mx-6 hidden w-px shrink-0 self-stretch bg-azul-aco lg:block" />
              ) : null}
              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="text-[16px] leading-6 font-semibold text-grafite lg:text-[17px]">
                  {item.nome}
                </h3>
                <p className="text-[16px] leading-6 font-normal text-grafite">{item.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
