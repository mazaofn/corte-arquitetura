import type { Metadata } from "next";
import { Programa } from "@/components/Programa";
import { site } from "@/lib/site";
import s from "./contato.module.css";

const description =
  "Conte como é o terreno, a matéria e os pisos. A mensagem fica pronta para copiar. A CORTE é um escritório fictício e nada é enviado.";

export const metadata: Metadata = {
  title: "Contato",
  description,
  alternates: { canonical: "/contato" },
  openGraph: { title: "Contato | CORTE Arquitetura", description, url: "/contato", images: [site.imagem] },
};

export default function Contato() {
  return (
    <div className={s.pagina} data-cor="farnsworth">
      <header className={s.cabeca}>
        <h1>Comece pelo terreno.</h1>
        <p>Três respostas bastam para a primeira conversa. As fotos mostram casas reais que partiram do mesmo ponto.</p>
      </header>
      <Programa />
      <section className={s.real} aria-labelledby="real">
        <h2 id="real">Quer um site assim?</h2>
        <div>
          <p>Este site foi desenhado e desenvolvido pela Zentrix Interactive.</p>
          <a className="link" href={site.zentrix}>Conhecer a Zentrix Interactive</a>
        </div>
      </section>
    </div>
  );
}
