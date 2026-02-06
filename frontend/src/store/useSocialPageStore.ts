import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SocialState } from "@/types/socialPage";
import { PostData } from "@/data/PostData";
import { useAuthStore } from "./useAuthStore";
import type { Post } from "@/types/handlePost";

export const useSocialPageStore = create<SocialState>()(
  persist(
    (set, get) => ({
      posts: PostData,
      openedCommentSection: null,
      createPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
      deletePost: (postId) =>
        set((state) => ({
          posts: state.posts.filter((post) => post.id !== postId),
        })),
      updatePost: (postId, updatedData) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === postId ? { ...post, ...updatedData } : post,
          ),
        })),
      reportPost: (postId) => {
        const reportedPosts = get().posts.map((post) =>
          post.id === postId ? { ...post, isReported: true } : post,
        );
        set({ posts: reportedPosts });
      },
      likePost: (postId) => {
        const user = useAuthStore.getState().loggedInUser;
        if (!user?.id) return; // Kiểm tra user tồn tại

        const updatedPosts = get().posts.map((post) => {
          if (post.id === postId) {
            const isAlreadyLiked = post.likes?.some(
              (like) => like.userId === user.id,
            );
            if (!isAlreadyLiked) {
              return {
                ...post,
                likes: [...(post.likes || []), { userId: user.id }],
              };
            }
          }
          return post;
        });
        set({ posts: updatedPosts });
      },
      unLikePost: (postId) => {
        const updatedPosts = get().posts.map((post) => {
          if (post.id === postId) {
            const user = useAuthStore.getState().loggedInUser; // Lấy user từ store
            return {
              ...post,
              likes: post.likes?.filter((like) => like.userId !== user?.id),
            };
          }
          return post;
        });
        set({ posts: updatedPosts });
      },
      commentOnPost: (postId, comment, author) => {
        const updatedPosts = get().posts.find((post) => postId === post.id);
        if (!updatedPosts) return;

        const newComment = {
          id: `comment-${Date.now()}`,
          content: comment.content,
          author: author,
        };
        const updatedPostsWithComment = get().posts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              comments: [...(post.comments || []), newComment],
            };
          }
          return post;
        });
        set({ posts: updatedPostsWithComment as Post[] });
      },
      setOpenedCommentSection: (postId: string) => {
        if (get().openedCommentSection === postId) {
          set({ openedCommentSection: null });
        } else {
          set({ openedCommentSection: postId });
        }
      },
      voteInPoll: (pollId: string, optionId: string) => {
        const user = useAuthStore.getState().loggedInUser;
        if (!user?.id) return;

        const updatedPosts = get().posts.map((post) => {
          if (!post.Poll || post.Poll.id !== pollId) return post;

          const updatedOptions = post.Poll.options.map((option) => {
            const hasVoted = option.votedBy?.some((v) => v.userId === user.id);

            // 👇 Nếu click đúng option đã vote → UNVOTE
            if (option.id === optionId && hasVoted) {
              return {
                ...option,
                votedBy: option.votedBy?.filter((v) => v.userId !== user.id),
              };
            }

            // 👇 Nếu click option khác → MOVE VOTE
            if (option.id === optionId && !hasVoted) {
              return {
                ...option,
                votedBy: option.votedBy
                  ? [...option.votedBy, { userId: user.id }]
                  : [{ userId: user.id }],
              };
            }

            // 👇 Remove vote khỏi các option còn lại
            if (option.id !== optionId && hasVoted) {
              return {
                ...option,
                votedBy: option.votedBy?.filter((v) => v.userId !== user.id),
              };
            }

            return option;
          });

          return {
            ...post,
            Poll: {
              ...post.Poll,
              options: updatedOptions,
            },
          };
        });

        set({ posts: updatedPosts });
      },
    }),
    {
      name: "social-page-storage", // unique name
    },
  ),
);
