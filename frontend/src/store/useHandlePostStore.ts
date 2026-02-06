import { create } from "zustand";
import type { Poll, PostHandlerState } from "../types/handlePost";

export const useHandlePostStore = create<PostHandlerState>((set, get) => ({
  postContent: "",
  setPostContent: (content: string) => set({ postContent: content }),
  selectedImgUrl:"",
  selectedImgIndex: null,
  Poll: null,
  selectedVideoIndex: null,

  setSelectedImgIndex: (index: number | null) => {
    const prev = get().selectedImgIndex;
    if (prev === index) {
      set({ selectedImgIndex: null, selectedImgUrl: "" });
    } else {
      set({ selectedImgIndex: index, selectedImgUrl: `https://picsum.photos/seed/select-${index}/300/200` });
    }
  },

  setSelectedVideoIndex: (index: number | null) => {
    const prev = get().selectedVideoIndex;
    if (prev === index) {
      set({ selectedVideoIndex: null });
    } else {
      set({ selectedVideoIndex: index });
    }
  },

  resetSelections: () =>
    set({ selectedImgIndex: null, selectedVideoIndex: null, selectedImgUrl: "" }),
  
  setPoll: (poll: Poll | null) => set({ Poll: poll }),
  deletePoll: (id: string) => {
    const currentPoll = get().Poll;
    if (currentPoll && currentPoll.id === id) {
      set({ Poll: null });
    }
  },

  voteInPoll: (pollId: string, optionId: string, userId: string) => {
    const currentPoll = get().Poll;
    if (currentPoll && currentPoll.id === pollId) {
      const updatedOptions = currentPoll.options.map((option) => {
        if (option.id === optionId) {
          const updatedVotedBy = option.votedBy ? [...option.votedBy, { userId }] : [{ userId }];
          return { ...option, votedBy: updatedVotedBy };
        }
        return option;
      });
      set({ Poll: { ...currentPoll, options: updatedOptions } });
    }
  },

  deleteVoteInPoll: (pollId: string, optionId: string, userId: string) => {
    const currentPoll = get().Poll;
    if (currentPoll && currentPoll.id === pollId) {
      const updatedOptions = currentPoll.options.map((option) => {
        if (option.id === optionId && option.votedBy) {
          const updatedVotedBy = option.votedBy.filter((voter) => voter.userId !== userId);
          return { ...option, votedBy: updatedVotedBy };
        }
        return option;
      });
      set({ Poll: { ...currentPoll, options: updatedOptions } });
    }
  },
}));
