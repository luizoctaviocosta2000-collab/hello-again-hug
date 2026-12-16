import { useEffect } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import "./vgv-celebration.css";

type VgvCelebrationProps = {
  kind: "sale" | "historical";
  onClose: () => void;
};

export default function VgvCelebration({ kind, onClose }: VgvCelebrationProps) {
  const isSale = kind === "sale";

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="vgv-celebration-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="vgv-celebration-title"
        aria-modal="true"
        className="vgv-celebration"
        role="dialog"
      >
        <button
          aria-label="Fechar"
          className="vgv-celebration__close"
          onClick={onClose}
          type="button"
        >
          <X size={19} />
        </button>

        <header className="vgv-celebration__topline">
          <span className="vgv-celebration__wordmark">IMOBFY<span>.</span></span>
          <span className="vgv-celebration__edition">FECHAMENTO <b>／</b> 001</span>
        </header>

        <div aria-hidden="true" className="vgv-celebration__hero">
          <div className="vgv-celebration__hero-top">
            <span>{isSale ? "MAIS UM NEGÓCIO" : "MAIS UMA CONQUISTA"}</span>
            <span className="vgv-celebration__status"><i /> {isSale ? "CONCLUÍDO" : "REGISTRADO"}</span>
          </div>

          <div className="vgv-celebration__headline">
            <span>{isSale ? "CONTRATO" : "RESULTADO"}</span>
            <strong>{isSale ? "ASSINADO" : "REGISTRADO"}<sup>®</sup></strong>
          </div>

          <div className="vgv-celebration__signature-row">
            <div className="vgv-celebration__signature">
              <svg viewBox="0 0 160 48" fill="none">
                <path d="M5 34C15 17 17 15 14 29C11 42 25 19 32 22C39 25 31 37 42 32C49 29 53 21 57 26C61 31 54 39 66 34C77 29 80 20 84 26C88 32 81 38 93 33C105 28 109 17 114 22C119 27 112 35 126 30C135 27 143 20 153 22" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>ASSINATURA CONFIRMADA</span>
            </div>
            <div className="vgv-celebration__stamp">
              <Check size={21} strokeWidth={2.6} />
            </div>
          </div>

          <span className="vgv-celebration__hero-index">IMOBFY / SALES</span>
        </div>

        <div className="vgv-celebration__copy">
          <span className="vgv-celebration__eyebrow">
            {isSale ? "VOCÊ FEZ ACONTECER." : "TRABALHO QUE VIRA RESULTADO."}
          </span>
          <h2 id="vgv-celebration-title">
            {isSale ? "Negócio fechado." : "Mais uma etapa vencida."}
          </h2>
          <p>
            {isSale
              ? "Parabéns pela conquista. O próximo capítulo começa agora."
              : "É assim que se constrói uma trajetória de resultados."}
          </p>
        </div>

        <footer className="vgv-celebration__footer">
          <span>O BOM TRABALHO DEIXA MARCA.</span>
          <button
            className="vgv-celebration__continue"
            onClick={onClose}
            type="button"
          >
            Seguir em frente
            <ArrowRight aria-hidden="true" size={17} />
          </button>
        </footer>
      </section>
    </div>
  );
}
