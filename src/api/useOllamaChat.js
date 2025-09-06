import { useState } from "react";

export const useOllamaChat = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (message) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "devseek",
          messages: [{ role: "user", content: message }],
        }),
      });
      const data = await response.json();
      setLoading(false);
      return data.message.content;
    } catch  {
      setLoading(false);
      setError("Error al conectar con Ollama.");
      return null;
    }
  };

  return { sendMessage, loading, error };
};

export default useOllamaChat;