import type { Metadata } from "next";
import { Atributos } from "@/components/atributos";
import { Contato } from "@/components/contato";
import { Empresas } from "@/components/empresas";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Pilares } from "@/components/pilares";
import { Posicionamento } from "@/components/posicionamento";
import { QuemSou } from "@/components/quem-sou";
import { hero } from "@/lib/content";

export const metadata: Metadata = {
  title: "Auster GRC Solutions",
  description: hero.apoio,
};

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <QuemSou />
        <Posicionamento />
        <Pilares />
        <Atributos />
        <Contato />
        <Empresas />
      </main>
      <Footer />
    </>
  );
}
