import Header from "@/components/systems/Header";
import PlayBotHeader from "@/components/UserSupport/PlayBotHeader";
import DropdownChat from "@/components/systems/Dropdown";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import SafeArea from "@/components/systems/SafeArea";
import { useState, useRef, useEffect } from "react";
import UserAvatar from "@/components/GeneralComp/UserAvatar";
import { useAuthStore } from "@/store/useAuthStore";
import { useSarahStore } from "@/store/useSarahStore";
import AgentSupportHeader from "@/components/UserSupport/AgentSupportHeader";

const UserSupportPage = () => {
  interface chatBotHistoryType {
    role: "bot" | "user" | "model";
    content: string;
    time: string;
  }
  const currentTime = new Date().toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const [recommendAskAgent, setRecommendAskAgent] = useState(false);
  const { loggedInUser: user } = useAuthStore();
  const { onCall, loading, resetHistory } = useSarahStore();
  const [starting, setStarting] = useState(true);
  const [chatContent, setChatContent] = useState("");
  const [botThinking, setBotThinking] = useState(false);
  const [chatHistory, setChatHistory] = useState<chatBotHistoryType[]>([
    {
      role: "bot",
      content: "Hello! I'm the ProPlay Bot. How can I help you today?",
      time: currentTime,
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const setHistChat = (message: string, role: "bot" | "user" | "model") => {
    const setTime = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setChatHistory((prevHistory) => [
      ...prevHistory,
      {
        role: role,
        content: message,
        time: setTime,
      },
    ]);
  };

  const getSarah = async () => {
    try {
      setHistChat(chatContent, "user");
      let res;
      res = await onCall(chatContent);
      setHistChat(res as string, "model");
      setChatContent("");
    } catch (error) {
      console.error("Error calling Sarah API:", error);
      setHistChat(
        "Sorry, all the agents are busy right now. Please try again later.",
        "bot",
      );
      setRecommendAskAgent(false);
    }
  };

  // Auto scroll xuống cuối khi có tin nhắn mới
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, botThinking]);

  const botNotSure = () => {
    setTimeout(() => {
      const botResponseTime = new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      });
      setBotThinking(false);
      setChatHistory((prevHistory) => [
        ...prevHistory,
        {
          role: "bot",
          content:
            "I'm not sure I understand. Would you like to chat with a support agent?",
          time: botResponseTime,
        },
      ]);
      setStarting(false);
    }, 1500);
  };
  const sendChatToBot = async () => {
    if (chatContent.trim() === "") return;
    if (recommendAskAgent) {
      getSarah();
      return;
    }
    if (botThinking || loading) return;
    const message = chatContent;
    const timeSent = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setChatHistory((prevHistory) => [
      ...prevHistory,
      {
        role: "user",
        content: message,
        time: timeSent,
      },
    ]);
    setChatContent("");
    setBotThinking(true);
    botNotSure();
  };
  const questionSet = {
    starting: [
      {
        index: 0,
        question: "Check order status",
        onClick: () => {
          const timeSent = new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          });
          setChatHistory((prevHistory) => [
            ...prevHistory,
            {
              role: "user",
              content: "Check order status",
              time: timeSent,
            },
          ]);
          setBotThinking(true);
          setTimeout(() => {
            setBotThinking(false);
            const botResponseTime = new Date().toLocaleTimeString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
            });
            setChatHistory((prevHistory) => [
              ...prevHistory,
              {
                role: "bot",
                content:
                  "Sure! Please provide your order number to check the status.",
                time: botResponseTime,
              },
            ]);
          }, 1500);
        },
      },
      {
        index: 1,
        question: "Refund policy",
        onClick: () => {
          setStarting(false);
          const botResponseTime = new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          });
          setChatHistory((prevHistory) => [
            ...prevHistory,
            {
              role: "user",
              content: "Refund policy",
              time: botResponseTime,
            },
          ]);
          setBotThinking(true);
          setTimeout(() => {
            setBotThinking(false);
            setChatHistory((prevHistory) => [
              ...prevHistory,
              {
                role: "bot",
                content:
                  "Our refund policy allows returns within 30 days of purchase. Would you like to know more or speak with a support agent?",
                time: botResponseTime,
              },
            ]);
          }, 1500);
        },
      },
      {
        index: 2,
        question: "Technical issues",
        onClick: () => {
          setStarting(false);
          setBotThinking(true);
          const botResponseTime = new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          });
          setChatHistory((prevHistory) => [
            ...prevHistory,
            {
              role: "user",
              content: "Technical issues",
              time: botResponseTime,
            },
          ]);
          setTimeout(() => {
            setBotThinking(false);
            setChatHistory((prevHistory) => [
              ...prevHistory,
              {
                role: "bot",
                content:
                  "Can you please describe the technical issue you are facing?",
                time: botResponseTime,
              },
            ]);
          }, 1500);
        },
      },
    ],
    others: [
      {
        index: 0,
        question: "Yes, correct",
        value: true,
        onClick: () => {
          // Handle yes action
          const timeSent = new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          });
          setChatHistory((prevHistory) => [
            ...prevHistory,
            {
              role: "user",
              content: "Yes, correct",
              time: timeSent,
            },
          ]);
        },
      },
      {
        index: 1,
        question: "No, other order",
        value: false,
        onClick: () => {
          const timeSent = new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          });
          setChatHistory((prevHistory) => [
            ...prevHistory,
            {
              role: "user",
              content: "No, other order",
              time: timeSent,
            },
          ]);
        },
      },
    ],
  };
  let recomendQuestions = starting ? questionSet.starting : questionSet.others;

  const resetChat = () => {
    setStarting(true);
    resetHistory();
    setChatHistory([
      {
        role: "bot",
        content: "Hello! I'm the ProPlay Bot. How can I help you today?",
        time: currentTime,
      },
    ]);
    setRecommendAskAgent(false);
  };

  return (
    <div className="min-h-screen overflow-y-auto">
      <Header className="justify-between">
        {recommendAskAgent ? (
          <AgentSupportHeader name="Sarah" />
        ) : (
          <PlayBotHeader />
        )}
        <DropdownChat classNameMenu="mr-4">
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <button
                onClick={async () => {
                  try {
                    let res;
                    res = await onCall("~~Start chat~~");
                    setRecommendAskAgent(true);
                    setHistChat(res as string, "model");
                  } catch (error) {
                    console.error("Error calling Sarah API:", error);
                    setHistChat(
                      "Sorry, all the agents are busy right now. Please try again later.",
                      "bot",
                    );
                  }
                }}
                className="flex items-center text-rose-500 gap-2"
              >
                <FontAwesomeIcon
                  className="text-rose-500"
                  icon={["fas", "headset"]}
                />
                <span>Chat with agent</span>
              </button>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <button
                onClick={resetChat}
                className="flex items-center text-gray-700 gap-2"
              >
                <FontAwesomeIcon icon={["fas", "comments"]} />
                <span>Start new chat</span>
              </button>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownChat>
      </Header>
      <SafeArea />
      <div className="px-5 pt-4 pb-45 flex flex-col scrollbar-hide overflow-y-auto h-180">
        <div className="self-center">
          <span className="inline-flex items-center text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full w-fit">
            Today, {currentTime}
          </span>
        </div>
        {chatHistory.map((chat, index) => {
          if (chat.role === "bot" || chat.role === "model") {
            return (
              <div key={index} className="mt-4 flex gap-3">
                {chat.role === "bot" ? (
                  <div className="w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={["fas", "robot"]} />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={["fas", "headset"]} />
                  </div>
                )}

                <div>
                  <div className="bg-background border border-slate-100 dark:border-slate-800 max-w-70 p-3 rounded-2xl rounded-tl-none shadow-sm">
                    <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed">
                      {chat.content}
                    </p>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    {chat.time}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <div key={index} className="mt-4 flex gap-3 self-end">
              <div>
                <div className="bg-rose-500 text-white p-3 rounded-2xl rounded-tr-none max-w-70 shadow-sm">
                  <p className="text-sm text-balance">{chat.content}</p>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block text-right">
                  {chat.time}
                </span>
              </div>

              <UserAvatar type="xx-small" style="circle" user={user!} />
            </div>
          );
        })}
        {(botThinking || loading) && (
          <div className="mt-4 flex gap-3">
            {botThinking ? (
              <div className="w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={["fas", "robot"]} />
              </div>
            ) : (
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={["fas", "headset"]} />
              </div>
            )}

            <div>
              <div className="bg-background border border-slate-100 dark:border-slate-800 max-w-70 p-3 rounded-2xl rounded-tl-none shadow-sm">
                <div className="loader text-sm text-slate-900 dark:text-slate-100 leading-relaxed"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="flex flex-col fixed bottom-25 left-0 w-full px-4">
        <div
          hidden={recommendAskAgent}
          className="flex gap-2 mb-2 overflow-x-auto scrollbar-hide"
        >
          {recomendQuestions.map((question) => (
            <button
              onClick={question.onClick}
              className={`whitespace-nowrap shrink-0 ${question.index === 3 ? "bg-rose-500 border-rose-500 text-white" : "bg-slate-200/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 "} backdrop-blur-md border rounded-full px-4 py-2 text-xs ransition-smooth duration-300`}
              key={question.index}
            >
              {question.question}
            </button>
          ))}
          <button
            onClick={async () => {
              setHistChat("Chat with support agent", "user");
              setBotThinking(true);
              await new Promise((resolve) => setTimeout(resolve, 900));
              setBotThinking(false);
              setHistChat(
                "Connecting you to a support agent... \nPlease wait a moment.",
                "bot",
              );
              try {
                let res;
                res = await onCall("~~Start chat~~");
                setRecommendAskAgent(true);
                setHistChat(res as string, "model");
              } catch (error) {
                console.error("Error calling Sarah API:", error);
                setHistChat(
                  "Sorry, all the agents are busy right now. Please try again later.",
                  "bot",
                );
              }
            }}
            className={`whitespace-nowrap shrink-0 bg-rose-500 border-rose-500 text-white backdrop-blur-md border rounded-full px-4 py-2 text-xs ransition-smooth duration-300`}
          >
            Chat with support agent
          </button>
        </div>
        <div className="flex gap-1 items-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2">
          <button className="p-3 text-slate-400 dark:text-slate-600 size-11 flex items-center justify-center rounded-full">
            <FontAwesomeIcon icon={["fas", "plus"]} />
          </button>
          <input
            value={chatContent}
            onChange={(e) => setChatContent(e.target.value)}
            placeholder="Type a message..."
            className="resize-none flex-1 focus:ring-none focus:border-none focus:outline-none"
            name="chat-input"
            id="chat-input"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendChatToBot();
              }
            }}
          />
          <button
            type="button"
            onClick={sendChatToBot}
            className="p-3 size-11 flex items-center justify-center text-white bg-rose-500 rounded-full"
            disabled={chatContent.trim() === "" || botThinking || loading}
          >
            <FontAwesomeIcon icon={["fas", "paper-plane"]} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserSupportPage;
