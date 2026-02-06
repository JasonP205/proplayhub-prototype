import type { Post } from "@/types/handlePost";
import UserAvatar from "@/components/GeneralComp/UserAvatar";
import formatTime from "@/lib/formatTime";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuthStore } from "@/store/useAuthStore";
import { useSocialPageStore } from "@/store/useSocialPageStore";
import CommentSections from "./CommentSections";
import PostContextMenu from "./PostContextMenu";
import PollElement from "./PollElement";
interface NormalPostProps {
  post: Post;
}

const NormalPost = ({ post }: NormalPostProps) => {
  const { openedCommentSection, setOpenedCommentSection } = useSocialPageStore();
  const timeAgo = formatTime(post.timestamp);
  const likedCount = post.likes?.length || 0;
  const commentedCount = post.comments?.length || 0;
  const { loggedInUser: user } = useAuthStore();
  const { likePost, unLikePost } = useSocialPageStore();
  const isLikedByUser =
    post.likes?.some((like) => like.userId === user?.id) || false;
  const handleLike = () => {
    if (isLikedByUser) {
      unLikePost(post.id);
    } else {
      likePost(post.id);
    }
  };
  return (
    <div
      data-post={post.id}
      className="bg-white dark:bg-slate-900 p-4 fade-in-up border-b border-gray-100 dark:border-slate-800 mb-2 shadow-sm"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-3">
          <UserAvatar type="small" style="circle" user={post.author} />
          <div>
            <div className="flex items-center">
              <h3 className="font-bold text-sm hover:underline cursor-pointer">
                {post.author.displayName}
              </h3>
            </div>
            <p className="text-xs text-gray-400">{timeAgo}</p>
          </div>
        </div>
        <PostContextMenu post={post} />
      </div>
      <p className="text-sm leading-relaxed whitespace-pre-line">
        {post.content}
      </p>
      {post.imageUrls && (
        <div className="mt-3 w-full aspect-video rounded-md overflow-hidden border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800">
          <img
            src={post.imageUrls}
            alt="Post Image"
            loading="lazy"
            className="w-full h-full object-cover rounded-md"
          />
        </div>
      )}
      {post.videoUrls && (
        <div className="mt-3 w-full aspect-video rounded-md overflow-hidden border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800">
          <video
            src={post.videoUrls}
            controls
            className="w-full h-full object-cover rounded-md video-control-volume-hidden video-control-fullscreen-hidden video-control-overflow-hidden"
          />
        </div>
      )}
      {post.Poll && (
        <PollElement poll={post.Poll}/>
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
          <span>{likedCount}</span>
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

export default NormalPost;
