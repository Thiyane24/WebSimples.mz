import type { CSSProperties } from "react";

/**
 * As marcas usam o PNG original apenas como máscara. A cor vem sempre de um
 * token, por isso o traço mantém a forma exacta e fica nítido em qualquer
 * tamanho — sem filtros `invert` nem resíduos do azul-marinho antigo.
 */
function mask(file: string): CSSProperties {
  return {
    WebkitMaskImage: `url('/${file}')`,
    maskImage: `url('/${file}')`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };
}

/** Marca horizontal do circuito (cabeçalho). */
export function LogoMark({
  className = "",
  cor = "ink",
}: {
  className?: string;
  cor?: "ink" | "paper";
}) {
  return (
    <span
      aria-hidden="true"
      className={`block aspect-[826/313] ${cor === "paper" ? "bg-paper" : "bg-ink"} ${className}`}
      style={mask("logo-mark.png")}
    />
  );
}

/** Emblema empilhado com o nome da marca (rodapé). */
export function LogoLockup({
  className = "",
  alt,
}: {
  className?: string;
  alt: string;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`block aspect-[830/570] bg-on-night ${className}`}
        style={mask("logo-lockup.png")}
      />
      <span className="sr-only">{alt}</span>
    </>
  );
}
