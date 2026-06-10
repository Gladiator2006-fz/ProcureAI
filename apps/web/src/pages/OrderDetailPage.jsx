import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import {
  ArrowLeft, PackageSearch, CheckCircle, Clock, XCircle,
  Link2, Wallet, Sparkles, AlertTriangle
} from 'lucide-react';
import clsx from 'clsx';

const STATUS_STEPS = ['pending', 'processing', 'fulfilled'];
const STATUS_ICONS = {
  pending:    Clock,
  processing: Sparkles,
  fulfilled:  CheckCircle,
  cancelled:  XCircle,
};
const STATUS_COLORS = {
  pending:    'text-amber-400 bg-amber-400/10 border-amber-400/20',
  processing: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  fulfilled:  'text-brand-400 bg-brand-400/10 border-brand-400/20',
  cancelled:  'text-red-400 bg-red-400/10 border-red-400/20',
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    api.get(`/api/orders/${id}`).then(r => setOrder(r.data)).catch(() => navigate('/orders'))
      .finally(() => setLoading(false));
  }, [id]);

  const updateStatus = async (status) => {
    setUpdating(true);
    const { data } = await api.patch(`/api/orders/${id}`, { status });
    setOrder(data);
    setUpdating(false);
  };

  if (loading) return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="space-y-4">
        {[1,2,3].map(i => <div key={i} className="skeleton h-24 w-full rounded-2xl" />)}
      </div>
    </div>
  );

  if (!order) return null;

  const StatusIcon = STATUS_ICONS[order.status];
  const stepIdx = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <button onClick={() => navigate('/orders')}
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 text-sm mb-6 transition-colors">
        <ArrowLeft size={15} /> Back to Orders
      </button>

      {/* Header */}
      <div className="card mb-5 fade-up">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
            <PackageSearch size={22} className="text-zinc-400" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-zinc-100">{order.item_name}</h1>
            {order.description && <p className="text-sm text-zinc-400 mt-0.5">{order.description}</p>}
            <div className="flex items-center gap-3 mt-2">
              <span className={clsx('status-badge border flex items-center gap-1', STATUS_COLORS[order.status])}>
                <StatusIcon size={11} /> {order.status}
              </span>
              <span className="text-xs text-zinc-500 font-mono">ID: {order.id.slice(0,8)}…</span>
              <span className="text-xs text-zinc-500">{new Date(order.created_at).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress timeline */}
      {order.status !== 'cancelled' && (
        <div className="card mb-5 fade-up">
          <h2 className="text-sm font-semibold text-zinc-300 mb-5">Order Progress</h2>
          <div className="flex items-center gap-0">
            {STATUS_STEPS.map((step, i) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={clsx('w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all',
                    i <= stepIdx
                      ? 'border-brand-500 bg-brand-500/20 text-brand-400'
                      : 'border-zinc-700 bg-zinc-800 text-zinc-600'
                  )}>
                    {i < stepIdx ? <CheckCircle size={14} /> : i + 1}
                  </div>
                  <p className={clsx('text-[10px] mt-1.5 capitalize font-medium',
                    i <= stepIdx ? 'text-brand-400' : 'text-zinc-600')}>
                    {step}
                  </p>
                </div>
                {i < STATUS_STEPS.length - 1 && (
                  <div className={clsx('flex-1 h-0.5 mx-2 mb-5 rounded-full transition-all',
                    i < stepIdx ? 'bg-brand-500' : 'bg-zinc-700')} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-4 mb-5 fade-up">
        {[
          { label: 'Quantity',    value: order.quantity },
          { label: 'Budget',      value: order.budget > 0 ? `$${order.budget.toLocaleString()}` : 'Not set' },
          { label: 'Payment',     value: order.payment_status },
          { label: 'Timeline',    value: order.delivery_timeline || 'Not specified' },
        ].map(({ label, value }) => (
          <div key={label} className="card">
            <p className="text-xs text-zinc-500 mb-1">{label}</p>
            <p className="font-semibold text-zinc-200 capitalize">{value}</p>
          </div>
        ))}
      </div>

      {/* Blockchain info */}
      {order.tx_id && (
        <div className="card mb-5 border-brand-500/20 bg-brand-500/5 fade-up">
          <div className="flex items-center gap-2 mb-2">
            <Link2 size={15} className="text-brand-400" />
            <h2 className="text-sm font-semibold text-brand-300">Blockchain Transaction</h2>
          </div>
          <a href={`https://testnet.algoexplorer.io/tx/${order.tx_id}`} target="_blank" rel="noopener noreferrer"
            className="text-xs font-mono text-brand-400 hover:underline break-all">
            {order.tx_id}
          </a>
        </div>
      )}

      {/* AI suggestions */}
      {order.ai_suggestions && (
        <div className="card mb-5 border-purple-500/20 bg-purple-500/5 fade-up">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={15} className="text-purple-400" />
            <h2 className="text-sm font-semibold text-purple-300">AI Analysis</h2>
          </div>
          <div className="text-xs text-zinc-400 space-y-1">
            {order.ai_suggestions.risk_reason && (
              <p className="flex items-start gap-1.5">
                <AlertTriangle size={11} className="mt-0.5 text-amber-400 shrink-0" />
                {order.ai_suggestions.risk_reason}
              </p>
            )}
            {order.ai_suggestions.tips?.map((t, i) => (
              <p key={i} className="flex items-start gap-1.5">
                <span className="text-brand-500 shrink-0">·</span> {t}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      {order.status !== 'cancelled' && order.status !== 'fulfilled' && (
        <div className="card fade-up">
          <h2 className="text-sm font-semibold text-zinc-300 mb-3">Update Status</h2>
          <div className="flex gap-3 flex-wrap">
            {order.status === 'pending' && (
              <button onClick={() => updateStatus('processing')} disabled={updating}
                className="btn-primary flex items-center gap-2">
                <Sparkles size={14} /> Mark Processing
              </button>
            )}
            {order.status === 'processing' && (
              <button onClick={() => updateStatus('fulfilled')} disabled={updating}
                className="btn-primary flex items-center gap-2">
                <CheckCircle size={14} /> Mark Fulfilled
              </button>
            )}
            <button onClick={() => updateStatus('cancelled')} disabled={updating}
              className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-sm font-medium transition-all flex items-center gap-2">
              <XCircle size={14} /> Cancel Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
