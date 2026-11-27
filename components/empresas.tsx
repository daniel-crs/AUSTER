import Image from "next/image";
import { empresas } from "@/lib/content";

export function Empresas() {
  return (
    <section id="empresas" className="bg-branco-institucional">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-8 px-6 py-12 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-16">
        <h2 className="text-[22px] leading-tight font-semibold text-grafite lg:text-[26px]">
          {empresas.titulo}
        </h2>
        <div className="overflow-x-auto lg:overflow-visible">
          <ul className="flex w-max gap-4 lg:w-full lg:gap-6">
            {empresas.itens.map((empresa) => (
              <li
                key={empresa.src}
                className="flex w-[240px] shrink-0 flex-col items-center gap-4 bg-cinza-claro px-6 py-8 lg:w-auto lg:min-w-0 lg:flex-1"
              >
                <div className="relative h-24 w-full">
                  <Image
                    src={empresa.src}
                    alt={empresa.nome}
                    fill
                    sizes="(min-width: 1024px) 320px, 240px"
                    className="object-contain"
                  />
                </div>
                <p className="text-center text-[16px] leading-6 font-medium text-grafite">{empresa.nome}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
