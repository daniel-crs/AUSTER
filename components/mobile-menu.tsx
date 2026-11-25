"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

const paginas = [
  { rotulo: "Home", href: "/" },
  { rotulo: "Sobre mim", href: "/sobre-mim" },
] as const;

const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-verde-profundo";

export function MobileMenu() {
  const [aberto, setAberto] = useState(false);
  const painelId = useId();
  const abrirRef = useRef<HTMLButtonElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;

    fecharRef.current?.focus();

    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key !== "Escape") return;
      setAberto(false);
      abrirRef.current?.focus();
    };

    document.addEventListener("keydown", aoTeclar);
    document.body.classList.add("overflow-hidden");

    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.classList.remove("overflow-hidden");
    };
  }, [aberto]);

  function fechar() {
    setAberto(false);
    abrirRef.current?.focus();
  }

  return (
    <div className="lg:hidden">
      <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-2 px-6 py-2">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="Auster"
            className={`${foco} relative block h-14 w-16 shrink-0 overflow-hidden`}
          >
            <Image
              src="/imgs/Logo.png"
              alt="Auster"
              width={1024}
              height={1024}
              priority
              sizes="64px"
              className="absolute top-0 left-0 h-16 w-16 max-w-none"
            />
          </Link>
          <button
            ref={abrirRef}
            type="button"
            className={`${foco} flex size-11 shrink-0 flex-col items-center justify-center gap-[5px]`}
            aria-label="Abrir menu"
            aria-expanded={aberto}
            aria-controls={painelId}
            onClick={() => setAberto(true)}
          >
            <span className="h-0.5 w-5 rounded-[1px] bg-grafite" />
            <span className="h-0.5 w-5 rounded-[1px] bg-grafite" />
            <span className="h-0.5 w-5 rounded-[1px] bg-grafite" />
          </button>
        </div>
        <div className="h-px w-full bg-azul-claro" />
      </div>

      {aberto ? (
        <div
          id={painelId}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col gap-7 overflow-y-auto bg-branco-institucional p-6"
        >
          <div className="flex items-start justify-between">
            <Link
              href="/"
              aria-label="Auster"
              onClick={() => setAberto(false)}
              className={`${foco} shrink-0`}
            >
              <Image
                src="/imgs/Logo-with-side-name.png"
                alt="Auster"
                width={1536}
                height={864}
                sizes="220px"
                className="h-[124px] w-[220px] max-w-none object-contain"
              />
            </Link>
            <button
              ref={fecharRef}
              type="button"
              aria-label="Fechar menu"
              onClick={fechar}
              className={`${foco} size-11 shrink-0`}
            >
              <Image src="/imgs/fechar.svg" alt="" width={44} height={44} className="size-11" />
            </button>
          </div>
          <nav aria-label="Páginas" className="flex flex-col gap-7">
            {paginas.map((pagina) => (
              <Link
                key={pagina.href}
                href={pagina.href}
                onClick={() => setAberto(false)}
                className={`${foco} w-fit text-[16px] leading-normal font-medium text-grafite`}
              >
                {pagina.rotulo}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
