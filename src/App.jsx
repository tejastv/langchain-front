import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [geminiInput, setGeminiInput] = useState("");
  const [geminiMessages, setGeminiMessages] = useState([]);
  const [geminiLoading, setGeminiLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setInput("");

    try {
      const res = await fetch(
        "https://langchain-backend-ta5k.onrender.com/chat",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: input }),
        }
      );

      const data = await res.json();
      const botMessage = { role: "bot", text: data.response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Failed to get a response." },
      ]);
    }

    setLoading(false);
  };

  const handleGeminiSend = async (e) => {
    e.preventDefault();
    if (!geminiInput.trim()) return;

    const userMessage = { role: "user", text: geminiInput };
    setGeminiMessages((prev) => [...prev, userMessage]);
    setGeminiLoading(true);
    setGeminiInput("");

    try {
      const res = await fetch(
        "https://langchain-backend-ta5k.onrender.com/gemini-chat",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: geminiInput }),
        }
      );

      const data = await res.json();
      const botMessage = { role: "bot", text: data.response };
      setGeminiMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      setGeminiMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Failed to get a response." },
      ]);
    }

    setGeminiLoading(false);
  };

  return (
    <>
      <div className="chat-container">
        <h1>🧠 openAI CSV Chatbot</h1>
        <div className="chat-box">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`message ${msg.role === "user" ? "user" : "bot"}`}
            >
              <strong>{msg.role === "user" ? "You" : "Bot"}:</strong>{" "}
              <span>{msg.text}</span>
            </div>
          ))}
          {loading && <div className="message bot">Bot is typing...</div>}
        </div>
        <form onSubmit={handleSend} className="input-form">
          <input
            type="text"
            placeholder="Ask a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            Send
          </button>
        </form>
      </div>
      <br />
      <div className="chat-container">
        <h1>🧠 Gemini CSV Chatbot</h1>
        <div className="chat-box">
          {geminiMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`message ${msg.role === "user" ? "user" : "bot"}`}
            >
              <strong>{msg.role === "user" ? "You" : "Bot"}:</strong>{" "}
              <span>{msg.text}</span>
            </div>
          ))}
          {geminiLoading && <div className="message bot">Bot is typing...</div>}
        </div>
        <form onSubmit={handleGeminiSend} className="input-form">
          <input
            type="text"
            placeholder="Ask a question..."
            value={geminiInput}
            onChange={(e) => setGeminiInput(e.target.value)}
            disabled={geminiLoading}
          />
          <button type="submit" disabled={geminiLoading}>
            Send
          </button>
        </form>
      </div>
    </>
  );
}

export default App;
