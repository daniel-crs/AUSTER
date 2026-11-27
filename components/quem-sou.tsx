import Image from "next/image";
import Link from "next/link";
import { quemSou } from "@/lib/content";

const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-verde-profundo";

export function QuemSou() {
  return (
    <section id="quem-sou" className="bg-branco-institucional">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col items-center gap-8 px-6 py-12 lg:flex-row lg:items-start lg:gap-16 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-16">
        <Image
          src="/imgs/personal-Img.jpeg"
          alt="Retrato de Alisson Sousa"
          width={826}
          height={1180}
          sizes="(min-width: 1024px) 340px, 280px"
          className="mx-auto h-auto w-full max-w-[280px] shrink-0 object-cover lg:mx-0 lg:w-[340px] lg:max-w-none"
        />
        <div className="flex w-full min-w-0 flex-col items-start gap-6">
          <h2 className="text-[22px] leading-tight font-semibold text-grafite lg:text-[26px]">
            {quemSou.titulo}
          </h2>
          {quemSou.resumos.map((resumo) => (
            <p key={resumo} className="text-[16px] leading-7 font-normal text-grafite lg:text-[17px]">
              {resumo}
            </p>
          ))}
          <Link
            href="/sobre-mim"
            className={`${foco} text-[14px] leading-normal font-medium text-verde-profundo underline decoration-verde-profundo underline-offset-4`}
          >
            {quemSou.link}
          </Link>
        </div>
      </div>
    </section>
  );
}
