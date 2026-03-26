import { Star } from "lucide-react";
import { media } from "../../assets/media";

const feedbacks = [
  {
    id: 1,
    name: "Noite em familia",
    role: "Ambiente elegante e acolhedor",
    rating: "5.0",
    text: "Lugar bonito, atendimento leve e uma experiencia que funciona tanto para jantar quanto para curtir a pista com calma.",
    image: media.clientesFamilia,
    imagePosition: "center 38%",
  },
  {
    id: 2,
    name: "Cliente na pista",
    role: "Feedback visual do boliche",
    rating: "4.9",
    text: "A foto com a bola reforca bem a proposta da casa: nao e so jantar, e experiencia completa com pista, clima e momento de jogo.",
    image: media.clienteRepost1,
    imagePosition: "center 22%",
  },
  {
    id: 3,
    name: "Encontro com amigos",
    role: "Boliche com clima premium",
    rating: "4.8",
    text: "A pista iluminada muda tudo. Nao fica com cara de restaurante comum, vira programa completo e rende foto boa a noite inteira.",
    image: media.clienteRepost2,
    imagePosition: "center 24%",
  },
];

export function FeedbackSection() {
  return (
    <section className="feedback-panel reveal-up">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Feedback de clientes</p>
          <h2>Reposts e elogios com uma apresentacao mais bonita e confiavel</h2>
        </div>
        <span>stories cortados no ponto certo para valorizar a foto</span>
      </div>

      <div className="feedback-grid">
        {feedbacks.map((feedback) => (
          <article key={feedback.id} className="feedback-card">
            <div className="feedback-photo-frame">
              <img
                className="feedback-photo"
                src={feedback.image}
                alt={feedback.name}
                style={{ objectPosition: feedback.imagePosition }}
              />
            </div>
            <div className="feedback-top">
              <div>
                <strong>{feedback.name}</strong>
                <span>{feedback.role}</span>
              </div>
              <div className="feedback-rating">
                <Star size={14} fill="currentColor" />
                <span>{feedback.rating}</span>
              </div>
            </div>
            <p>{feedback.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
