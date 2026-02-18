import Header from "@/components/systems/Header";
import Container from "@/components/systems/Container";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Input from "@/components/ui/input";
import { useState, useMemo } from "react";
import SaleBanner from "@/components/userStore/SaleBanner";
import { useShopStore } from "@/store/useShopStore";
import Cart from "@/components/userStore/Cart";
import ProductElement from "@/components/userStore/ProductElement";

const UserStorePage = () => {
  // Variables
  const getSaleByTime = (): number => {
    const now = Date.now(); // milliseconds
    const threeMinutes = 3 * 60 * 1000;
    const index = Math.floor(now / threeMinutes) % 4;
    return index + 1; // 1 → 4
  };
  const selectedSale = getSaleByTime();
  const [search, setSearch] = useState("");
  const filterOptions = [
    { label: "All", value: "all" },
    { label: "Rental", value: "rental" },
    { label: "Gear", value: "gear" },
    { label: "Digital Cards", value: "card" },
  ];
  const { products, carts } = useShopStore();

  // State

  const [activeFilter, setActiveFilter] = useState<string>("all");

  // Filtered products based on search and filter
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search filter
      const searchLower = search.toLowerCase().trim();
      const matchesSearch =
        searchLower === "" ||
        p.name.toLowerCase().includes(searchLower) ||
        p.category?.toLowerCase().includes(searchLower) ||
        p.subType?.toLowerCase().includes(searchLower);

      // Type filter
      const matchesFilter = activeFilter === "all" || p.type === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [products, search, activeFilter]);
  let totalItems = 0;
  totalItems = carts.reduce((sum, item) => sum + item.quantity, 0);

  // Function

  return (
    <Container>
      <Header className="flex-col gap-0">
        <div className="flex items-center justify-between mb-4 w-full">
          <h1 className="text-md font-bold uppercase tracking-wider">store</h1>
          <button className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center relative">
            <Cart />
            {totalItems > 0 && (
              <div className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center ring-3 ring-slate-50 dark:ring-slate-800">
                {totalItems}
              </div>
            )}
          </button>
        </div>
        <Input
          value={search}
          onChange={setSearch}
          placeholder="Search gear, games, cards..."
          showSearchIcon
          className="bg-slate-50/50 dark:bg-slate-950/50"
        />
      </Header>
      <div className="w-full h-32" />

      <SaleBanner options={selectedSale} />
      <div className="sticky top-31.75 z-10 bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-md py-2 border-b border-transparent dark:border-slate-700 gap-1 flex items-center justify-around scrollbar-hide">
        {filterOptions.map((option) => (
          <button
            onClick={() => setActiveFilter(option.value)}
            key={option.value}
            className={`px-5 py-2 rounded-full text-sm font-bold border whitespace-nowrap transition-all duration-300 ${activeFilter === option.value ? "bg-slate-950 dark:bg-white border-slate-950 dark:border-white text-white dark:text-slate-950" : "bg-white dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700 dark:text-slate-500"}`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <div className="p-4 pb-32 grid grid-cols-2 gap-4">
          {/* {gearProducts.map((p) => (
            <div className="fade-in-up bg-white p-3 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col group transition-transform cursor-pointer active:scale-[0.98]">
              <div className="aspect-square bg-slate-50 dark:bg-black/20 rounded-xl mb-3 overflow-hidden flex items-center justify-center text-4xl text-slate-300 dark:text-slate-600 relative">
                <img
                  className="w-full h-full object-cover"
                  src={p.image}
                  alt={p.name}
                />
              </div>
              <div className="mb-1">
                <span className="">{p.category}</span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight truncate">
                  {p.name}
                </h3>
              </div>
              <div className="mt-auto pt-2 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    ${p.price}
                  </span>
                  <span className="text-[10px] font-bold text-green-500">
                    {p.stock} in stock
                  </span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                  <FontAwesomeIcon icon={["fas", "plus"]} className="text-xs" />
                </div>
              </div>
            </div>
          ))}
          {cardProducts.map((p) => (
            <div className={`fade-in-up cursor-pointer active:scale-[0.98] group rounded-xl overflow-hidden shadow-sm relative aspect-[1.6/1] p-4 flex flex-col justify-between text-white border border-white/10 ${p.subType === "psn" ? "card-psn" : p.subType === "xbox" ? "card-xbox" : p.subType === "riot" ? "card-riot" : p.subType === "steam" ? "card-steam" : ""}`}>
              <div className="flex justify-between items-start">
                {p.subType === "psn" && (
                  <FontAwesomeIcon
                    icon={["fab", "playstation"]}
                    size="xl"
                    className="opacity-80"
                  />
                )}
                {p.subType === "xbox" && (
                  <FontAwesomeIcon
                    icon={["fab", "xbox"]}
                    size="xl"
                    className="opacity-80"
                  />
                )}
                {p.subType === "riot" && (
                  <FontAwesomeIcon
                    icon={["fas", "gamepad"]}
                    size="xl"
                    className="opacity-80"
                  />
                )}
                {p.subType === "gift" && (
                  <FontAwesomeIcon
                    icon={["fas", "gift"]}
                    size="xl"
                    className="opacity-80"
                  />
                )}
                {p.subType === "steam" && (
                  <FontAwesomeIcon
                    icon={["fab", "steam"]}
                    size="xl"
                    className="opacity-80"
                  />
                )}
                <span className="font-mono font-bold text-lg">${p.price}</span>
              </div>
              <div>
                <p className="font-bold text-sm opacity-90">{p.name}</p>
                <p className="text-[10px] opacity-70">Digital Card</p>
                <p></p>
              </div>
            </div>
          ))}
          {rentalProducts.map((p) => (
            <div className="fade-in-up bg-white p-3 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col group transition-transform cursor-pointer active:scale-[0.98]">
              <div className="aspect-square bg-slate-50 dark:bg-black/20 rounded-xl mb-3 overflow-hidden flex items-center justify-center text-4xl text-slate-300 dark:text-slate-600 relative">
                <img
                  className="w-full h-full object-cover"
                  src={p.image}
                  alt={p.name}
                />
              </div>
              <div className="mb-1">
                <span className="">{p.category}</span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight truncate">
                  {p.name}
                </h3>
              </div>
              <div className="mt-auto pt-2 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    ${p.price}
                    <span className="text-xs font-sans font-normal text-slate-400">
                      /day
                    </span>
                  </span>
                  <span className="text-[10px] font-bold text-green-500">
                    {p.stock} in stock
                  </span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                  <FontAwesomeIcon icon={["fas", "plus"]} className="text-xs" />
                </div>
              </div>
            </div>
          ))} */}
          {filteredProducts.map((p) => (
            <ProductElement key={p.id} item={p} />
          ))}
        </div>
      </div>
    </Container>
  );
};

export default UserStorePage;
