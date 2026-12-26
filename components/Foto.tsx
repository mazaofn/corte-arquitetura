import Image from "next/image";
import { fotos, type FotoId } from "@/lib/fotos";
import s from "./Foto.module.css";

/** Crédito exigido pelas licenças: autor, página de origem e licença. */
export function Credito({ id }: { id: FotoId }) {
  const f = fotos[id];
  return (
    <>
      Foto:{" "}
      <a href={f.pagina} translate="no">
        {f.autor}
      </a>
      , {f.licencaUrl ? <a href={f.licencaUrl}>{f.licenca}</a> : f.licenca}
    </>
  );
}

type Props = {
  id: FotoId;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** Texto antes do crédito, para dizer que obra é. */
  legenda?: string;
};

export function Foto({ id, sizes, className, preload, legenda }: Props) {
  const f = fotos[id];
  return (
    <figure className={`${s.foto} ${className ?? ""}`}>
      <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes={sizes} preload={preload} style={{ objectPosition: f.foco }} />
      <figcaption>
        {legenda && <span>{legenda}. </span>}
        <Credito id={id} />
      </figcaption>
    </figure>
  );
}
