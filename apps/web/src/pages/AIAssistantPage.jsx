import { useState, useEffect, useRef } from 'react';
import api from '../lib/api';
import { Bot, Send, User, Loader } from 'lucide-react';
import clsx from 'clsx';

export default function AIAssistantPage() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hi! I'm your AI Procurement Assistant 🚀\nTell me what you need — I’ll suggest vendors, pricing, and delivery insights."
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();

    setMessages(m => [...m, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/api/ai/chat', {
        message: userMsg
      });

      const parsed = res?.data?.reply;

      let formatted = "⚠️ No response from AI";

      if (parsed) {
        formatted = `
🏢 Vendors: ${parsed.vendors.join(", ")}

💰 Unit Cost: ₹${parsed.unit_cost}
📦 Total Cost: ₹${parsed.total_cost}
🔢 Quantity: ${parsed.quantity}

🚚 Delivery: ${parsed.delivery_time}
⚠️ Risk: ${parsed.risk}
`;
      }

      setMessages(m => [
        ...m,
        {
          role: 'assistant',
          content: formatted,
          source: res?.data?.source
        }
      ]);

    } catch (err) {
      setMessages(m => [
        ...m,
        {
          role: 'assistant',
          content: "⚠️ Backend not reachable or error occurred"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0B0F14] text-white">

      {/* HEADER */}
      <div className="px-8 py-5 border-b border-white/10 flex items-center gap-3">
        <Bot className="text-purple-400" />
        <h1 className="font-semibold text-lg">AI Procurement Assistant</h1>
      </div>

      {/* CHAT */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={clsx(
              'flex items-end gap-3',
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Bot size={16} />
              </div>
            )}

            <div
              className={clsx(
                'max-w-[70%] p-3 rounded-2xl text-sm whitespace-pre-line',
                msg.role === 'user'
                  ? 'bg-green-600 text-white'
                  : 'bg-white/5 border border-white/10 text-gray-200'
              )}
            >
              <div>
                {msg.content}

                {/* 🔴 ORACLE BADGE */}
                {msg.source === "ORACLE_API" && (
                  <div className="text-xs text-red-400 mt-2">
                    🔴 Oracle ERP Data
                  </div>
                )}

                {/* 🛒 CREATE ORDER */}
                {msg.role === 'assistant' && msg.source === "ORACLE_API" && (
                  <button
                    onClick={() => {
                      const encoded = encodeURIComponent(msg.content);
                      window.location.href = `/orders/new?ai=${encoded}`;
                    }}
                    className="mt-3 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm transition"
                  >
                    🛒 Create Order
                  </button>
                )}

                {/* ⚡ ONE CLICK BUY */}
                {msg.role === 'assistant' && msg.source === "ORACLE_API" && (
                  <button
                    onClick={async () => {
                      try {
                        const res = await fetch('/api/orders', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify({
                            item_name: "AI Procurement",
                            description: msg.content,
                            budget: 50000,
                            quantity: 1,
                            delivery_timeline: "5-7 days"
                          })
                        });

                        const data = await res.json();

                        window.location.href = `/orders/new?qr=${encodeURIComponent(data.qrCode)}&auto=true`;

                      } catch (err) {
                        alert("⚠️ Auto procurement failed");
                      }
                    }}
                    className="mt-2 bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg text-sm transition"
                  >
                    ⚡ One Click Buy
                  </button>
                )}

              </div>
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <User size={16} />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-purple-400 text-sm">
            <Loader className="animate-spin" size={16} />
            🤖 AI is thinking...
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* INPUT */}
      <div className="p-4 border-t border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="flex gap-2">

          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-purple-500"
            placeholder="Type your requirement..."
          />

          <button
            onClick={send}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-xl transition"
          >
            <Send size={16} />
          </button>

        </div>
      </div>
    </div>
  );
}
