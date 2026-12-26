import type { Metadata } from "next";
import { Suspense } from "react";
import { Agendamento } from "@/components/Agendamento";
import { marca } from "@/config/marca";
import s from "./agendar.module.css";

const description = "Escolha o serviço, o dia e o horário em um agendamento de demonstração. Nenhuma reserva real é feita.";

export const metadata: Metadata = {
  title: "Agendar horário",
  description,
  alternates: { canonical: "/agendar" },
  openGraph: { title: "Agendar horário", description, url: "/agendar", images: [marca.imagem] },
};

export default function Agendar() {
  return (
    <div className={s.pagina}>
      <header>
        <h1>Agendar horário</h1>
        <p>Este é um agendamento de demonstração. Você testa o caminho inteiro, e nenhum horário é reservado de verdade.</p>
      </header>
      <noscript>
        <p>O agendamento precisa de JavaScript ativado no navegador.</p>
      </noscript>
      <Suspense fallback={<p className={s.espera} role="status">Carregando a agenda…</p>}>
        <Agendamento />
      </Suspense>
    </div>
  );
}
