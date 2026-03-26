import { ChevronRight } from "lucide-react";
import type { SetPage } from "../../types/store";

interface QuickOrderBarProps {
  setPagina: SetPage;
  total: number;
  totalItens: number;
}

export function QuickOrderBar({ setPagina, total, totalItens }: QuickOrderBarProps) {
  if (totalItens <= 0) return null;

  return (
    <button className="quick-order-bar" onClick={() => setPagina("checkout")}>
      <div>
        <strong>{totalItens} itens no pedido</strong>
        <span> Finalizar de forma mais rapida</span>
      </div>
      <div className="quick-order-total">
        <strong>R$ {total.toFixed(2)}</strong>
        <ChevronRight size={18} />
      </div>
    </button>
  );
}
