import React from "react";

export default function MessageList({ messages = [], me }) {
  return (
    <div className="space-y-3 px-4 py-2 max-h-[70vh] overflow-y-auto">
      {messages.map((m, i) => {
        const isMe = m.from === me;
        return (
          <div
            key={i}
            className={`flex flex-col max-w-lg ${isMe ? "ml-auto items-end" : "mr-auto items-start"}`}
          >
            <div
              className={`px-4 py-2 rounded-2xl shadow-md break-words transition-all duration-300 ${
                isMe
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              <div className="text-sm">{m.text}</div>
            </div>
            <div className={`text-xs mt-1 ${isMe ? "text-white/70" : "text-gray-500"}`}>
              {m.from} • {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
