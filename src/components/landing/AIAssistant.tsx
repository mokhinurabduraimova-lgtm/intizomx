import { useState } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer free",
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: newMessages,
        }),
      });

      const data = await response.json();
      const botReply = data.choices?.[0]?.message?.content || "Javob berishda xatolik yuz berdi";
      setMessages([...newMessages, { role: "assistant", content: botReply }]);
    } catch (error) {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Internet aloqasini tekshiring yoki keyinroq urinib ko'ring." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-96 border rounded-lg p-4">
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`p-2 rounded-lg ${msg.role === "user" ? "bg-blue-100 ml-auto text-right" : "bg-gray-100"} max-w-xs`}>
            {msg.content}
          </div>
        ))}
        {loading && <div className="bg-gray-100 p-2 rounded-lg">Yozmoqda...</div>}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Xabar yozing..."
          className="flex-1 border rounded-lg px-3 py-2"
        />
        <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2 rounded-lg">
          Yuborish
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
