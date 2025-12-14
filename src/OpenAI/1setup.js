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