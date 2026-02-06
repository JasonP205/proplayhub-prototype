import type { Post } from "@/types/handlePost";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuthStore } from "@/store/useAuthStore";
import UserAvatar from "@/components/GeneralComp/UserAvatar";
import { useSocialPageStore } from "@/store/useSocialPageStore";
import CommentSections from "./CommentSections";
import PostContextMenu from "./PostContextMenu";

interface PostElementProps {
  post: Post;
}

const PostElement = ({ post }: PostElementProps) => {
  const { openedCommentSection, setOpenedCommentSection } = useSocialPageStore();
  const { loggedInUser: user } = useAuthStore();
  const isLikedByUser = post.likes?.some((like) => like.userId === user?.id);
  const commentedCount = post.comments?.length || 0;
  const likedCount = post.likes?.length || 0;
  const totalLikes = likedCount + 12345;
  const { likePost, unLikePost } = useSocialPageStore();
  const handleLike = () => {
    if (isLikedByUser) {
      unLikePost(post.id);
    } else {
      likePost(post.id);
    }
  };
  return (
    <div className="bg-white dark:bg-slate-900 p-4 fade-in-up border-b border-gray-100 dark:border-slate-800 mb-2 shadow-sm">
      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-3">
          <UserAvatar type="small" style="circle" user={post.author} />
          <div>
            <div className="flex items-center">
              <h3 className="font-bold text-sm hover:underline cursor-pointer">
                ProPlay Shop
              </h3>
            </div>
            <p className="text-xs text-gray-400">Sponsored</p>
          </div>
        </div>
        <PostContextMenu post={post} />
      </div>
      <p className="text-sm leading-relaxed whitespace-pre-line">
        {post.content}
      </p>
      {post.sponsoredElement && (
        <div
          dangerouslySetInnerHTML={{ __html: post.sponsoredElement || "" }}
        />
      )}
      <div className="w-full border-b border-slate-100 dark:border-slate-800 my-4 bg-slate-100 dark:bg-slate-800"></div>
      <div className="flex gap-3">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 text-sm text-gray-500 transition-colors ${isLikedByUser ? "text-rose-500" : ""} font-semibold`}
        >
          {isLikedByUser ? (
            <FontAwesomeIcon icon={["fas", "heart"]} size={"lg"} />
          ) : (
            <FontAwesomeIcon icon={["far", "heart"]} size={"lg"} />
          )}
          <span>{totalLikes}</span>
        </button>
        <button
          onClick={() => setOpenedCommentSection(post.id)}
          className={`flex items-center gap-2 text-sm text-gray-500 transition-colors font-semibold ${openedCommentSection === post.id ? "text-sky-600" : ""}`}
        >
          <FontAwesomeIcon icon={["far", "comment-alt"]} size={"lg"} />
          <span>{commentedCount}</span>
        </button>
      </div>
      {openedCommentSection === post.id && (
        <CommentSections post={post} />
      )}
    </div>
  );
};

export default PostElement;
