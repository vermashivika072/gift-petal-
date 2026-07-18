'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function AIchatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Gift Petals AI. Ask me to find gifts like 'roses' or 'cakes' and I'll check our store for you!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    const userQuery = input; // Store it before clearing
    setInput('');
    setLoading(true);

    try {
      // Calling your Node.js backend which uses Gemini + Firestore
      const response = await fetch('http://localhost:8000/api/ai/find-gifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userQuery })
      });

      const matchedProducts = await response.json();

      let botResponseText = "";

      if (matchedProducts && matchedProducts.length > 0) {
        // Extract names from the products found in your database
        const productNames = matchedProducts.map(p => p.name).join(", ");
        botResponseText = `I found these in our shop that you might like: ${productNames}.`;
      } else {
        botResponseText = "I couldn't find any specific matches in our current stock. Try searching for flowers, cakes, or chocolates!";
      }

      const botMessage = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting to the store right now.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSendMessage();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[380px] rounded-[2rem] bg-[#f8efe3] shadow-2xl ring-1 ring-[#7b3f00]/20 flex flex-col h-[500px]">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 rounded-t-[2rem] bg-[#7b3f00] p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-bold">GP</div>
              <div>
                <p className="font-semibold">Gift Petals AI</p>
                <p className="text-xs text-[#f4e3d2]">Online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-2 text-white/80 transition hover:bg-white/20">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-[1.5rem] px-4 py-2.5 text-sm ${
                  msg.sender === 'user'
                    ? 'bg-[#7b3f00] text-white'
                    : 'bg-white text-[#5d3a1f] shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-[#5d3a1f] rounded-[1.5rem] px-4 py-2.5 shadow-sm">
                  <div className="flex gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#7b3f00] animate-bounce"></span>
                    <span className="h-2 w-2 rounded-full bg-[#7b3f00] animate-bounce delay-100"></span>
                    <span className="h-2 w-2 rounded-full bg-[#7b3f00] animate-bounce delay-200"></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-[#7b3f00]/10 bg-[#f8efe3] p-4 rounded-b-[2rem]">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about gifts..."
                className="flex-1 rounded-full bg-white px-4 py-3 text-sm text-[#5d3a1f] outline-none border border-[#7b3f00]/20 focus:border-[#7b3f00]"
              />
              <button
                onClick={handleSendMessage}
                disabled={loading}
                className="rounded-full bg-[#7b3f00] p-3 text-white transition hover:bg-[#8b4513] disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-3 rounded-full bg-[#7b3f00] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 active:scale-95">
        <MessageCircle size={20} />
        {open ? 'Close' : 'AI Gift Assistant'}
      </button>
    </div>
  );
}