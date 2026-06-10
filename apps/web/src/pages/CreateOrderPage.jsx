import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../lib/api';
import PriceChart from '../components/PriceChart';

export default function CreateOrderPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    item_name: '',
    description: '',
    budget: '',
    quantity: 1,
    delivery_timeline: '',
  });

  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [qr, setQr] = useState("");
  const [vendor, setVendor] = useState("");
  const [source, setSource] = useState("");
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  const descRef = useRef(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // 🔥 AUTO RESIZE TEXTAREA
  useEffect(() => {
    if (descRef.current) {
      descRef.current.style.height = "auto";
      descRef.current.style.height = descRef.current.scrollHeight + "px";
    }
  }, [form.description]);

  // 🚀 STEP 2 + ONE CLICK HANDLING
  useEffect(() => {
    const params = new URLSearchParams(location.search);

    const aiData = params.get("ai");
    const qrParam = params.get("qr");
    const auto = params.get("auto");

    // ⚡ ONE CLICK MODE
    if (qrParam && auto) {
      setQr(decodeURIComponent(qrParam));
      setSuccess(true);
      return;
    }

    // 🧠 AI AUTO FILL
    if (aiData) {
      const decoded = decodeURIComponent(aiData);

      const firstLine = decoded.split("\n")[0] || "";

      let item = "AI Suggested Item";
      if (firstLine.toLowerCase().includes("vendors")) {
        item = "Procurement Item";
      }

      setForm(prev => ({
        ...prev,
        description: decoded,
        item_name: item,
        budget: 50000,
        delivery_timeline: "5-7 days"
      }));
    }
  }, [location.search]);

  // 🤖 AI SUGGEST
  const handleAISuggest = async () => {
    if (!form.item_name) {
      setError("⚠️ Enter item name first");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data } = await api.post('/api/ai/chat', {
        message: `I need ${form.quantity} ${form.item_name}`
      });

      const aiText = data.reply;

      set('description', aiText);
      set('budget', 50000);
      set('delivery_timeline', "5-7 days");

    } catch (err) {
      setError("⚠️ AI unavailable — using manual input");
    } finally {
      setLoading(false);
    }
  };

  // 🚀 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setProcessing(true);

    try {
      const { data } = await api.post('/api/orders', {
        ...form,
        budget: Number(form.budget) || 0,
        quantity: Number(form.quantity) || 1,
      });

      setStep(2);

      setTimeout(() => {
        setQr(data.qrCode);
        setVendor(data.selectedVendor?.vendor);
        setSource(data.source);
        setStep(3);

        setTimeout(() => setSuccess(true), 500);

        setProcessing(false);
      }, 1200);

    } catch (err) {
      setError(err.response?.data?.error || '❌ Failed to create order');
      setProcessing(false);
    }
  };

  // 🎉 SUCCESS SCREEN
  if (success) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#0B0F14] text-white p-6">

        <div className="text-center animate-[scaleIn_0.5s_ease]">

          <div className="text-6xl mb-4">🎉</div>

          <h1 className="text-3xl font-bold mb-2">
            Order Confirmed!
          </h1>

          <p className="text-gray-400 mb-6">
            Show this QR code to confirm delivery.
          </p>

          {qr && (
            <div className="bg-white p-4 rounded-xl inline-block mb-6">
              <img src={qr} alt="QR Code" className="w-48 h-48" />
            </div>
          )}

          <button
            onClick={() => navigate('/dashboard')}
            className="bg-purple-600 px-6 py-3 rounded-xl hover:bg-purple-700 transition"
          >
            Go to Dashboard
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto text-white">

      <button onClick={() => navigate(-1)} className="mb-6 text-sm text-gray-400 hover:text-white">
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-6">Create Order</h1>

      {error && (
        <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {processing && (
        <div className="mb-4 text-center text-yellow-400 animate-pulse">
          ⏳ AI is analyzing procurement...
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          placeholder="Item Name"
          value={form.item_name}
          onChange={e => set('item_name', e.target.value)}
          className="input-field"
        />

        <textarea
          ref={descRef}
          placeholder="Description"
          value={form.description}
          onChange={e => set('description', e.target.value)}
          rows={5}
          className="input-field min-h-[140px] resize-none overflow-hidden"
        />

        <input
          type="number"
          placeholder="Budget"
          value={form.budget}
          onChange={e => set('budget', e.target.value)}
          className="input-field"
        />

        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={e => set('quantity', e.target.value)}
          className="input-field"
        />

        <input
          placeholder="Delivery timeline"
          value={form.delivery_timeline}
          onChange={e => set('delivery_timeline', e.target.value)}
          className="input-field"
        />

        <button
          type="button"
          onClick={handleAISuggest}
          className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          {loading ? "Thinking..." : "🤖 AI Suggest"}
        </button>

        <button
          type="submit"
          className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Submit Order
        </button>

      </form>
    </div>
  );
}
