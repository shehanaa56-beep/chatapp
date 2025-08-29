import React from "react";
import ChatWindow from "./components/ChatWindow";
import ContactsList from "./components/ContactsList";
import Notifications from "./components/Notifications";
import { useChat } from "./hooks/useChat";
import "./App.css";

function App() {
  const { messages, notifications, sendMessage } = useChat("ws://localhost:4000");

  return (
    <div className="app">
      <h1>💬 Chat App (WebSocket)</h1>
      <div className="chat-app">
        <ContactsList contacts={["Alice", "Bob", "Charlie"]} />
        <ChatWindow messages={messages} sendMessage={sendMessage} />
        <Notifications notifications={notifications} />
      </div>
    </div>
  );
}

export default App;

