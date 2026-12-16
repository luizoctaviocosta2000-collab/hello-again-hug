import { useEffect } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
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
          aria-label="Fechar celebração"
          className="vgv-celebration__close"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>

        <div className="vgv-celebration__brand">
          <span className="vgv-celebration__brand-mark">i.</span>
          <span>IMOBFY <i> MOMENTS</i></span>
        </div>

        <div aria-hidden="true" className="vgv-celebration__scene">
          <div className="vgv-celebration__scene-glow" />
          <div className="vgv-celebration__orbit vgv-celebration__orbit--one" />
          <div className="vgv-celebration__orbit vgv-celebration__orbit--two" />

          <svg
            className="vgv-celebration__document"
            fill="none"
            viewBox="0 0 300 190"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="vgv-celebration__paper">
              <path d="M99 22H184L215 53V161C215 166.523 210.523 171 205 171H99C93.477 171 89 166.523 89 161V32C89 26.477 93.477 22 99 22Z" fill="#F8F7F1" stroke="#C8C1AE" strokeWidth="1.5" />
              <path d="M184 22V47C184 50.314 186.686 53 190 53H215" fill="#E9E4D7" />
              <path d="M184 22V47C184 50.314 186.686 53 190 53H215" stroke="#C8C1AE" strokeWidth="1.5" />
              <path d="M111 75H190M111 87H180M111 99H190" stroke="#D8D4C9" strokeLinecap="round" strokeWidth="3" />
              <path d="M111 117H153" stroke="#D8D4C9" strokeLinecap="round" strokeWidth="3" />
              <path className="vgv-celebration__signature" d="M112 143C120 129 122 129 119 141C116 153 130 132 135 136C140 140 133 149 143 145C150 142 152 136 156 140C160 144 153 151 164 147C173 144 178 137 183 141" stroke="#315B49" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.7" />
            </g>
            <g className="vgv-celebration__seal">
              <circle cx="204" cy="135" r="25" fill="#B28B53" opacity=".14" />
              <circle cx="204" cy="135" r="18" fill="#315B49" />
              <circle cx="204" cy="135" r="14.5" stroke="#D9C39B" strokeWidth="1" />
              <path d="M197 135L202 140L211 130" stroke="#F8F7F1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
            </g>
            <path className="vgv-celebration__spark vgv-celebration__spark--one" d="M67 58V72M60 65H74" stroke="#B28B53" strokeLinecap="round" strokeWidth="1.7" />
            <path className="vgv-celebration__spark vgv-celebration__spark--two" d="M235 82V94M229 88H241" stroke="#B28B53" strokeLinecap="round" strokeWidth="1.7" />
            <circle className="vgv-celebration__spark-dot" cx="72" cy="112" r="2.5" fill="#B28B53" />
          </svg>

          <div className="vgv-celebration__verified">
            <span><Check size={12} strokeWidth={2.8} /></span>
            <span>{isSale ? "ASSINATURA CONFIRMADA" : "REGISTRO CONFIRMADO"}</span>
          </div>
        </div>

        <div className="vgv-celebration__copy">
          <span className="vgv-celebration__overline">
            {isSale ? "UMA CONQUISTA PARA CELEBRAR" : "MAIS UM MARCO NA SUA TRAJETÓRIA"}
          </span>
          <h2 id="vgv-celebration-title">
            {isSale ? "Contrato assinado." : "Conquista registrada."}
          </h2>
          <p>
            {isSale
              ? "Uma nova etapa começa. Que essa conquista seja a primeira de muitas."
              : "Todo resultado tem valor. Que venham as próximas conquistas."}
          </p>
        </div>

        <div className="vgv-celebration__rule"><span /></div>

        <button
          className="vgv-celebration__continue"
          onClick={onClose}
          type="button"
        >
          Continuar
          <ArrowUpRight aria-hidden="true" size={17} />
        </button>
      </section>
    </div>
  );
}
