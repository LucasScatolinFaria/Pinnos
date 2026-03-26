import type { Dispatch, SetStateAction } from "react";

export type Page = "cardapio" | "checkout";
export type PaymentMethod = "pix" | "cartao" | "dinheiro";

export interface CustomerData {
  nome: string;
  telefone: string;
  observacoes: string;
}

export interface MenuOption {
  id: string;
  label: string;
  price: number;
}

export interface MenuOptionGroup {
  id: string;
  title: string;
  subtitle: string;
  selectionType: "single" | "multi";
  options: MenuOption[];
}

export interface LaneInfo {
  title: string;
  description: string;
  notes: string[];
}

export interface MenuItem {
  id: number;
  title: string;
  category: string;
  price: number;
  oldPrice: number;
  rating: string;
  tag: string;
  description: string;
  prepTime: string;
  accent: string;
  image: string;
  imagePosition: string;
  modalType?: "burger" | "bowling" | "food";
  optionGroups?: MenuOptionGroup[];
  laneInfo?: LaneInfo;
  customKey?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
  customKey?: string;
  noteSummary?: string;
}

export type SetPage = Dispatch<SetStateAction<Page>>;
export type SetCustomerData = Dispatch<SetStateAction<CustomerData>>;
