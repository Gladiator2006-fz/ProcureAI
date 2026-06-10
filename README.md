# 🤖 Autonomous Procurement Agent

> AI-powered procurement platform secured by Algorand blockchain.

## Stack
- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Node.js + Express
- **Database/Auth**: Supabase
- **AI**: OpenAI GPT-4o-mini
- **Blockchain**: Algorand TestNet (via AlgoNode)

## Quick Start

### 1. Prerequisites
- Node.js 18+
- pnpm (`npm i -g pnpm`)
- Supabase account
- OpenAI API key

### 2. Setup
```bash
chmod +x setup.sh && ./setup.sh
```

### 3. Configure `.env` files
**apps/api/.env**
```
PORT=4000
SUPABASE_URL=...
SUPABASE_SERVICE_KEY=...
OPENAI_API_KEY=...
JWT_SECRET=any-random-string
```

**apps/web/.env**
```
VITE_API_URL=http://localhost:4000
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### 4. Setup Supabase DB
Run `apps/api/src/db/schema.sql` in your Supabase SQL editor.

### 5. Run
```bash
pnpm dev
```
- Frontend: http://localhost:5173
- API: http://localhost:4000

## Python Scripts (Algorand TestNet)
```bash
pip install py-algorand-sdk
python check_balance.py   # Check wallet balance
python send_algo.py       # Send ALGO transaction
```

## Architecture
```
Client (React) → API (Express) → Supabase DB
                             → OpenAI (AI Engine)
                             → Algorand TestNet (Payments)
```
