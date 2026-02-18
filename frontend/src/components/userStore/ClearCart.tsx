import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { pltoast } from "@/lib/pl-toast";
import { cn } from "@/lib/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useShopStore } from "@/store/useShopStore";
import { Button } from "../ui/button";

const ClearCart = () => {
    const { clearCart } = useShopStore();
     const [open, setOpen] = useState(false);
     const handleClearCart = () => {
       clearCart();
       pltoast.success("Cart cleared");
       setOpen(false);
     };
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        className={cn("text-xs text-rose-500 font-bold uppercase")}
      >
        clear
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader className="flex flex-col justify-start">
          <AlertDialogTitle className="text-lg font-bold dark:text-white self-start">
            Confirm Action
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm text-slate-500 dark:text-slate-400 self-start">
            Are you sure you want to clear the cart?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex flex-row gap-2 w-full justify-center">
          <Button
            variant="ghost"
            className="flex-1 py-5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 font-bold text-base"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button className="flex-1 py-5 rounded-xl bg-rose-500 text-white shadow-lg shadow-rose-500/30 hover:bg-rose-600 transition-colors font-bold text-base" onClick={handleClearCart}>
            Confirm
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ClearCart;
