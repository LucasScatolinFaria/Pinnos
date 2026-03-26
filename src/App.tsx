import { useEffect, useState } from "react";
import { StoreHeader } from "./components/StoreHeader";
import { LoadingScreen } from "./components/LoadingScreen";
import { CheckoutPanel } from "./components/cart/CheckoutPanel";
import { QuickOrderBar } from "./components/cart/QuickOrderBar";
import { FeedbackSection } from "./components/home/FeedbackSection";
import { GallerySection } from "./components/home/GallerySection";
import { HeroSection } from "./components/home/HeroSection";
import { HighlightsSection } from "./components/home/HighlightsSection";
import { MenuSection } from "./components/home/MenuSection";
import { menuItems } from "./data/menuItems";
import type { CartItem, CustomerData, MenuItem, Page, PaymentMethod } from "./types/store";
import "./App.css";

function App() {
  const [carrinho, setCarrinho] = useState<CartItem[]>([]);
  const [pagina, setPagina] = useState<Page>("cardapio");
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pagamento, setPagamento] = useState<PaymentMethod>("pix");
  const [cliente, setCliente] = useState<CustomerData>({
    nome: "",
    telefone: "",
    observacoes: "",
  });

  useEffect(() => {
    const salvos = (JSON.parse(localStorage.getItem("carrinho-pinnos") || "[]") as CartItem[]) || [];
    setCarrinho(salvos);
  }, []);

  useEffect(() => {
    localStorage.setItem("carrinho-pinnos", JSON.stringify(carrinho));
  }, [carrinho]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1600);

    return () => window.clearTimeout(timer);
  }, []);

  function adicionarAoCarrinho(item: MenuItem) {
    setCarrinho((atual) => {
      const customKey = item.customKey || "default";
      const existente = atual.find(
        (produto) => produto.id === item.id && (produto.customKey || "default") === customKey
      );

      if (existente) {
        return atual.map((produto) =>
          produto.id === item.id && (produto.customKey || "default") === customKey
            ? { ...produto, quantity: produto.quantity + 1 }
            : produto
        );
      }

      return [...atual, { ...item, quantity: 1 }];
    });
  }

  function alterarQuantidade(
    id: number,
    operacao: "somar" | "subtrair",
    customKey = "default"
  ) {
    setCarrinho((atual) =>
      atual
        .map((item) =>
          item.id === id && (item.customKey || "default") === customKey
            ? {
                ...item,
                quantity: operacao === "somar" ? item.quantity + 1 : item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removerItem(id: number, customKey = "default") {
    setCarrinho((atual) =>
      atual.filter((item) => !(item.id === id && (item.customKey || "default") === customKey))
    );
  }

  function limparCarrinho() {
    setCarrinho([]);
  }

  function editarItem(item: CartItem) {
    setPagina("cardapio");
    setCategoriaAtiva(item.category);
    setBusca(item.title);
  }

  const categorias: string[] = ["Todos", ...new Set(menuItems.map((item) => item.category))];
  const termo = busca.trim().toLowerCase();

  const itensFiltrados = menuItems.filter((item) => {
    const correspondePagina = pagina === "cardapio";
    const correspondeCategoria =
      categoriaAtiva === "Todos" ? true : item.category === categoriaAtiva;
    const correspondeBusca =
      termo.length === 0
        ? true
        : item.title.toLowerCase().includes(termo) ||
          item.description.toLowerCase().includes(termo);

    return correspondePagina && correspondeCategoria && correspondeBusca;
  });

  const subtotal = carrinho.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const taxaServico = subtotal > 0 ? 6 : 0;
  const total = subtotal + taxaServico;
  const totalItens = carrinho.reduce((acc, item) => acc + item.quantity, 0);

  const pedidoTexto = encodeURIComponent(
    [
      "Ola, quero fazer um pedido no Pinno's Bar Boliche.",
      "",
      ...carrinho.map(
        (item) =>
          `- ${item.quantity}x ${item.title} - R$ ${(item.price * item.quantity).toFixed(2)}`
      ),
      "",
      `Subtotal: R$ ${subtotal.toFixed(2)}`,
      `Taxa de servico: R$ ${taxaServico.toFixed(2)}`,
      `Total: R$ ${total.toFixed(2)}`,
      `Pagamento: ${pagamento.toUpperCase()}`,
      `Nome: ${cliente.nome || "-"}`,
      `Telefone: ${cliente.telefone || "-"}`,
      `Observacoes: ${cliente.observacoes || "-"}`,
    ].join("\n")
  );

  return (
    <div className="store-shell">
      {isLoading && <LoadingScreen />}

      <div className="store-background" />

      <div className="store-frame">
        <StoreHeader
          carrinhoCount={totalItens}
          busca={busca}
          setBusca={setBusca}
          setPagina={setPagina}
        />

        <main className="store-main">
          {pagina === "checkout" ? (
            <CheckoutPanel
              carrinho={carrinho}
              cliente={cliente}
              limparCarrinho={limparCarrinho}
              alterarQuantidade={alterarQuantidade}
              editarItem={editarItem}
              pagamento={pagamento}
              pedidoTexto={pedidoTexto}
              removerItem={removerItem}
              setCliente={setCliente}
              setPagina={setPagina}
              setPagamento={setPagamento}
              subtotal={subtotal}
              taxaServico={taxaServico}
              total={total}
            />
          ) : (
            <>
              <HeroSection setPagina={setPagina} />
              <HighlightsSection />
              <GallerySection />
              <MenuSection
                categorias={categorias}
                categoriaAtiva={categoriaAtiva}
                itensFiltrados={itensFiltrados}
                setCategoriaAtiva={setCategoriaAtiva}
                adicionarAoCarrinho={adicionarAoCarrinho}
                setPagina={setPagina}
              />
              <FeedbackSection />
            </>
          )}
        </main>

        <QuickOrderBar setPagina={setPagina} total={total} totalItens={totalItens} />
      </div>
    </div>
  );
}

export default App;
