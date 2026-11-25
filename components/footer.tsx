import Image from "next/image";
import { rodape } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-branco-institucional">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col items-center gap-4 px-6 py-10 lg:items-stretch lg:gap-6 lg:px-[clamp(2rem,calc((100vw-1272px)/2),120px)] lg:py-12">
        <div className="hidden h-px w-full bg-azul-claro lg:block" />
        <div className="flex w-full flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-10">
          <Image
            src="/imgs/Logo-with-side-name.png"
            alt="Auster"
            width={1536}
            height={864}
            sizes="(min-width: 1024px) 220px, 190px"
            className="h-[107px] w-[190px] max-w-none object-contain lg:h-[124px] lg:w-[220px]"
          />
          <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:gap-2 lg:text-left">
            <p className="text-[14px] leading-[22px] font-medium text-grafite lg:text-[15px] lg:leading-6 lg:font-normal">
              {rodape.slogan}
            </p>
            <p className="text-[13px] leading-[18px] font-normal text-cinza-corporativo">{rodape.nota}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
