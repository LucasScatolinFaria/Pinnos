import { Clock3, MapPin } from "lucide-react";
import { media } from "../../assets/media";
import type { SetPage } from "../../types/store";
import sushiVideo from "../../assets/🍣.mp4";
import secondHeroImage from "../../assets/pista-vista-4.jpeg";

const heroImageStyle = {
  objectPosition: "68% 42%",
  transform: "scale(1.18)",
};

interface HeroSectionProps {
  setPagina: SetPage;
}

export function HeroSection({ setPagina }: HeroSectionProps) {
  return (
    <section className="hero-panel">
      <div className="hero-copy">
        <span className="hero-badge">Pinno&apos;s Bar Boliche</span>
        <h1>Uma noite classica de boliche com comida que entra primeiro pelos olhos.</h1>
        <p>
          Deixei a pagina principal mais limpa e mais forte visualmente: menos texto, mais
          atmosfera de pista, fotos mais bem cortadas e uma vitrine que valoriza o que realmente
          vende a experiencia da casa.
        </p>

        <div className="hero-details">
          <span>
            <MapPin size={16} /> Rua Doutor Campos, Centro, Cerquilho - SP
          </span>
          <span>
            <Clock3 size={16} /> Noite, grupos, aniversarios e encontros
          </span>
        </div>

        <div className="hero-actions">
          <button className="primary-cta" onClick={() => setPagina("cardapio")}>
            Ver cardapio
          </button>
          <button className="secondary-cta" onClick={() => setPagina("checkout")}>
            Abrir carrinho
          </button>
        </div>

        <div className="hero-signature">
          <div>
            <strong>Sexta e sabado: R$ 99,00</strong>
            <span>valor por pista e nao por pessoa</span>
          </div>
          <div>
            <strong>Outros dias: R$ 89,00</strong>
            <span>dividindo por 6 da em media R$ 15,00 cada</span>
          </div>
        </div>
      </div>

      <div className="hero-highlight">
        <div className="hero-media-stack">
          <div className="hero-image-card hero-image-card-main">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="hero-video hero-video-main"
              src={sushiVideo}
            />
            <div className="hero-image-overlay">
              <small>Sushi em destaque</small>
              <strong>Textura, brilho e vontade de pedir</strong>
              <span>Um destaque mais forte para abrir a pagina com mais apetite visual.</span>
            </div>
          </div>
        </div>

        <div className="hero-video-strip">
          <div className="hero-floating-media hero-floating-media-bowling">
            <img
              className="hero-video"
              src={secondHeroImage}
              alt="Mesa de sinuca e ambiente do Pinno's"
              style={{ objectPosition: "center 50%" }}
            />
            <div className="hero-floating-copy">
              <small>Clima da casa</small>
              <strong>Ambiente bonito para jogar e ficar</strong>
            </div>
          </div>

          <div className="hero-floating-media hero-floating-media-sushi">
            <img
              className="hero-video"
              src={media.bolas}
              alt="Bolas de boliche em destaque"
              style={{ objectPosition: "center 52%" }}
            />
            <div className="hero-floating-copy">
              <small>Clima da pista</small>
              <strong>Bolas, luz e vontade de jogar</strong>
            </div>
          </div>
        </div>

        <div className="highlight-metrics">
          <div>
            <strong>2 pistas</strong>
            <span>experiencia de boliche no centro da proposta</span>
          </div>
          <div>
            <strong>4.9/5</strong>
            <span>clima forte, comida bonita e boa lembranca do lugar</span>
          </div>
        </div>
      </div>
    </section>
  );
}
