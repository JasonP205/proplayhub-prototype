import {
  BottomSheet,
  BottomSheetTrigger,
  BottomSheetContent,
} from "@/components/ui/shop-bottom-sheet";

import Container from "@/components/systems/Container";

const UserHistoryPage = () => {
  return (
    <Container>
      <BottomSheet>
        <BottomSheetTrigger>
          <button className="px-6 py-3 bg-black text-white rounded-xl">
            Open Product
          </button>
        </BottomSheetTrigger>

        <BottomSheetContent>
          {/* Image */}
          <div className="w-full aspect-[4/3] bg-slate-100 dark:bg-slate-800 flex items-center justify-center relative">
            <img
              src="https://images.unsplash.com/photo-1595225476474-87563907a212"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6">
            <h2 className="text-2xl font-bold dark:text-white mb-2">
              Razer Huntsman Mini
            </h2>

            <h3 className="text-2xl font-mono font-bold mb-4 dark:text-white">
              $119.00
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              60% compact gaming keyboard with Razer Optical Switches.
            </p>

            <button className="w-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform mb-24">
              Add to Cart
            </button>
          </div>
        </BottomSheetContent>
      </BottomSheet>
    </Container>
  );
};

export default UserHistoryPage;
