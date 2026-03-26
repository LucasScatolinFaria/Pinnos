import "./MenuCard.css";
import type { CSSProperties } from "react";
import { Clock3, ShoppingCart, Star } from "lucide-react";
import type { MenuItem } from "../types/store";

interface MenuCardProps extends MenuItem {
  adicionarAoCarrinho: (item: MenuItem) => void;
}

export function MenuCard({
  id,
  title,
  category,
  price,
  oldPrice,
  rating,
  description,
  tag,
  prepTime,
  accent,
  image,
  imagePosition,
  adicionarAoCarrinho,
}: MenuCardProps) {
  const item: MenuItem = {
    id,
    title,
    category,
    price,
    oldPrice,
    rating,
    description,
    tag,
    prepTime,
    accent,
    image,
    imagePosition,
  };

  const mediaStyle = { "--item-accent": accent } as CSSProperties;

  return (
    <article className="product-card">
      <div className="product-media" style={mediaStyle}>
        {image ? (
          <img
            className="card-photo"
            src={image}
            alt={title}
            style={{ objectPosition: imagePosition }}
          />
        ) : (
          <div className="card-art">
            <span className="art-category">{category}</span>
            <strong>{title}</strong>
          </div>
        )}
        <span className="product-tag">{tag}</span>
      </div>

      <div className="card-info">
        <span className="product-category">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="price-line">
          <strong>R$ {price.toFixed(2)}</strong>
          {oldPrice > price && <span>R$ {oldPrice.toFixed(2)}</span>}
        </div>

        <div className="card-meta">
          <div className="rating-pill">
            <Star size={14} fill="currentColor" />
            <span>{rating}</span>
          </div>
          <small>
            <Clock3 size={14} />
            {prepTime}
          </small>
        </div>

        <div className="card-actions">
          <button className="buy-btn" onClick={() => adicionarAoCarrinho(item)}>
            <ShoppingCart size={16} />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}
