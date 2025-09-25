import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import Login from './components/Login';
import Chat from './components/Chat';

const SERVER = 'http://localhost:4000'; // backend server

export default function App() {
  const [socket, setSocket] = useState(null);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    const s = io(SERVER);
    setSocket(s);
    return () => s.disconnect();
  }, []);

  if (!socket) return <div className="flex items-center justify-center h-screen">Connecting...</div>;
  if (!username) return <Login socket={socket} onLogin={setUsername} />;

  return <Chat socket={socket} username={username} onLogout={() => setUsername(null)} />;
}
