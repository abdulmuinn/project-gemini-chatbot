export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { messages, conversationId } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // ✅ Ubah ke format yang valid
    let chatHistory = messages
      .filter((msg: any) => msg.role && msg.content)
      .map((msg: any) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

    // ✅ Pastikan pesan pertama adalah dari 'user'
    if (chatHistory.length > 0 && chatHistory[0].role !== "user") {
      // buang semua pesan sebelumnya sampai user message pertama ditemukan
      const firstUserIndex = chatHistory.findIndex((m) => m.role === "user");
      chatHistory = chatHistory.slice(firstUserIndex >= 0 ? firstUserIndex : 0);
    }

    // ✅ Ambil pesan terakhir dari user
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || lastMessage.role !== "user") {
      chatHistory.push({
        role: "user",
        parts: [{ text: lastMessage?.content || "Hello Nova!" }],
      });
    }

    const chat = model.startChat({
      history: chatHistory,
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(lastMessage.content);
    const text = result.response.text();

    return NextResponse.json({
      message: { role: "assistant", content: text },
      conversationId,
    });
  } catch (error: any) {
    console.error("Chat API Error:", error);

    if (error.message?.includes("API key")) {
      return NextResponse.json(
        { error: "Gemini API key not configured. Please add GEMINI_API_KEY to your .env file." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to process chat request" },
      { status: 500 }
    );
  }
}
