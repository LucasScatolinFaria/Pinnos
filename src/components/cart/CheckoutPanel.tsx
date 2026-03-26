import type { Dispatch, SetStateAction } from "react";
import type {
  CartItem,
  CustomerData,
  PaymentMethod,
  SetCustomerData,
  SetPage,
} from "../../types/store";

interface CheckoutPanelProps {
  carrinho: CartItem[];
  cliente: CustomerData;
  limparCarrinho: () => void;
  alterarQuantidade: (id: number, operacao: "somar" | "subtrair", customKey?: string) => void;
  editarItem: (item: CartItem) => void;
  pagamento: PaymentMethod;
  pedidoTexto: string;
  removerItem: (id: number, customKey?: string) => void;
  setCliente: SetCustomerData;
  setPagina: SetPage;
  setPagamento: Dispatch<SetStateAction<PaymentMethod>>;
  subtotal: number;
  taxaServico: number;
  total: number;
}

export function CheckoutPanel({
  carrinho,
  cliente,
  limparCarrinho,
  alterarQuantidade,
  editarItem,
  pagamento,
  pedidoTexto,
  removerItem,
  setCliente,
  setPagina,
  setPagamento,
  subtotal,
  taxaServico,
  total,
}: CheckoutPanelProps) {
  return (
    <section className="checkout-panel reveal-up">
      <div className="checkout-top">
        <div>
          <p className="eyebrow">Finalizar pedido</p>
          <h2>Seu carrinho</h2>
        </div>
        <button className="secondary-cta" onClick={() => setPagina("cardapio")}>
          Voltar ao cardapio
        </button>
      </div>

      <div className="checkout-grid">
        <div className="checkout-block">
          <div className="bag-header">
            {carrinho.length > 0 ? (
              <button className="clear-cart-button" onClick={limparCarrinho}>
                Limpar
              </button>
            ) : null}
          </div>

          {carrinho.length === 0 ? (
            <div className="empty-state">
              <h3>Seu carrinho esta vazio</h3>
              <p>Adicione itens do cardapio para montar o pedido.</p>
            </div>
          ) : (
            <div className="checkout-items">
              {carrinho.map((item) => (
                <div key={`${item.id}-${item.customKey || "default"}`} className="checkout-item bag-item">
                  <div className="bag-item-copy">
                    <strong>
                      {item.quantity}x {item.title}
                    </strong>
                    <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                    <div className="bag-item-links">
                      <button onClick={() => editarItem(item)}>Editar</button>
                      <button onClick={() => removerItem(item.id, item.customKey || "default")}>
                        Remover
                      </button>
                    </div>
                  </div>

                  <div className="bag-item-side">
                    <img className="bag-item-thumb" src={item.image} alt={item.title} />
                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          alterarQuantidade(item.id, "subtrair", item.customKey || "default")
                        }
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          alterarQuantidade(item.id, "somar", item.customKey || "default")
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="checkout-block">
          <h3>Dados para contato</h3>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Nome completo"
              value={cliente.nome}
              onChange={(event) => setCliente((atual) => ({ ...atual, nome: event.target.value }))}
            />
            <input
              type="text"
              placeholder="Telefone / WhatsApp"
              value={cliente.telefone}
              onChange={(event) =>
                setCliente((atual) => ({ ...atual, telefone: event.target.value }))
              }
            />
            <textarea
              placeholder="Observacoes, ponto da carne ou detalhes do pedido"
              value={cliente.observacoes}
              onChange={(event) =>
                setCliente((atual) => ({ ...atual, observacoes: event.target.value }))
              }
            />
          </div>

          <h3>Forma de pagamento</h3>
          <div className="payment-options">
            <button
              className={pagamento === "pix" ? "payment-option active" : "payment-option"}
              onClick={() => setPagamento("pix")}
            >
              PIX
            </button>
            <button
              className={pagamento === "cartao" ? "payment-option active" : "payment-option"}
              onClick={() => setPagamento("cartao")}
            >
              Cartao
            </button>
            <button
              className={pagamento === "dinheiro" ? "payment-option active" : "payment-option"}
              onClick={() => setPagamento("dinheiro")}
            >
              Dinheiro
            </button>
          </div>

          <div className="checkout-summary">
            <div>
              <span>Subtotal</span>
              <strong>R$ {subtotal.toFixed(2)}</strong>
            </div>
            <div>
              <span>Taxa de servico</span>
              <strong>R$ {taxaServico.toFixed(2)}</strong>
            </div>
            <div className="checkout-total">
              <span>Total</span>
              <strong>R$ {total.toFixed(2)}</strong>
            </div>
          </div>

          <a
            className={carrinho.length === 0 ? "finish-order disabled" : "finish-order"}
            href={carrinho.length === 0 ? undefined : `https://wa.me/5500000000000?text=${pedidoTexto}`}
            target="_blank"
            rel="noreferrer"
          >
            Finalizar
          </a>
        </div>
      </div>
    </section>
  );
}
