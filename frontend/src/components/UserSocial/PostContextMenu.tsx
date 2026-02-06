import type { Post } from "@/types/handlePost";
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
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSocialPageStore } from "@/store/useSocialPageStore";
import { pltoast } from "@/lib/pl-toast";
import { useAuthStore } from "@/store/useAuthStore";
import DeletePostConfirm from "./DeletePostConfirm";

interface PostContextMenuProps {
  post: Post;
}
const PostContextMenu = ({ post }: PostContextMenuProps) => {
  const { reportPost } = useSocialPageStore();
  const [isOpen, setIsOpen] = useState(false);
  const { role } = useAuthStore();
  const isOwn = useAuthStore().loggedInUser?.id === post.author.id;
  const report = () => {
    reportPost(post.id);
    pltoast.success("Reported successfully.");
    console.log("Reported post ID:", post.id);
    setTimeout(() => {
      setIsOpen(false);
    }, 1500);
  };
  const sharePost = () => {
    pltoast.success("Copied to clipboard.");
    navigator.clipboard.writeText(
      `This prototype is created by Phan Hoang Phuc. Design by Le Gia Huy. A product of COMP1807 - Scrum & Agile Development course.`,
    );
    setTimeout(() => {
      setIsOpen(false);
    }, 1000);
  };
  return (
    <>
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger asChild>
          <button type="button" onClick={() => setIsOpen(true)}>
            <FontAwesomeIcon className="text-slate-900 dark:text-slate-300" icon={["fas", "ellipsis-h"]} size={"lg"} />
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className="sr-only">
            <DrawerTitle>Post Options</DrawerTitle>
            <DrawerDescription></DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col pt-4 px-4">
            {!isOwn && (
              <button
                onClick={report}
                className="w-full text-left p-3 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2"
              >
                <FontAwesomeIcon icon={["fas", "flag"]} className="mr-2" />
                <span className=" font-medium">Report</span>
              </button>
            )}
            <button
              onClick={sharePost}
              className="w-full text-left p-3 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2"
            >
              <FontAwesomeIcon icon={["fas", "link"]} className="mr-2" />
              <span className=" font-medium">Copy Link</span>
            </button>
            {(isOwn || role === "csr") && (
              <DeletePostConfirm postId={post.id} />
            )}
          </div>
          <DrawerFooter className="pb-4 px-4 pt-0">
            <DrawerClose className="w-full p-3 text-center text-gray-500 font-semibold">
              Cancel
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default PostContextMenu;
