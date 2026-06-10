import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import { PackageSearch, PlusCircle, ExternalLink, Trash2, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';

const STATUS_COLORS = {
  pending:    'text-amber-400 bg-amber-400/10 border-amber-400/20',
  processing: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  fulfilled:  'text-brand-400 bg-brand-400/10 border-brand-400/20',
  cancelled:  'text-red-400 bg-red-400/10 border-red-400/20',
};

const PAYMENT_COLORS = {
  unpaid:   'text-zinc-400 bg-zinc-400/10 border-zinc-400/20',
  escrowed: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  paid:     'text-brand-400 bg-brand-400/10 border-brand-400/20',
  refunded: 'text-red-400 bg-red-400/10 border-red-400/20',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    api.get('/api/orders').then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this order?')) return;
    setDeleting(id);
    try {
      await api.delete(`/api/orders/${id}`);
      setOrders(o => o.filter(x => x.id !== id));
    } catch {}
    setDeleting(null);
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 fade-up">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Orders</h1>
          <p className="text-sm text-zinc-500 mt-0.5">{orders.length} total orders</p>
        </div>
        <Link to="/orders/new" className="btn-primary flex items-center gap-2">
          <PlusCircle size={16} /> New Order
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 fade-up">
        {['all','pending','processing','fulfilled','cancelled'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={clsx('text-xs px-3 py-1.5 rounded-lg border font-medium transition-all capitalize',
              filter === s
                ? 'bg-brand-500/10 border-brand-500/30 text-brand-400'
                : 'border-zinc-700 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600'
            )}>
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-20 w-full rounded-2xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-16 fade-up">
          <PackageSearch size={40} className="text-zinc-700 mx-auto mb-3" />
          <p className="text-zinc-400 font-medium">No orders found</p>
          <p className="text-zinc-600 text-sm mt-1">Create your first order to get started</p>
          <Link to="/orders/new" className="btn-primary inline-flex items-center gap-2 mt-5">
            <PlusCircle size={15} /> Create Order
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(order => (
            <div key={order.id} className="card glass-hover fade-up flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
                <PackageSearch size={18} className="text-zinc-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-zinc-200 truncate">{order.item_name}</p>
                  <span className={clsx('status-badge border', STATUS_COLORS[order.status])}>
                    {order.status}
                  </span>
                  <span className={clsx('status-badge border', PAYMENT_COLORS[order.payment_status])}>
                    {order.payment_status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <span>Qty: {order.quantity}</span>
                  {order.budget > 0 && <span>Budget: ${order.budget}</span>}
                  <span>{new Date(order.created_at).toLocaleDateString()}</span>
                  {order.tx_id && (
                    <span className="flex items-center gap-1 font-mono text-brand-500">
                      <span>TxID: {order.tx_id.slice(0,8)}…</span>
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link to={`/orders/${order.id}`}
                  className="p-2 text-zinc-500 hover:text-brand-400 hover:bg-brand-400/10 rounded-lg transition-colors">
                  <ExternalLink size={15} />
                </Link>
                <button onClick={() => handleDelete(order.id)} disabled={deleting === order.id}
                  className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                  {deleting === order.id
                    ? <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                    : <Trash2 size={15} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
