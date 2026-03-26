import { media } from "../../assets/media";

const galleryImages = [
  {
    image: media.spareMelt,
    title: "Burgers da casa",
    note: "camada alta, brilho forte e apresentacao de mesa",
    className: "gallery-card gallery-card-wide",
    position: "58% 72%",
    scale: "1.12",
  },
  {
    image: media.porcaoTrio,
    title: "Porcoes para grupo",
    note: "petiscos que acompanham a pista",
    className: "gallery-card gallery-card-tall",
    position: "50% 78%",
    scale: "1.16",
  },
  {
    image: media.drinkNeon,
    title: "Drinks e clima neon",
    note: "recorte de story tratado no layout",
    className: "gallery-card",
    position: "48% 42%",
    scale: "1.18",
  },
  {
    image: media.sushiCombinado,
    title: "Menu variado",
    note: "sushi para ampliar a experiencia",
    className: "gallery-card",
    position: "52% 56%",
    scale: "1.08",
  },
];

export function GallerySection() {
  return (
    <section className="gallery-panel reveal-up">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Vitrine visual</p>
          <h2>Fotos tratadas para abrir o apetite e vender o clima da casa</h2>
        </div>
        <span>recortes ajustados para story, repost e foto vertical</span>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((item) => (
          <article key={item.image} className={item.className}>
            <img
              src={item.image}
              alt={item.title}
              style={{ objectPosition: item.position, transform: `scale(${item.scale})` }}
            />
            <div className="gallery-overlay">
              <strong>{item.title}</strong>
              <span>{item.note}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
