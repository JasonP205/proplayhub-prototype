import { GoogleGenerativeAI } from "@google/generative-ai"; // Import class chuẩn
import { useSarahStore } from "@/store/useSarahStore";

// Danh sách các API Keys
const API_KEYS = [
  import.meta.env.VITE_GEMINI_API_KEY_1, // EDU
  import.meta.env.VITE_COMET_API_KEY_2, // PLAYHUB
  import.meta.env.VITE_GEMINI_API_KEY_3, // StudieX
  import.meta.env.VITE_COMET_API_KEY_4, // Cayduong
  import.meta.env.VITE_GEMINI_API_KEY_5, // 2Phuc
].filter(Boolean); // Lọc bỏ những key undefined

// Index của API key hiện tại đang dùng
let currentKeyIndex = 0;

// Hàm lấy GenAI instance với key hiện tại
const getGenAI = () => {
  return new GoogleGenerativeAI(API_KEYS[currentKeyIndex]);
};

// Switch to next API key
const switchToNextKey = (): boolean => {
  const nextIndex = (currentKeyIndex + 1) % API_KEYS.length;

  // If we've cycled back to the first key, we've tried all keys
  if (nextIndex === 0 && currentKeyIndex !== 0) {
    console.warn("All API keys have been exhausted");
    return false;
  }

  currentKeyIndex = nextIndex;
  console.warn(`Switching to API key #${currentKeyIndex + 1}`);
  return true;
};

const BUSY_MESSAGE =
  "All the supporting agents are busy right now, please try again later.";

export const SarahAgent = async (newMessage: string): Promise<string> => {
  const maxRetries = API_KEYS.length;
  let attempts = 0;
  const startKeyIndex = currentKeyIndex;

  while (attempts < maxRetries) {
    try {
      // 1. Initialize with current API Key
      const genAI = getGenAI();

      // 2. Select Model
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      // 3. Get history from Store
      const { history: chatDB } = useSarahStore.getState();

      // 4. Initialize Chat Session with history
      const chat = model.startChat({
        history: chatDB,
      });

      // 5. Send new message
      const result = await chat.sendMessage(newMessage);

      // 6. Get response text
      const responseText = result.response.text();

      return responseText;
    } catch (error: unknown) {
      attempts++;

      // Check for 429 (Rate Limit) error
      const isRateLimitError =
        error instanceof Error &&
        (error.message.includes("429") ||
          error.message.includes("quota") ||
          error.message.includes("rate limit") ||
          error.message.includes("RESOURCE_EXHAUSTED"));

      if (isRateLimitError) {
        console.warn(`API key #${currentKeyIndex + 1} rate limited (429)`);

        // Try switching to next key
        const canSwitch = switchToNextKey();

        // If we've cycled back to the start key, return busy message
        if (currentKeyIndex === startKeyIndex || !canSwitch) {
          return BUSY_MESSAGE;
        }

        // Small delay before retry
        await new Promise((resolve) => setTimeout(resolve, 500));
      } else {
        // For non-429 errors, return busy message
        console.error("Gemini API error:", error);
        return BUSY_MESSAGE;
      }
    }
  }

  return BUSY_MESSAGE;
};
