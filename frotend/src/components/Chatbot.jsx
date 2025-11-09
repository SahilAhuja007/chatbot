import { useEffect, useState } from "react";
import "../App.css";
import axios from "axios";
const Chatbot = () => {
  console.log("hello");
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = {
      text: inputValue,
      sender: "user",
      timestamp: new Date().toLocaleTimeString(),
    };

    // Clear input immediately
    setInputValue("");
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await axios.post("http://localhost:8000/answer", {
        message: userMessage.text,
      });

      const botMessage = {
        text: response.data.output || "No response from API",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const botResponse = {
        text: "There is an issue in backend",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }
  };

  return (
    <div className="chatbot-container">
      <>
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>Chatbot Assistant</h3>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}-message`}>
                <div className="message-content">{message.text}</div>
                <div className="message-timestamp">{message.timestamp}</div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="chatbot-input-form">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="chatbot-input"
            />
            <button type="submit" className="chatbot-send">
              Send
            </button>
          </form>
        </div>
      </>
    </div>
  );
};

export default Chatbot;
