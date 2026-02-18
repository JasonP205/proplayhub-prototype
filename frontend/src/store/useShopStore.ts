import { create } from "zustand";
import type { ShopState } from "@/types/shop";
import { persist } from "zustand/middleware";
import { shopItems } from "@/data/ShopItems";

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      products: shopItems,
      carts: [
        {
          product: {
            id: "11",
            name: "Riot Points 2500",
            category: "Riot Games",
            type: "card",
            subType: "riot",
            price: 25,
            stock: 100,
            rating: 4.9,
            image:
              "https://www.riotgames.com/darkroom/original/8c19b2c3fa7b12e6ba560cdbc7e48c91:21f3b3574e0d8b34d6df04867a2e23ec/riot-games-logo-v.png",
            img: "https://www.riotgames.com/darkroom/original/8c19b2c3fa7b12e6ba560cdbc7e48c91:21f3b3574e0d8b34d6df04867a2e23ec/riot-games-logo-v.png",
            desc: "Points for League of Legends or Valorant. Purchase skins, champions, and cosmetics.",
          },
          quantity: 2,
        },
      ],
      addToCart: (product, quantity = 1, rentDay) => {
        set((state) => {
          const existingItem = state.carts.find(
            (item) => item.product.id === product.id && item.rentDay === rentDay,
          );
          if (existingItem) {
            return {
              carts: state.carts.map((item) =>
                item.product.id === product.id && item.rentDay === rentDay
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          } else {
            return {
              carts: [...state.carts, { product, quantity, rentDay }],
            };
          }
        });
      },
      removeFromCart: (productId) => {
        set((state) => ({
          carts: state.carts.filter((item) => item.product.id !== productId),
        }));
      },
      updateCartQuantity: (productId, action) => {
        set((state) => ({
          carts: state.carts.map((item) =>
            item.product.id === productId
              ? {
                  ...item,
                  quantity:
                    action === "inc"
                      ? item.quantity + 1
                      : Math.max(item.quantity - 1, 1),
                }
              : item,
          ),
        }));
      },
      clearCart: () => {
        set({ carts: [] });
      },
    }),
    {
      name: "shop-storage",
    },
  ),
);
