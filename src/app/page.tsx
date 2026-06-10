"use client";

import { useState } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<
    {
      role: string;
      content: string;
    }[]
  >([]);

  const handleAsk = () => {
  if (!question.trim()) return;

  const userQuestion = question;

  setMessages((prev) => [
    ...prev,
    {
      role: "user",
      content: userQuestion,
    },
    {
      role: "assistant",
      content:
        "This is a temporary Krishna response. AI will be connected soon.",
    },
  ]);

  setQuestion("");
};
  // const handleAsk = () => {
  //   if (!question.trim()) return;

  //   setMessages((prev) => [
  //     ...prev,
  //     {
  //       role: "user",
  //       content: question,
  //     },
  //   ]);

  //   setQuestion("");
  // };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          Ask Krishna AI
        </h1>

        <div className="bg-white rounded-lg shadow p-4">
          <div className="space-y-4 mb-6">
            {messages.map((message, index) => (
              <div key={index}>
                <p className="font-semibold">
                  {message.role === "user"
                    ? "You"
                    : "Krishna"}
                </p>

                <p>{message.content}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              placeholder="Ask a question..."
              className="flex-1 border rounded px-3 py-2"
            />

            <button
              onClick={handleAsk}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Ask Krishna
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}