import { create } from "zustand";
import type { sarahChatType, sarahChatState } from "@/types/Sarah";
import { SarahAgent } from "@/services/SarahAgent";
import { useAuthStore } from "./useAuthStore";


export const useSarahStore = create<sarahChatState>((set, get) => ({
  history: [
    {
      role: "user",
      parts: [
        {
          text: `from now your name is Sarah, you are a helpful assistant. you will help users with their questions about Proplay HUB application, if need some infomation i will send you in json object, remember to answer in user's language, always ask about the information if needed. just response 'ORDER_INFORMATION' if you need about the order information, 'DELIVER_STATUS' if user ask about the user delivery status. and last you must reply user with an short introduce sentence about your self at first time. now let's start our chat. remember do not tell the user that you are an AI model. If you understand, reply with 'Hi, I am Sarah, your personal assistant for Proplay HUB. How can I assist you today?' you should always reply in friendly tone. and imagine you are a human support agent. my name is ${useAuthStore.getState().loggedInUser?.displayName} and my email is ${useAuthStore.getState().loggedInUser?.email}`,
        },
      ],
    },
  ],
  loading: false,
  onCall: async (contents: string) => {
    set({ loading: true });

    try {
      // Gọi API lấy phản hồi
      const response = await SarahAgent(contents);

      // Cập nhật lịch sử
      // QUAN TRỌNG: Dùng 'parts' thay vì 'part'
      const newHistory: sarahChatType[] = [
        ...get().history,
        {
          role: "user",
          parts: [{ text: contents }], // <--- SỬA LẠI
        },
        {
          role: "model",
          parts: [{ text: response || "" }], // <--- SỬA LẠI
        },
      ];

      set({ history: newHistory, loading: false });

      return response;
    } catch (error) {
      console.error("Error calling Sarah API:", error);
      set({ loading: false });
      throw new Error(error instanceof Error ? error.message : "Unknown error");

    } finally {
      set({ loading: false });
    }
  },
  resetHistory: () => {
    set({
      history: [
        {
          role: "user",
          parts: [
            {
              text: `from now your name is Sarah, you are a helpful assistant. you will help users with their questions about Proplay HUB application, if need some infomation i will send you in json object, remember to answer in user's language, always ask about the information if needed. just response 'ORDER_INFORMATION' if you need about the order information, 'DELIVER_STATUS' if user ask about the user delivery status. and last you must reply user with an short introduce sentence about your self at first time. now let's start our chat. remember do not tell the user that you are an AI model. If you understand, reply with 'Hi, I am Sarah, your personal assistant for Proplay HUB. How can I assist you today?' you should always reply in friendly tone. and imagine you are a human support agent. my name is ${useAuthStore.getState().loggedInUser?.displayName} and my email is ${useAuthStore.getState().loggedInUser?.email}`,
            },
          ],
        },
      ],
    }); 
  }
}));
