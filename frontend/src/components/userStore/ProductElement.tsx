import type { ProductType } from "@/types/shop";
import {
  BottomSheet,
  BottomSheetTrigger,
  BottomSheetContent,
} from "@/components/ui/shop-bottom-sheet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useShopStore } from "@/store/useShopStore";
import { pltoast } from "@/lib/pl-toast";

interface ProductElementProps {
  item: ProductType;
}

const ProductElement = ({ item }: ProductElementProps) => {
  const [quantity, setQuantity] = useState(1);
  const [rentDay, setRentDay] = useState<1|5|7>(1);
  const [isOpen, setIsOpen] = useState(false);
  const { addToCart } = useShopStore();
  let rentalPrice = item.price * quantity * rentDay;
  const handleAddToCart = () => {
    item.type === "rental" ? addToCart(item, quantity, rentDay) : addToCart(item, quantity);
    pltoast.success(`Added to cart!`);
    setTimeout(() => {
      setIsOpen(false);
    }, 400);
  };
  if (!item) return;
  if (item.type === "gear") {
    return (
      <BottomSheet open={isOpen} onOpenChange={setIsOpen}>
        <BottomSheetTrigger>
          <div className="fade-in-up bg-white p-3 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col group transition-transform cursor-pointer active:scale-[0.98]">
            <div className="aspect-square bg-slate-50 dark:bg-black/20 rounded-xl mb-3 overflow-hidden flex items-center justify-center text-4xl text-slate-300 dark:text-slate-600 relative">
              <img
                className="w-full h-full object-cover"
                src={item.image}
                alt={item.name}
              />
            </div>
            <div className="mb-1">
              <span className="">{item.category}</span>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight truncate">
                {item.name}
              </h3>
            </div>
            <div className="mt-auto pt-2 flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  ${item.price}
                </span>
                <span className="text-[10px] font-bold text-green-500">
                  {item.stock} in stock
                </span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                <FontAwesomeIcon icon={["fas", "plus"]} className="text-xs" />
              </div>
            </div>
          </div>
        </BottomSheetTrigger>

        <BottomSheetContent>
          {/* Image */}
          <div className="w-full aspect-video bg-slate-100 dark:bg-slate-800 flex items-center justify-center relative">
            <img src={item.image} className="w-full h-full object-cover" />
          </div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/20 px-2 py-1 rounded">
                {item.type}
              </span>
              <div className="flex items-center gap-1 text-yellow-500 text-sm">
                <FontAwesomeIcon icon={["fas", "star"]} className="text-xs" />
                <span className="font-bold text-slate-900 dark:text-white">
                  {item.rating.toFixed(1)}
                </span>
              </div>
            </div>
            <h2 className="text-2xl font-bold dark:text-white mb-2">
              {item.name}
            </h2>

            <h3 className="text-2xl font-mono font-bold mb-4 dark:text-white">
              ${(item.price * quantity).toFixed(2)}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              {item.desc}
            </p>

            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold text-slate-500 uppercase block mb-3">
                Quantity
              </span>
              <div className="flex items-center gap-4">
                <button
                  className="w-10 h-10 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold text-lg transition-colors active:scale-90 flex items-center justify-center"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  <FontAwesomeIcon
                    icon={["fas", "minus"]}
                    className="text-xs"
                  />
                </button>
                <div className="flex-1 text-center border-2 border-slate-300 dark:border-slate-600 rounded-lg h-10 flex items-center justify-center font-bold text-lg dark:text-white">
                  <span>{quantity}</span>
                </div>
                <button
                  className="w-10 h-10 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold text-lg transition-colors active:scale-90 flex items-center justify-center"
                  onClick={() => setQuantity((prev) => Math.max(1, prev + 1))}
                >
                  <FontAwesomeIcon icon={["fas", "plus"]} className="text-xs" />
                </button>
              </div>
            </div>

            <button
              className="w-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold text-xl py-4 rounded-xl shadow-lg active:scale-95 transition-transform mb-24 flex items-center justify-center"
              onClick={handleAddToCart}
            >
              <span>Add to Cart</span>{" "}
              <FontAwesomeIcon
                icon={["fas", "shopping-bag"]}
                className="ml-2"
              />
            </button>
          </div>
        </BottomSheetContent>
      </BottomSheet>
    );
  } else if (item.type === "card") {
    return (
      <BottomSheet open={isOpen} onOpenChange={setIsOpen}>
        <BottomSheetTrigger>
          <div
            className={`fade-in-up cursor-pointer active:scale-[0.98] group rounded-xl overflow-hidden shadow-sm relative aspect-[1.6/1] p-4 flex flex-col justify-between text-white border border-white/10 ${item.subType === "psn" ? "card-psn" : item.subType === "xbox" ? "card-xbox" : item.subType === "riot" ? "card-riot" : item.subType === "steam" ? "card-steam" : "card-gift"}`}
          >
            <div className="flex justify-between items-start">
              {item.subType === "psn" && (
                <FontAwesomeIcon
                  icon={["fab", "playstation"]}
                  size="xl"
                  className="opacity-80"
                />
              )}
              {item.subType === "xbox" && (
                <FontAwesomeIcon
                  icon={["fab", "xbox"]}
                  size="xl"
                  className="opacity-80"
                />
              )}
              {item.subType === "riot" && (
                <FontAwesomeIcon
                  icon={["fas", "gamepad"]}
                  size="xl"
                  className="opacity-80"
                />
              )}
              {item.subType === "gift" && (
                <FontAwesomeIcon
                  icon={["fas", "gift"]}
                  size="xl"
                  className="opacity-80"
                />
              )}
              {item.subType === "steam" && (
                <FontAwesomeIcon
                  icon={["fab", "steam"]}
                  size="xl"
                  className="opacity-80"
                />
              )}
              <span className="font-mono font-bold text-lg">${item.price}</span>
            </div>
            <div>
              <p className="font-bold text-sm opacity-90">{item.name}</p>
              <p className="text-[10px] opacity-70">Digital Card</p>
              <p></p>
            </div>
          </div>
        </BottomSheetTrigger>

        <BottomSheetContent>
          {/* Image */}
          <div className="w-full aspect-video bg-slate-100 dark:bg-slate-800 flex items-center justify-center relative">
            <div
              className={`w-3/4 aspect-[1.6/1] rounded-xl ${item.subType === "psn" ? "card-psn" : item.subType === "xbox" ? "card-xbox" : item.subType === "riot" ? "card-riot" : item.subType === "steam" ? "card-steam" : "card-gift"} flex items-center justify-center shadow-lg`}
            >
              {item.subType === "psn" && (
                <FontAwesomeIcon icon={["fab", "playstation"]} size="3x" />
              )}
              {item.subType === "xbox" && (
                <FontAwesomeIcon icon={["fab", "xbox"]} size="3x" />
              )}
              {item.subType === "riot" && (
                <FontAwesomeIcon icon={["fas", "gamepad"]} size="3x" />
              )}
              {item.subType === "gift" && (
                <FontAwesomeIcon icon={["fas", "gift"]} size="3x" />
              )}
              {item.subType === "steam" && (
                <FontAwesomeIcon icon={["fab", "steam"]} size="3x" />
              )}
            </div>
          </div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/20 px-2 py-1 rounded">
                {item.type}
              </span>
              <div className="flex items-center gap-1 text-yellow-500 text-sm">
                <FontAwesomeIcon icon={["fas", "star"]} className="text-xs" />
                <span className="font-bold text-slate-900 dark:text-white">
                  {item.rating.toFixed(1)}
                </span>
              </div>
            </div>
            <h2 className="text-2xl font-bold dark:text-white mb-2">
              {item.name}
            </h2>

            <h3 className="text-2xl font-mono font-bold mb-4 dark:text-white">
              ${(item.price * quantity).toFixed(2)}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              {item.desc}
            </p>

            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold text-slate-500 uppercase block mb-3">
                Quantity
              </span>
              <div className="flex items-center gap-4">
                <button
                  className="w-10 h-10 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold text-lg transition-colors active:scale-90 flex items-center justify-center"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  <FontAwesomeIcon
                    icon={["fas", "minus"]}
                    className="text-xs"
                  />
                </button>
                <div className="flex-1 text-center border-2 border-slate-300 dark:border-slate-600 rounded-lg h-10 flex items-center justify-center font-bold text-lg dark:text-white">
                  <span>{quantity}</span>
                </div>
                <button
                  className="w-10 h-10 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold text-lg transition-colors active:scale-90 flex items-center justify-center"
                  onClick={() => setQuantity((prev) => Math.max(1, prev + 1))}
                >
                  <FontAwesomeIcon icon={["fas", "plus"]} className="text-xs" />
                </button>
              </div>
            </div>

            <button
              className="w-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold text-xl py-4 rounded-xl shadow-lg active:scale-95 transition-transform mb-24 flex items-center justify-center"
              onClick={handleAddToCart}
            >
              <span>Add to Cart</span>{" "}
              <FontAwesomeIcon
                icon={["fas", "shopping-bag"]}
                className="ml-2"
              />
            </button>
          </div>
        </BottomSheetContent>
      </BottomSheet>
    );
  } else {
    return (
      <BottomSheet open={isOpen} onOpenChange={setIsOpen}>
        <BottomSheetTrigger>
          <div className="fade-in-up bg-white p-3 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col group transition-transform cursor-pointer active:scale-[0.98]">
            <div className="aspect-square bg-slate-50 dark:bg-black/20 rounded-xl mb-3 overflow-hidden flex items-center justify-center text-4xl text-slate-300 dark:text-slate-600 relative">
              <img
                className="w-full h-full object-cover"
                src={item.image}
                alt={item.name}
              />
            </div>
            <div className="mb-1">
              <span className="">{item.category}</span>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight truncate">
                {item.name}
              </h3>
            </div>
            <div className="mt-auto pt-2 flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  ${item.price}
                  <span className="text-xs font-sans font-normal text-slate-400">
                    /day
                  </span>
                </span>
                <span className="text-[10px] font-bold text-green-500">
                  {item.stock} in stock
                </span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                <FontAwesomeIcon icon={["fas", "plus"]} className="text-xs" />
              </div>
            </div>
          </div>
        </BottomSheetTrigger>

        <BottomSheetContent>
          {/* Image */}
          <div className="w-full aspect-video bg-slate-100 dark:bg-slate-800 flex items-center justify-center relative">
            <img src={item.image} className="w-full h-full object-cover" />
          </div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/20 px-2 py-1 rounded">
                {item.type}
              </span>
              <div className="flex items-center gap-1 text-yellow-500 text-sm">
                <FontAwesomeIcon icon={["fas", "star"]} className="text-xs" />
                <span className="font-bold text-slate-900 dark:text-white">
                  {item.rating.toFixed(1)}
                </span>
              </div>
            </div>
            <h2 className="text-2xl font-bold dark:text-white mb-2">
              {item.name}
            </h2>

            <h3 className="text-2xl font-mono font-bold mb-4 dark:text-white">
              ${item.price.toFixed(2)}<span className="text-sm font-sans font-normal text-slate-400">/day</span>
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              {item.desc}
            </p>

            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold text-slate-500 uppercase block mb-3">
                rent duration
              </span>
              <div className="flex items-center justify-center gap-4 w-full">
                {[1, 5, 7].map((day) => (
                  <button
                    key={day}
                    className={`px-4 py-2 active:scale-90 flex-1 rounded-lg border-2 font-bold text-sm transition-colors ${rentDay === day ? "border-rose-500 text-rose-500" : "border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"}`}
                    onClick={() => setRentDay(day as 1|5|7)}
                  >
                    {day} days
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold text-slate-500 uppercase block mb-3">
                Quantity
              </span>
              <div className="flex items-center justify-center gap-4">
                <button
                  className="w-10 h-10 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold text-lg transition-colors active:scale-90 flex items-center justify-center"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  <FontAwesomeIcon
                    icon={["fas", "minus"]}
                    className="text-xs"
                  />
                </button>
                <div className="flex-1 text-center border-2 border-slate-300 dark:border-slate-600 rounded-lg h-10 flex items-center justify-center font-bold text-lg dark:text-white">
                  <span>{quantity}</span>
                </div>
                <button
                  className="w-10 h-10 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white font-bold text-lg transition-colors active:scale-90 flex items-center justify-center"
                  onClick={() => setQuantity((prev) => Math.max(1, prev + 1))}
                >
                  <FontAwesomeIcon icon={["fas", "plus"]} className="text-xs" />
                </button>
              </div>
            </div>

            <button
              className="w-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold text-xl py-4 rounded-xl shadow-lg active:scale-95 transition-transform mb-24 flex items-center justify-center"
              onClick={handleAddToCart}
            >
              Rent for {`$${rentalPrice.toFixed(2)} `} <span className="text-sm font-sans font-normal"> ({rentDay} days)</span>
            </button>
          </div>
        </BottomSheetContent>
      </BottomSheet>
    );
  }
};

export default ProductElement;
