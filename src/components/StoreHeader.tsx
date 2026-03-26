import "./StoreHeader.css";
import type { Dispatch, SetStateAction } from "react";
import { Instagram, MapPin, Search, ShoppingBag } from "lucide-react";
import type { Page, SetPage } from "../types/store";
import logo from "../assets/logo.jpg";

interface StoreHeaderProps {
  carrinhoCount: number;
  busca: string;
  setBusca: Dispatch<SetStateAction<string>>;
  setPagina: SetPage;
}

export function StoreHeader({ carrinhoCount, busca, setBusca, setPagina }: StoreHeaderProps) {
  const goToPage = (page: Page) => () => setPagina(page);

  return (
    <header className="store-header">
      <div className="brand-block">
        <div className="brand-mark brand-mark-image">
          <img src={logo} alt="Logo do Pinno's Bar e Boliche" />
        </div>
        <div>
          <strong>Pinno&apos;s Bar Boliche</strong>
          <span>Burgers, boliche e noite em grupo</span>
        </div>
      </div>

      <nav className="header-nav">
        <button onClick={goToPage("cardapio")}>Menu</button>
        <button onClick={goToPage("cardapio")}>Cardapio</button>
        <button onClick={goToPage("checkout")}>Pedido</button>
      </nav>

      <div className="header-search">
        <Search size={16} />
        <input
          type="text"
          placeholder="Buscar no cardapio"
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
        />
      </div>

      <div className="header-actions">
        <div className="icon-button location-chip">
          <MapPin size={18} />
          <span>Cerquilho - SP</span>
        </div>
        <a
          className="icon-button location-chip"
          aria-label="Instagram do Pinno's"
          href="https://www.instagram.com/pinnosboliche/"
          target="_blank"
          rel="noreferrer"
        >
          <Instagram size={18} />
          <span>@pinnosboliche</span>
        </a>
        <button className="cart-button" onClick={goToPage("checkout")}>
          <ShoppingBag size={18} />
          <span>Carrinho</span>
          <strong>{carrinhoCount}</strong>
        </button>
      </div>
    </header>
  );
}
