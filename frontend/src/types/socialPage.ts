import type { Post } from "@/types/handlePost";
import type { AuthorPost } from "@/types/handlePost";

export interface ReelUrlType {
    id: string;
    url: string;
    desc: string;
    likeCount?: string;
    author?: AuthorPost;
}

export interface SocialState {
    posts: Post[];
    openedCommentSection: string | null;
    setOpenedCommentSection: (postId: string) => void;
    createPost: (post: Post) => void;
    deletePost: (postId: string) => void;
    updatePost: (postId: string, updatedData: Partial<Post>) => void;
    reportPost: (postId: string) => void;
    likePost: (postId: string) => void;
    unLikePost: (postId: string) => void;
    commentOnPost: (postId: string, comment: { userId: string; content: string }, author: AuthorPost) => void;
    voteInPoll: (pollId: string, optionId: string) => void;
}