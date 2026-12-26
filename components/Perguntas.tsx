import { perguntas } from "@/config/perguntas";
import s from "./Perguntas.module.css";

/** `details` nativo: abre com teclado, funciona sem JavaScript e a busca do navegador encontra o texto. */
export function Perguntas({ resumo }: { resumo?: boolean }) {
  return (
    <div className={s.lista}>
      {perguntas
        .filter((q) => !resumo || q.naInicial)
        .map((q) => (
          <details key={q.p} name="perguntas">
            <summary>
              {q.p}
              <span aria-hidden="true" />
            </summary>
            <p>{q.r}</p>
          </details>
        ))}
    </div>
  );
}
