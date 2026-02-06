import type { Post } from "@/types/handlePost";
import NormalPost from "./NormalPost";
import SponsoredPost from "./SponsoredPost";

interface PostElementProps {
  post: Post;
}

const PostElement = ({ post }: PostElementProps) => {
  return (
    <>
      {post.isSponsored ? (
        <SponsoredPost post={post} />
      ) : (
        <NormalPost post={post} />
      )}
    </>
  )
};

export default PostElement;
