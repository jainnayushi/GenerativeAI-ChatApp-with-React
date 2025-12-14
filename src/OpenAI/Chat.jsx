import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

function Chat() {
  const [prompt, setPrompt] = useState("Give 7 colors name");
  const [output, setOutput] = useState("");

  const generate = async () => {
    setOutput("Loading...");

    try {
      const ai = new GoogleGenerativeAI(""); //add key from https://platform.openai.com/api-keys

      const model = ai.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

      const result = await model.generateContent(prompt);

      setOutput(result.response.text());
    } catch (err) {
      setOutput("Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 600 }}>
      <h2>Gemini AI with Yushi</h2>

      <textarea
        rows={4}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          borderRadius: 6,
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={generate}
        style={{
          marginTop: 10,
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 6,
        }}
      >
        Generate
      </button>

      <pre
        style={{
          marginTop: 20,
          padding: 15,
          background: "#f7f7f7",
          borderRadius: 8,
          whiteSpace: "pre-wrap",
        }}
      >
        {output}
      </pre>
    </div>
  );
}

export default Chat;
