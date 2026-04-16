import React, { useState, useRef, useEffect } from "react";
import Message from "./Message";

function Chatbot() {
  const [messages, setMessages] = useState([
    { text: "Hello 👋", sender: "bot" },
    { text: "I am your AI assistant", sender: "bot" },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const chatEndRef = useRef(null);

  // 🔽 Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // 🔽 Send message
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);

    setInput("");
    setTyping(true);

    // 🔽 Fake bot delay (real feel)
    setTimeout(() => {
      const botMsg = {
        text: getBotReply(input),
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 1000);
  };

  // 🔽 Simple smart reply logic
  const getBotReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("hello")) return "Hi there! 😊";
    if (msg.includes("how are you")) return "I'm doing great! How can I help?";
    if (msg.includes("name")) return "I'm your AI chatbot 🤖";
    if (msg.includes("bye")) return "Goodbye! Have a nice day 👋";

    return "Interesting... tell me more!";
  };

  // 🔽 Enter key support
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <>
      <div className="chat-box">
        {messages.map((msg, index) => (
          <Message key={index} msg={msg} />
        ))}

        {/* Typing Indicator */}
        {typing && <div className="bot-msg typing">Typing...</div>}

        <div ref={chatEndRef}></div>
      </div>

      <div className="input-box">
        <input
          type="text"
          value={input}
          placeholder="Ask me anything..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </>
  );
}

export default Chatbot;