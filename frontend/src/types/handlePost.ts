import type React from "react";

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdAt: Date;
}

export interface PollOption {
  id: string;
  content: string;
  votedBy?: PollVoter[];
}

export interface PollVoter {
  userId: string;
}

export interface Post {
  id: string;
  author: AuthorPost;
  content: string;

  timestamp?: Date; // ISO string
  isSponsored?: boolean;
  sponsoredElement?: React.ReactNode;

  imageUrls?: string;
  videoUrls?: string;
  Poll?: Poll;

  likes?: Like[];
  comments?: CommentPost[];

  isReported: boolean;
}

export interface AuthorPost {
  id: string;
  username?: string;
  displayName: string;
  avatarUrl: string;
}

export interface Like {
  userId: string;
}

export interface CommentPost {
  id: string;
  author: AuthorPost;
  content: string;
  timestamp: Date; // ISO string
}


export interface PostHandlerState {
  postContent: string;
  setPostContent: (content: string) => void;
  selectedImgIndex: number | null;
  setSelectedImgIndex: (index: number | null) => void;
  selectedVideoIndex: number | null;
  setSelectedVideoIndex: (index: number | null) => void;
  resetSelections: () => void;
  selectedImgUrl: string;
  Poll: Poll | null;
  setPoll: (poll: Poll | null) => void;
  deletePoll: (id: string) => void;
  voteInPoll: (pollId: string, optionId: string, userId: string) => void;
  deleteVoteInPoll: (pollId: string, optionId: string, userId: string) => void;
}
