export interface ProductType {
  id: string;
  name: string;
  category: string;
  type: "gear" | "card" | "rental";
  subType?: "steam" | "psn" | "xbox" | "riot" | "nintendo" | "gift" | "";
  price: number;
  stock: number;
  rating: number;
  image: string;
  img: string;
  desc: string;
}


export interface ShopState {
  products: ProductType[];
  carts: {
    product: ProductType;
    quantity: number;
    rentDay?: number;
  }[];
  addToCart: (product: ProductType, quantity?: number, rentDay?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, action: "inc" | "dec") => void;
  clearCart: () => void;
}