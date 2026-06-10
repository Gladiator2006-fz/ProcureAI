#!/usr/bin/env bash
set -e
echo "==> Copying .env files..."
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
echo ""
echo "==> Fill in your credentials in apps/api/.env and apps/web/.env"
echo ""
echo "==> Installing dependencies (requires pnpm)..."
pnpm install
echo ""
echo "==> Done. Run: pnpm dev"
