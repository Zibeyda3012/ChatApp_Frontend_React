import React, { useState } from "react";

export default function Login({ socket, onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function submit(e) {
    e.preventDefault();
    const event = isRegister ? "register" : "login";
    socket.emit(event, { username, password }, (res) => {
      if (res.ok) {
        if (!isRegister) onLogin(username);
        else alert("Registered! Please login.");
      } else {
        alert(res.error);
      }
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-purple-900 via-indigo-900 to-blue-900 p-6">
      <form
        onSubmit={submit}
        className="bg-white/5 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20 transition-all duration-500 hover:shadow-3xl"
      >
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl mx-auto mb-5 flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
            <span className="text-3xl font-extrabold text-white">⚡</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">
            {isRegister ? "Join Us" : "Welcome Back"}
          </h2>
          <p className="text-white/60 text-base">
            {isRegister ? "Create your account and start chatting!" : "Sign in to continue to the chat."}
          </p>
        </div>

        <div className="space-y-6">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full px-5 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:bg-white/10 transition-all duration-300"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-5 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:bg-white/10 transition-all duration-300"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 mt-8 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-2xl hover:from-pink-600 hover:to-purple-600 active:scale-95 transform transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {isRegister ? "Create Account" : "Sign In"}
        </button>

        <div className="text-center mt-6 pt-5 border-t border-white/20">
          <button
            type="button"
            className="text-sm text-purple-300 hover:text-purple-200 font-medium transition-all duration-200 hover:underline"
            onClick={() => {
              setIsRegister(!isRegister);
              setUsername("");
              setPassword("");
            }}
          >
            {isRegister
              ? "Already have an account? Sign in"
              : "Don't have an account? Sign up"}
          </button>
        </div>
      </form>
    </div>
  );
}
