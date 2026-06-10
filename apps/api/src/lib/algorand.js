const algosdk = require('algosdk');

const ALGOD_URL = process.env.ALGORAND_NODE_URL || 'https://testnet-api.algonode.cloud';
const INDEXER_URL = process.env.ALGORAND_INDEXER_URL || 'https://testnet-idx.algonode.cloud';

// Mirrors the check_balance.py approach — empty token for AlgoNode public API
const algodClient = new algosdk.Algodv2('', ALGOD_URL, '');
const indexerClient = new algosdk.Indexer('', INDEXER_URL, '');

/**
 * Check balance for a given Algorand address.
 * Mirrors check_balance.py logic.
 */
async function checkBalance(address) {
  const info = await algodClient.accountInformation(address).do();
  return {
    microAlgos: info.amount,
    algo: info.amount / 1_000_000,
  };
}

/**
 * Send ALGO from one account to another.
 * Mirrors send_algo.py logic.
 */
async function sendAlgo({ senderMnemonic, receiverAddress, amountAlgo }) {
  const senderKey = algosdk.mnemonicToSecretKey(senderMnemonic);
  const params = await algodClient.getTransactionParams().do();

  const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
    from: senderKey.addr,
    to: receiverAddress,
    amount: Math.round(amountAlgo * 1_000_000), // convert ALGO -> microAlgos
    suggestedParams: params,
  });

  const signedTxn = txn.signTxn(senderKey.sk);
  const { txId } = await algodClient.sendRawTransaction(signedTxn).do();

  return { txId, sender: senderKey.addr };
}

/**
 * Create an escrow-style multi-sig or logic-sig for order payments.
 * For now uses a simple locked payment model.
 */
async function createEscrowTransaction({ buyerMnemonic, escrowAddress, amountAlgo, orderId }) {
  const buyerKey = algosdk.mnemonicToSecretKey(buyerMnemonic);
  const params = await algodClient.getTransactionParams().do();

  const note = new TextEncoder().encode(`procurement:${orderId}`);

  const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
    from: buyerKey.addr,
    to: escrowAddress,
    amount: Math.round(amountAlgo * 1_000_000),
    note,
    suggestedParams: params,
  });

  const signedTxn = txn.signTxn(buyerKey.sk);
  const { txId } = await algodClient.sendRawTransaction(signedTxn).do();

  return { txId, escrowAddress, amountAlgo };
}

/**
 * Get transaction history for an address via Indexer.
 */
async function getTransactionHistory(address, limit = 10) {
  const result = await indexerClient
    .lookupAccountTransactions(address)
    .limit(limit)
    .do();
  return result.transactions || [];
}

module.exports = { algodClient, checkBalance, sendAlgo, createEscrowTransaction, getTransactionHistory };
