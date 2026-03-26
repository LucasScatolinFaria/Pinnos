import { CalendarDays, MessageCircleHeart, Music4 } from "lucide-react";

const highlights = [
  {
    icon: CalendarDays,
    title: "Boliche por hora",
    text: "Cada pista recebe de 1 a 6 jogadores durante a hora, com valor fechado por pista.",
  },
  {
    icon: Music4,
    title: "Noite completa",
    text: "Bar, cozinha, pista e ambiente instagramavel para encontros, aniversarios e happy hour.",
  },
  {
    icon: MessageCircleHeart,
    title: "Pedido mais facil",
    text: "O cliente navega pelo cardapio, monta o carrinho e envia tudo pelo WhatsApp.",
  },
];

export function HighlightsSection() {
  return (
    <section className="experience-strip">
      {highlights.map((item) => {
        const Icon = item.icon;

        return (
          <article key={item.title} className="experience-card reveal-up">
            <div className="experience-icon">
              <Icon size={18} />
            </div>
            <p className="eyebrow">Destaque</p>
            <h3>{item.title}</h3>
            <span>{item.text}</span>
          </article>
        );
      })}
    </section>
  );
}
