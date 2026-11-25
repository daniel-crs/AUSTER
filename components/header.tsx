import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/mobile-menu";

const ancoras = [
  { rotulo: "Quem sou", href: "/#quem-sou" },
  { rotulo: "Posicionamento", href: "/#posicionamento" },
  { rotulo: "Pilares", href: "/#pilares" },
  { rotulo: "Atributos", href: "/#atributos" },
  { rotulo: "Empresas", href: "/#empresas" },
  { rotulo: "Contato", href: "/#contato" },
] as const;

const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-verde-profundo";

export function Header() {
  return (
    <header className="bg-branco-institucional">
      <div className="mx-auto hidden w-full max-w-[1512px] flex-col gap-4 px-[clamp(2rem,calc((100vw-1272px)/2),120px)] py-3 lg:flex">
        <div className="flex h-20 items-center gap-8">
          <Link
            href="/"
            aria-label="Auster"
            className={`${foco} flex h-20 w-[220px] shrink-0 items-center overflow-hidden`}
          >
            <Image
              src="/imgs/Logo-with-side-name.png"
              alt="Auster"
              width={1536}
              height={864}
              priority
              sizes="220px"
              className="h-[124px] w-[220px] max-w-none object-contain"
            />
          </Link>
          <nav
            aria-label="Seções"
            className="flex min-w-0 flex-1 items-center justify-end gap-7 text-[14px] leading-normal font-medium text-grafite"
          >
            {ancoras.map((ancora) => (
              <Link key={ancora.href} href={ancora.href} className={`${foco} whitespace-nowrap`}>
                {ancora.rotulo}
              </Link>
            ))}
          </nav>
        </div>
        <div className="h-px w-full bg-azul-claro" />
      </div>
      <MobileMenu />
    </header>
  );
}
