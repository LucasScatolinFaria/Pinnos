import type { Dispatch, SetStateAction } from "react";
import { MenuCard } from "../MenuCard";
import type { MenuItem, SetPage } from "../../types/store";

interface MenuSectionProps {
  categorias: string[];
  categoriaAtiva: string;
  itensFiltrados: MenuItem[];
  setCategoriaAtiva: Dispatch<SetStateAction<string>>;
  adicionarAoCarrinho: (item: MenuItem) => void;
  setPagina: SetPage;
}

export function MenuSection({
  categorias,
  categoriaAtiva,
  itensFiltrados,
  setCategoriaAtiva,
  adicionarAoCarrinho,
  setPagina,
}: MenuSectionProps) {
  return (
    <section className="catalog-panel">
      <div className="catalog-top">
        <div>
          <p className="eyebrow">Cardapio organizado</p>
          <h2>Escolha por categoria</h2>
        </div>
        <div className="catalog-status">
          <span>{itensFiltrados.length} itens exibidos</span>
        </div>
      </div>

      <div className="category-tabs">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            className={categoriaAtiva === categoria ? "tab active" : "tab"}
            onClick={() => setCategoriaAtiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className="feature-banner reveal-up">
        <div>
          <p className="eyebrow">Compra mais simples</p>
          <h3>Adicione os itens e finalize na sua sacola</h3>
          <span>Fluxo mais direto para o cliente escolher e finalizar sem confusao.</span>
        </div>
        <button className="secondary-cta" onClick={() => setPagina("checkout")}>
          Ver carrinho
        </button>
      </div>

      <div className="store-grid">
        {itensFiltrados.map((item) => (
          <MenuCard key={item.id} {...item} adicionarAoCarrinho={adicionarAoCarrinho} />
        ))}
      </div>

      {itensFiltrados.length === 0 && (
        <div className="empty-state">
          <h3>Nenhum item encontrado</h3>
          <p>Tente outra categoria ou pesquise por outro prato.</p>
        </div>
      )}
    </section>
  );
}
