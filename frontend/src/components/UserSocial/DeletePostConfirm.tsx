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
import { useSocialPageStore } from "@/store/useSocialPageStore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

interface DeletePostConfirmProps {
  postId: string;
}

const DeletePostConfirm = ({ postId }: DeletePostConfirmProps) => {
  const { deletePost } = useSocialPageStore();
  const [open, setOpen] = useState(false);
  const handleDeletePost = () => {
    if (!postId) return;
    deletePost(postId);
    pltoast.success("Deleted successfully.");
    setTimeout(() => {
      setOpen(false);
    }, 1000);
  };
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        asChild
        className="w-full text-left p-3 text-rose-500 font-medium flex items-center gap-2"
      >
        <div>
          <FontAwesomeIcon icon={["fas", "trash"]} className="mr-2" />
          <span className=" font-medium">Delete</span>
        </div>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <FontAwesomeIcon
              icon={["fas", "question"]}
              className="text-rose-600"
            />
          </div>
          <AlertDialogTitle className="font-extrabold">
            Confirmation
          </AlertDialogTitle>
          <AlertDialogDescription className="text-slate-900/50 dark:text-slate-100/50">
            Are you sure you want to delete this post.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex flex-row gap-2 w-full justify-center">
          <AlertDialogCancel className="flex-1 py-2.5 rounded-md font-extrabold text-sm bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="flex-1 py-2.5 rounded-md font-extrabold text-sm bg-rose-500 text-white shadow-lg shadow-rose-500/30 hover:bg-rose-600 transition-colors"
            onClick={handleDeletePost}
          >
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeletePostConfirm;
