import { useState } from 'react';
import api from '../lib/api';
import {
  Wallet, Search, Send, ArrowDownLeft, ArrowUpRight,
  RefreshCw, AlertCircle, CheckCircle, ExternalLink, Copy
} from 'lucide-react';
import clsx from 'clsx';

export default function WalletPage() {
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState(null);
  const [txns, setTxns] = useState([]);
  const [checkLoading, setCheckLoading] = useState(false);
  const [sendForm, setSendForm] = useState({ mnemonic: '', receiver: '', amount: '' });
  const [sendLoading, setSendLoading] = useState(false);
  const [sendResult, setSendResult] = useState(null);
  const [error, setError] = useState('');

  const checkBalance = async () => {
    if (!address.trim()) return;
    setCheckLoading(true);
    setBalance(null);
    setTxns([]);
    setError('');
    try {
      const [balRes, txRes] = await Promise.all([
        api.get(`/api/wallet/balance?address=${address.trim()}`),
        api.get(`/api/wallet/transactions?address=${address.trim()}&limit=8`),
      ]);
      setBalance(balRes.data);
      setTxns(txRes.data);
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to fetch balance. Check the address.');
    } finally {
      setCheckLoading(false);
    }
  };

  const sendAlgo = async () => {
    if (!sendForm.mnemonic || !sendForm.receiver || !sendForm.amount) return;
    setSendLoading(true);
    setSendResult(null);
    setError('');
    try {
      const { data } = await api.post('/api/wallet/send', {
        senderMnemonic: sendForm.mnemonic,
        receiverAddress: sendForm.receiver,
        amountAlgo: Number(sendForm.amount),
      });
      setSendResult(data);
      setSendForm(f => ({ ...f, mnemonic: '', amount: '' }));
    } catch (e) {
      setError(e.response?.data?.error || 'Transaction failed. Check your details.');
    } finally {
      setSendLoading(false);
    }
  };

  const copy = (text) => navigator.clipboard.writeText(text);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-7 fade-up">
        <h1 className="text-2xl font-bold text-zinc-100 flex items-center gap-2">
          <Wallet size={22} className="text-amber-400" /> Algorand Wallet
        </h1>
        <p className="text-sm text-zinc-500 mt-1">Check balances and send ALGO on TestNet</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-5 text-red-400 text-sm fade-up">
          <AlertCircle size={15} /> {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Check Balance */}
        <div className="space-y-4">
          <div className="card fade-up">
            <h2 className="text-sm font-semibold text-zinc-300 flex items-center gap-2 mb-4">
              <Search size={15} className="text-amber-400" /> Check Balance
            </h2>
            <input
              value={address}
              onChange={e => setAddress(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && checkBalance()}
              placeholder="Algorand wallet address…"
              className="input-field font-mono text-xs mb-3"
            />
            <button onClick={checkBalance} disabled={!address || checkLoading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
              {checkLoading
                ? <RefreshCw size={15} className="animate-spin" />
                : <><Search size={15} /> Check Balance</>}
            </button>

            {balance && (
              <div className="mt-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-700/40 fade-up">
                <p className="text-xs text-zinc-500 mb-1">Balance</p>
                <p className="text-3xl font-bold text-amber-400 font-mono">{balance.algo.toFixed(4)}</p>
                <p className="text-xs text-zinc-500 mt-0.5 font-mono">{balance.microAlgos.toLocaleString()} µALGO</p>
                <a href={`https://testnet.algoexplorer.io/address/${address}`}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-3 text-xs text-brand-400 hover:underline flex items-center gap-1">
                  View on AlgoExplorer <ExternalLink size={11} />
                </a>
              </div>
            )}
          </div>

          {/* Transaction history */}
          {txns.length > 0 && (
            <div className="card fade-up">
              <h2 className="text-sm font-semibold text-zinc-300 mb-3">Recent Transactions</h2>
              <div className="space-y-2">
                {txns.map((tx, i) => {
                  const isOut = tx.sender === address;
                  const amt = tx['payment-transaction']?.amount || 0;
                  return (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-zinc-800/60 last:border-0">
                      <div className={clsx('w-7 h-7 rounded-lg flex items-center justify-center',
                        isOut ? 'bg-red-500/10 text-red-400' : 'bg-brand-500/10 text-brand-400')}>
                        {isOut ? <ArrowUpRight size={13} /> : <ArrowDownLeft size={13} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-mono text-zinc-400 truncate">{tx.id?.slice(0,12)}…</p>
                        <p className="text-[10px] text-zinc-600">{new Date(tx['round-time'] * 1000).toLocaleDateString()}</p>
                      </div>
                      <p className={clsx('text-xs font-mono font-semibold', isOut ? 'text-red-400' : 'text-brand-400')}>
                        {isOut ? '-' : '+'}{(amt / 1_000_000).toFixed(4)} ALGO
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Send ALGO */}
        <div className="card fade-up">
          <h2 className="text-sm font-semibold text-zinc-300 flex items-center gap-2 mb-4">
            <Send size={15} className="text-brand-400" /> Send ALGO
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-zinc-400 mb-1.5 block">Sender Mnemonic *</label>
              <textarea
                value={sendForm.mnemonic}
                onChange={e => setSendForm(f => ({ ...f, mnemonic: e.target.value }))}
                placeholder="25-word mnemonic phrase…"
                rows={3}
                className="input-field text-xs font-mono resize-none"
              />
              <p className="text-[10px] text-zinc-600 mt-1">⚠ Never share your mnemonic in production. TestNet only.</p>
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-400 mb-1.5 block">Receiver Address *</label>
              <input
                value={sendForm.receiver}
                onChange={e => setSendForm(f => ({ ...f, receiver: e.target.value }))}
                placeholder="ALGO wallet address…"
                className="input-field font-mono text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-400 mb-1.5 block">Amount (ALGO) *</label>
              <input
                type="number"
                value={sendForm.amount}
                onChange={e => setSendForm(f => ({ ...f, amount: e.target.value }))}
                placeholder="0.1"
                min="0.001"
                step="0.001"
                className="input-field"
              />
            </div>
            <button onClick={sendAlgo}
              disabled={!sendForm.mnemonic || !sendForm.receiver || !sendForm.amount || sendLoading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
              {sendLoading
                ? <RefreshCw size={15} className="animate-spin" />
                : <><Send size={15} /> Send Transaction</>}
            </button>
          </div>

          {sendResult && (
            <div className="mt-4 p-4 rounded-xl bg-brand-500/5 border border-brand-500/20 fade-up">
              <div className="flex items-center gap-2 text-brand-400 mb-2">
                <CheckCircle size={15} /> <span className="text-sm font-medium">Transaction Sent!</span>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-mono text-zinc-400 truncate flex-1">{sendResult.txId}</p>
                <button onClick={() => copy(sendResult.txId)}
                  className="text-zinc-500 hover:text-brand-400 transition-colors"><Copy size={12} /></button>
              </div>
              <a href={`https://testnet.algoexplorer.io/tx/${sendResult.txId}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-2 text-xs text-brand-400 hover:underline flex items-center gap-1">
                View on AlgoExplorer <ExternalLink size={11} />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
