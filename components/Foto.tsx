import Image from "next/image";
import { fotos, type FotoId } from "@/lib/fotos";
import s from "./Foto.module.css";

type Props = {
  id: FotoId;
  /** Largura real ocupada. Em recorte vertical de foto horizontal, informe a largura antes do recorte. */
  sizes: string;
  className?: string;
  preload?: boolean;
  /** Use quando a foto só repete o que o texto ao lado já diz. */
  decorativa?: boolean;
};

/** Foto que preenche a caixa. A proporção vem da classe de quem usa. */
export function Foto({ id, sizes, className, preload, decorativa }: Props) {
  const f = fotos[id];
  return (
    <div className={`${s.foto} ${className ?? ""}`}>
      <Image src={f.src} alt={decorativa ? "" : f.alt} fill sizes={sizes} preload={preload} style={{ objectPosition: f.foco }} />
    </div>
  );
}
