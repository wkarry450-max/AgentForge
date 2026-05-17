"use client";

export default function MessageList() {
  // TODO: Implement message list with actual data
  const messages = [
    { role: "assistant", content: "Hello! How can I help you with your documents today?" }
  ];

  return (
    <div className="bg-slate-800 rounded-lg p-6 mb-6">
      <div className="space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-4 ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-700 text-slate-200"
              }`}
            >
              <p>{message.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
