import React, { useEffect, useState } from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

export default function Chat({ socket, username, onLogout }) {
  const [mode, setMode] = useState("room"); 
  const [activeRoom, setActiveRoom] = useState("general");
  const [activeUser, setActiveUser] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!socket) return;

    socket.on("private_message", (msg) => {
      if (mode === "private" && (msg.from === activeUser || msg.to === activeUser)) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    socket.on("room_message", (msg) => {
      if (mode === "room" && msg.room === activeRoom) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => {
      socket.off("private_message");
      socket.off("room_message");
    };
  }, [socket, mode, activeRoom, activeUser]);

  useEffect(() => {
    if (!socket) return;
    if (mode === "room") {
      socket.emit("get_history", { type: "room", target: activeRoom }, (res) => {
        if (res.ok) setMessages(res.messages);
      });
      socket.emit("join_room", activeRoom);
    } else {
      if (!activeUser) return;
      socket.emit("get_history", { type: "private", target: activeUser }, (res) => {
        if (res.ok) setMessages(res.messages);
      });
    }
  }, [mode, activeRoom, activeUser]);

  function sendMessage(text) {
    if (mode === "room") {
      socket.emit("room_message", { room: activeRoom, text }, () => {});
      setMessages((prev) => [...prev, { from: username, room: activeRoom, text, createdAt: new Date() }]);
    } else {
      if (!activeUser) return alert("Choose a user to chat with");
      socket.emit("private_message", { to: activeUser, text }, () => {});
      setMessages((prev) => [...prev, { from: username, to: activeUser, text, createdAt: new Date() }]);
    }
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 text-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white/10 backdrop-blur-md border-r border-white/20 p-4 flex flex-col">
        <div className="mb-6 text-center">
          <div className="font-bold text-white text-lg">{username}</div>
          <button
            onClick={onLogout}
            className="mt-2 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-sm text-sm transition-all duration-200"
          >
            Logout
          </button>
        </div>

        <div className="mb-4">
          <div className="font-semibold text-white mb-2">Mode</div>
          <button
            onClick={() => setMode("room")}
            className={`block w-full text-left py-2 px-3 rounded-lg transition-all duration-200 ${
              mode === "room" ? "bg-white/20 text-white font-semibold" : "text-white/70 hover:bg-white/10"
            }`}
          >
            Rooms
          </button>
          <button
            onClick={() => setMode("private")}
            className={`block w-full text-left py-2 px-3 rounded-lg transition-all duration-200 ${
              mode === "private" ? "bg-white/20 text-white font-semibold" : "text-white/70 hover:bg-white/10"
            }`}
          >
            Private
          </button>
        </div>

        {mode === "room" ? (
          <div>
            <div className="font-semibold text-white mb-2">Rooms</div>
            {["general", "random", "help"].map((r) => (
              <button
                key={r}
                className={`block w-full text-left py-2 px-3 rounded-lg transition-all duration-200 ${
                  activeRoom === r ? "bg-white/30 text-white font-semibold" : "text-white/70 hover:bg-white/10"
                }`}
                onClick={() => setActiveRoom(r)}
              >
                #{r}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <div className="font-semibold text-white mb-2">Private Chat</div>
            <input
              placeholder="username to chat"
              value={activeUser}
              onChange={(e) => setActiveUser(e.target.value)}
              className="w-full p-2 rounded-lg bg-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300"
            />
          </div>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-white/20 bg-white/5 backdrop-blur-sm">
          <div className="font-bold text-lg text-white">
            {mode === "room" ? `# ${activeRoom}` : `Private: ${activeUser || "(choose user)"}`}
          </div>
        </div>

        <div className="flex-1 p-4 overflow-auto">
          <MessageList messages={messages} me={username} />
        </div>

        <div className="p-4 bg-white/10 backdrop-blur-md border-t border-white/20">
          <MessageInput onSend={sendMessage} />
        </div>
      </div>
    </div>
  );
}
