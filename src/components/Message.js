import React from "react";

function Message({ msg }) {
  const time = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`message-row ${msg.sender}`}>
      
      {msg.sender === "bot" && (
        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
          alt="bot"
          className="avatar"
        />
      )}

      <div className="message-bubble">
        <span className="message-text">{msg.text}</span>
        <span className="message-time">{time}</span>
      </div>

      {msg.sender === "user" && (
        <img
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
          alt="user"
          className="avatar"
        />
      )}
    </div>
  );
}

export default Message;