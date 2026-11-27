import { pilares } from "@/lib/content";

export function Pilares() {
  return (
    <section id="pilares" className="bg-branco-institucional">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-8 px-6 py-12 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-16">
        <div className="flex max-w-4xl flex-col gap-4">
          <h2 className="text-[22px] leading-tight font-semibold text-grafite lg:text-[26px]">
            {pilares.titulo}
          </h2>
          <p className="text-[16px] leading-7 font-normal text-grafite lg:text-[17px]">
            {pilares.introducao}
          </p>
        </div>
        <ul className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          {pilares.itens.map((item) => (
            <li
              key={item.nome}
              className="flex min-w-0 flex-1 flex-col gap-2 bg-cinza-claro px-6 py-6"
            >
              <h3 className="text-[16px] leading-6 font-semibold text-grafite lg:text-[17px]">
                {item.nome}
              </h3>
              <p className="text-[16px] leading-6 font-normal text-grafite">{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
