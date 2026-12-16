import { useEffect } from "react";
import { ArrowRight, FileCheck2, Heart, Sparkles, X } from "lucide-react";
import "./vgv-celebration.css";

type VgvCelebrationProps = {
  amount: number;
  kind: "sale" | "historical";
  onClose: () => void;
};

const money = (value: number) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2,
  });

export default function VgvCelebration({
  amount,
  kind,
  onClose,
}: VgvCelebrationProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const isSale = kind === "sale";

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
          <X size={19} />
        </button>

        <div className="vgv-celebration__eyebrow">
          <Sparkles aria-hidden="true" size={14} />
          IMOBFY MOMENTS
        </div>

        <div aria-hidden="true" className="vgv-celebration__scene">
          <div className="vgv-celebration__sun" />
          <span className="vgv-confetti vgv-confetti--one" />
          <span className="vgv-confetti vgv-confetti--two" />
          <span className="vgv-confetti vgv-confetti--three" />
          <span className="vgv-confetti vgv-confetti--four" />
          <span className="vgv-confetti vgv-confetti--five" />
          <span className="vgv-confetti vgv-confetti--six" />

          <svg
            className="vgv-celebration__illustration"
            fill="none"
            viewBox="0 0 360 220"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse cx="180" cy="195" fill="#DCE6DB" rx="132" ry="10" />

            <g className="vgv-celebration__house">
              <path
                d="M104 101L180 42L256 101"
                stroke="#315D49"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="8"
              />
              <path d="M118 96H242V190H118V96Z" fill="#FDFCF7" stroke="#315D49" strokeWidth="3" />
              <path d="M105 101L180 43L255 101" fill="#E9D9B6" opacity=".7" />
              <path d="M164 190V137C164 128.716 170.716 122 179 122H181C189.284 122 196 128.716 196 137V190" fill="#D3B579" stroke="#315D49" strokeWidth="3" />
              <circle cx="188" cy="157" r="2.8" fill="#315D49" />
              <rect x="132" y="113" width="20" height="21" rx="3" fill="#D9E8E2" stroke="#315D49" strokeWidth="2" />
              <path d="M142 113V134M132 123.5H152" stroke="#315D49" strokeWidth="1.7" />
              <rect x="207" y="113" width="20" height="21" rx="3" fill="#D9E8E2" stroke="#315D49" strokeWidth="2" />
              <path d="M217 113V134M207 123.5H227" stroke="#315D49" strokeWidth="1.7" />
              <path d="M110 190H250" stroke="#315D49" strokeLinecap="round" strokeWidth="3" />
              <path d="M180 43L180 30" stroke="#315D49" strokeLinecap="round" strokeWidth="3" />
            </g>

            <g className="vgv-celebration__family">
              <g className="vgv-celebration__person vgv-celebration__person--left">
                <circle cx="76" cy="132" r="15" fill="#C98F68" />
                <path d="M62 130C62 119 69 112 78 112C88 112 93 121 91 130C83 123 73 123 62 130Z" fill="#4B352B" />
                <path d="M61 156C64 145 71 140 80 140C90 140 97 148 99 170L95 190H55L61 156Z" fill="#668C79" />
                <path d="M68 145L54 166M91 146L104 161" stroke="#C98F68" strokeLinecap="round" strokeWidth="7" />
                <path d="M72 132H73M82 132H83" stroke="#49352C" strokeLinecap="round" strokeWidth="2.2" />
                <path d="M73 138Q78 142 83 138" stroke="#8B5147" strokeLinecap="round" strokeWidth="1.8" />
              </g>

              <g className="vgv-celebration__person vgv-celebration__person--right">
                <circle cx="282" cy="130" r="15" fill="#D9AA85" />
                <path d="M267 128C267 117 273 108 284 108C296 108 300 119 296 131C290 123 279 122 267 128Z" fill="#5B493C" />
                <path d="M264 153C267 143 274 138 284 138C295 138 302 146 304 169L310 190H264L260 170L264 153Z" fill="#B58B54" />
                <path d="M270 146L256 164M298 146L311 159" stroke="#D9AA85" strokeLinecap="round" strokeWidth="7" />
                <path d="M276 130H277M287 130H288" stroke="#49352C" strokeLinecap="round" strokeWidth="2.2" />
                <path d="M277 136Q282 140 287 136" stroke="#8B5147" strokeLinecap="round" strokeWidth="1.8" />
              </g>

              <g className="vgv-celebration__person vgv-celebration__person--child">
                <circle cx="180" cy="158" r="11" fill="#C98F68" />
                <path d="M169 155C170 146 175 142 182 142C189 142 193 148 191 157C185 151 177 151 169 155Z" fill="#49352C" />
                <path d="M168 176C170 169 174 166 181 166C188 166 192 171 194 186L191 195H167L165 186L168 176Z" fill="#C77B69" />
                <path d="M172 158H173M183 158H184" stroke="#49352C" strokeLinecap="round" strokeWidth="1.7" />
                <path d="M173 163Q178 166 183 163" stroke="#8B5147" strokeLinecap="round" strokeWidth="1.5" />
              </g>
            </g>

            <g className="vgv-celebration__keys">
              <circle cx="307" cy="69" r="13" stroke="#B58B54" strokeWidth="5" />
              <path d="M298 78L279 97L286 104L292 98L297 103L304 96" stroke="#B58B54" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
              <path d="M277 98L285 106" stroke="#B58B54" strokeLinecap="round" strokeWidth="5" />
            </g>

            <g className="vgv-celebration__document">
              <rect x="35" y="61" width="47" height="57" rx="7" fill="#FFFDF8" stroke="#315D49" strokeWidth="2" />
              <path d="M46 77H71M46 86H65M46 95H60" stroke="#A6B7A9" strokeLinecap="round" strokeWidth="3" />
              <circle cx="70" cy="105" r="10" fill="#315D49" />
              <path d="M65 105L69 109L76 101" stroke="#FFFDF8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.3" />
            </g>

            <path className="vgv-celebration__heart" d="M180 13C176 7 166 8 166 17C166 25 180 32 180 32C180 32 194 25 194 17C194 8 184 7 180 13Z" fill="#C77B69" />
          </svg>

          <div className="vgv-celebration__stamp">
            <FileCheck2 aria-hidden="true" size={15} />
            VGV REGISTRADO
          </div>
        </div>

        <div className="vgv-celebration__copy">
          <h2 id="vgv-celebration-title">
            {isSale ? "Uma nova história começa!" : "Mais um marco na sua trajetória!"}
          </h2>
          <p>
            {isSale
              ? "Mais uma conquista registrada. Seu trabalho ajuda a aproximar pessoas do lugar que elas chamam de lar."
              : "Sua caminhada também merece ser celebrada. Mais um resultado foi registrado no seu histórico."}
          </p>

          <div className="vgv-celebration__amount">
            <span>VGV LANÇADO</span>
            <strong>{money(amount)}</strong>
          </div>

          <div className="vgv-celebration__message">
            <Heart aria-hidden="true" fill="currentColor" size={15} />
            Cada conquista tem uma história por trás.
          </div>
        </div>

        <button
          className="vgv-celebration__continue"
          onClick={onClose}
          type="button"
        >
          Continuar
          <ArrowRight aria-hidden="true" size={17} />
        </button>
      </section>
    </div>
  );
}
