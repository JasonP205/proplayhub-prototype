// Sửa lại interface này
export interface sarahChatType {
    role: "user" | "model";
    parts: { text: string }[]; // <--- SỬA LỖI: Đổi 'part' thành 'parts' (số nhiều)
}

export interface sarahChatState {
    history: sarahChatType[];
    loading: boolean;
    onCall: (contents: string) => Promise<string | undefined>;
    resetHistory: () => void;
}