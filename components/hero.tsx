import Image from "next/image";
import { ContactActions } from "@/components/contact-actions";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section className="bg-branco-institucional">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col items-center gap-8 px-6 py-12 lg:flex-row lg:items-center lg:gap-16 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-16">
        <Image
          src="/imgs/Logo-with-name-below.png"
          alt="Auster"
          width={1024}
          height={1024}
          priority
          sizes="(min-width: 1024px) 220px, 180px"
          className="h-auto w-[180px] max-w-full shrink-0 lg:w-[220px]"
        />
        <div className="flex w-full min-w-0 flex-col items-start gap-6">
          <h1 className="text-[32px] leading-[1.2] font-bold text-grafite lg:text-[44px]">
            {hero.titulo}
          </h1>
          <p className="text-[16px] leading-7 font-normal text-grafite lg:text-[17px]">
            {hero.apoio}
          </p>
          <ContactActions />
        </div>
      </div>
    </section>
  );
}
