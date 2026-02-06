import Lottie from "lottie-react";
import noCommentIcon from "@/data/animated/nocomment.json";
import type { Post } from "@/types/handlePost";
import UserAvatar from "@/components/GeneralComp/UserAvatar";
import { useAuthStore } from "@/store/useAuthStore";
import {useState} from "react";
import {pltoast} from "@/lib/pl-toast";
import { useSocialPageStore } from "@/store/useSocialPageStore";

interface CommentSectionsProps {
  post: Post;
}

const CommentSections = ({ post }: CommentSectionsProps) => {
  const { loggedInUser: user } = useAuthStore();
  const [commentText, setCommentText] = useState("");
  const {commentOnPost} = useSocialPageStore();
  const handleComment = () => {
    if (commentText.trim() === "") {
        pltoast.error("Comment cannot be empty.");
        return;
    }
    commentOnPost(post.id, 
      { userId: user!.id, content: commentText.trim() },
      { id: user!.id, displayName: user!.displayName, avatarUrl: user!.avatarUrl }
    );
    setCommentText("");
  }
  return (
    <div className="mt-3 pt-2">
      <div className="bg-gray-50 dark:bg-slate-800/50 rounded-md p-3">
        {post.comments && post.comments.length > 0 ? (
          <div data-slot="comment-list">
            {post.comments?.map((comment) => (
              <div key={comment.id} className="flex gap-2 text-sm mb-2 items-start bg-slate-200/50 dark:bg-slate-800/50 p-2 rounded-md">
                <span className="font-bold text-xs cursor-pointer hover:underline text-rose-500 min-w-15">
                  {comment.author.displayName}
                </span>
                <span className="text-gray-600 dark:text-gray-300 flex-1">
                  {comment.content}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 text-sm justify-center items-center flex flex-col gap-2">
            <Lottie
              animationData={noCommentIcon}
              style={{ width: 120, height: 120 }}
              loop={true}
            />
            <p>No comments yet. Be the first to comment!</p>
          </div>
        )}
        <div className="flex gap-2 items-center mt-2">
          <UserAvatar type="ex-small" style="circle" user={user!} />
          <input
            className="w-full mt-1 p-1 bg-gray-50 dark:bg-slate-800 rounded-md border border-gray-200 dark:border-gray-700 focus:border-rose-500 focus:outline-none transition-smooth duration-300"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button onClick={handleComment} className="text-rose-500 text-xs font-bold uppercase">
            POST
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentSections;
