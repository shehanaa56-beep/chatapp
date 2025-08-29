import { useState, useEffect, useRef } from "react";

export const useChat = (serverUrl = "ws://localhost:4000") => {
  const [messages, setMessages] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const ws = useRef(null);

  useEffect(() => {
    // Connect to WebSocket server
    ws.current = new WebSocket(serverUrl);

    ws.current.onopen = () => {
      console.log("✅ Connected to WebSocket server");
    };

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data.type === "message") {
          setMessages((prev) => [...prev, data.payload]);
        } else if (data.type === "notification") {
          setNotifications((prev) => [...prev, data.payload]);
        }
      } catch (err) {
        console.error("Invalid message from server:", event.data);
      }
    };

    ws.current.onclose = () => {
      console.log("❌ Disconnected from WebSocket server");
    };

    return () => {
      if (ws.current) ws.current.close();
    };
  }, [serverUrl]);

  const sendMessage = (text) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ type: "message", payload: { text } }));
    }
  };

  return { messages, notifications, sendMessage };
};
