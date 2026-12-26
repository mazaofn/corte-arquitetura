const LARGURA = 140;
const PASSO = LARGURA + 8;
const letras = [
  "M0 0H140V43.5H59V56.5H140V100H0z",
  "M0 0H140V100H0zM42 43.5V56.5H98V43.5z",
  "M0 0H140V52L130 58L140 64V100H76.5V64H63.5V100H0zM50 24V37H98V24z",
  "M0 0H140V36H98V100H42V36H0z",
  "M0 0H140V25H59V38H140V62H59V75H140V100H0z",
];

/** Cada letra é um bloco maciço; só o corte a torna legível. */
export function Marca({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${PASSO * 5 - 8} 100`}
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      focusable="false"
    >
      {letras.map((d, i) => (
        <path key={i} d={d} transform={`translate(${i * PASSO})`} />
      ))}
    </svg>
  );
}
