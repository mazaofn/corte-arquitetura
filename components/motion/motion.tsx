"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import m from "./motion.module.css";

/**
 * MotionGate — o motion só existe sob `js-motion`, aplicado quando
 * o usuário NÃO prefere movimento reduzido. Sem a classe, o conteúdo
 * aparece no estado final.
 */
export function MotionGate() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      document.documentElement.classList.add("js-motion");
    }
  }, []);
  return null;
}

type RevealProps = {
  children: ReactNode;
  /** rise: deslocamento seco · wipe: revelação lateral por clip-path */
  variant?: "rise" | "wipe";
  delay?: number;
  className?: string;
};

/**
 * Reveal — revelação única ao entrar no viewport. Na variante `wipe`
 * o clip-path vive no elemento interno: o IO considera clip-path no
 * cálculo de interseção, e clipar o próprio alvo criaria um deadlock.
 */
export function Reveal({
  children,
  variant = "rise",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (variant === "wipe") {
    return (
      <div
        ref={ref}
        className={`${inView ? m.inView : ""} ${className}`}
        style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      >
        <div className={m.rvWipe}>{children}</div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`${m.rvRise} ${inView ? m.inView : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
