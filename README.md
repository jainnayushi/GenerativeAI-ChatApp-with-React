## 🤖 Generative AI Streaming Chat App with React
A modern React chat application powered by Google Gemini (GoogleGenerativeAI) with real-time streaming responses, chat-style UI, and auto‑scrolling conversation history.

### Basic Setup
```js
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "" }); //add key from https://platform.openai.com/api-keys

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Give 7 colors name",
  });
  console.log(response.text);
}

main();
```

### ChatApp 2.O Features
* 💬 ChatGPT-style chat UI
* ⚡ Streaming responses (typewriter effect)
* 🧠 Conversation history in memory
* 🔄 Auto-scroll to latest message
* ⏳ Loading / typing indicator
* 🎨 Clean, minimal UI
* 🚀 Uses Gemini Flash Lite (fast & lightweight)

```js
import { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(""); // add key from https://aistudio.google.com/api-keys

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hello! Ask me anything 😊" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((m) => [...m, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-lite"
      });

      const result = await model.generateContentStream(input);

      // streaming text buffer
      let fullText = "";
      const botMessage = { role: "bot", text: "" };
      setMessages((m) => [...m, botMessage]);

      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;

        setMessages((prev) =>
          prev.map((msg, i) =>
            i === prev.length - 1 ? { ...msg, text: fullText } : msg
          )
        );
      }

      setIsLoading(false);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: "bot", text: "❌ Error: " + err.message }
      ]);
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        padding: 20,
        display: "flex",
        flexDirection: "column",
        background: "#f0f2f5"
      }}
    >
      <h2 style={{ textAlign: "center" }}>✨ Yushi Gemini Chat</h2>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          background: "white",
          padding: 20,
          borderRadius: 10,
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        {messages.map((m, index) => (
          <div
            key={index}
            style={{
              margin: "10px 0",
              padding: 12,
              borderRadius: 10,
              maxWidth: "80%",
              alignSelf: m.role === "user" ? "flex-end" : "flex-start",
              background: m.role === "user" ? "#2563eb" : "#e5e5ea",
              color: m.role === "user" ? "white" : "black"
            }}
          >
            {m.text}
          </div>
        ))}

        {isLoading && (
          <div style={{ padding: 10 }}> ● ● ● Typing…</div>
        )}

        <div ref={bottomRef} />
      </div>

      <div style={{ display: "flex", marginTop: 10 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          style={{
            flex: 1,
            padding: "12px 15px",
            borderRadius: 8,
            border: "1px solid #ccc",
            marginRight: 10
          }}
        />

        <button
          onClick={sendMessage}
          disabled={isLoading}
          style={{
            padding: "12px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

```


