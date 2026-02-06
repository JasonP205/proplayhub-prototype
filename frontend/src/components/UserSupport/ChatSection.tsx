import { useState } from "react";


const ChatSection = () => {
    const [isStarting, setIsStarting] = useState(true);

    const PopularQuestion = [
        {
            index: 0,
            question: "Check order status",
            next: {
                index: 0,
                question: "Order #1234567890",
            }
        },
        {
            index: 1,
            question: "Refund policy",
        },
        {
            index: 2,
            question: "Technical support",
        },
        {
            index: 3,
            question: "Chat with support agent",
        }
    ]
  return (
    <div>
        
    </div>
  )
}

export default ChatSection