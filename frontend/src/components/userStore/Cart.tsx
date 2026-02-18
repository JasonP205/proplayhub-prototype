import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { cn } from "@/lib/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useShopStore } from "@/store/useShopStore";
import { useState } from "react";
import { Button } from "../ui/button";
import ClearCart from "./ClearCart";

interface CartProps {
  className?: string;
}

const Cart = ({ className }: CartProps) => {
  const { carts, updateCartQuantity, removeFromCart, clearCart } =
    useShopStore();
  const [isOpen, setIsOpen] = useState(false);
  
  // Calculate item price based on type (rental includes rentDay)
  const getItemPrice = (item: typeof carts[0]) => {
    const basePrice = item?.product?.price ?? 0;
    const quantity = item?.quantity ?? 1;
    if (item?.product?.type === "rental" && item?.rentDay) {
      return basePrice * quantity * item.rentDay;
    }
    return basePrice * quantity;
  };
  
  const totalPrice = carts.reduce((sum, item) => sum + getItemPrice(item), 0);

  return (
    <div className={cn("relative", className)}>
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger asChild>
          <FontAwesomeIcon
            icon={["fas", "cart-shopping"]}
            className="text-slate-600 dark:text-slate-300"
          />
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className="border-b border-slate-200 dark:border-slate-700">
            <div className="flex flex-row justify-between items-center">
              <div>
                <DrawerTitle className="text-xl font-bold dark:text-white">
                  Your Cart
                </DrawerTitle>
                <DrawerDescription hidden></DrawerDescription>
              </div>
              <ClearCart />
            </div>
          </DrawerHeader>
          <div className="p-6 overflow-y-auto scrollbar-hide flex-1 space-y-4 min-h-94">
            {carts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-slate-400">
                <FontAwesomeIcon icon={["fas", "shopping-basket"]} size="3x" />
                <p className="text-sm">Cart is empty</p>
              </div>
            ) : (
              carts.map((item, index) => (
                <div
                  key={item.product + "-" + index}
                  className="flex justify-between items-center bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700"
                >
                  <div>
                    <div className="font-bold text-sm dark:text-white">
                      {item.product?.name}
                    </div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">
                      {item.product?.type}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold dark:text-white">
                      ${getItemPrice(item)}
                      {item.product?.type === "rental" && item.rentDay && (
                        <span className="text-xs font-sans font-normal text-slate-400 ml-1">
                          ({item.rentDay} days)
                        </span>
                      )}
                    </p>
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-center mt-1 w-max">
                      <button
                        onClick={() => {
                          updateCartQuantity(item.product.id, "dec");
                        }}
                        className="px-2 py-1 text-xs border-r border-slate-200 dark:border-slate-700 font-bold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                      >
                        <FontAwesomeIcon
                          icon={["fas", "minus"]}
                          className="text-xs"
                        />
                      </button>
                      <span className="px-2 py-1 text-xs font-bold text-slate-700 dark:text-slate-300 min-w-10 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => {
                          updateCartQuantity(item.product.id, "inc");
                        }}
                        className="px-2 py-1 text-xs border-l border-slate-200 dark:border-slate-700 font-bold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                      >
                        <FontAwesomeIcon
                          icon={["fas", "plus"]}
                          className="text-xs"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <DrawerFooter className="flex flex-col space-y-4 px-8 border-t border-slate-200 dark:border-slate-700 pb-10">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-bold">Total</span>
              <span className="text-2xl font-mono font-bold dark:text-white">
                ${totalPrice}
              </span>
            </div>
            <Button className="w-full bg-rose-500 text-white font-bold py-7 rounded-xl shadow-glow active:scale-95 transition-transform text-lg uppercase">
              Checkout now
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default Cart;
