from algosdk.v2client import algod
from algosdk import transaction, mnemonic, account

# Connect to Algorand TestNet
algod_address = "https://testnet-api.algonode.cloud"
client = algod.AlgodClient("", algod_address)

# 🔐 YOUR SENDER MNEMONIC (replace this)
sender_mnemonic = "minor furnace merit offer before defy fade master need dune echo usage pen fragile wild kit priority actor slim pause wasp life opera able clinic"

# Receiver address (your 2nd wallet)
receiver = "Q6XABRJHUACGM5GNKIP3LU52OSBUCV6UXSTOSSWHC77JL75LCLMVP5BU5E"

# Convert mnemonic to private key
sender_private_key = mnemonic.to_private_key(sender_mnemonic)
sender_address = account.address_from_private_key(sender_private_key)

# Get suggested parameters
params = client.suggested_params()

# Create transaction (send 0.1 ALGO)
txn = transaction.PaymentTxn(
    sender=sender_address,
    sp=params,
    receiver=receiver,
    amt=100000,  # 0.1 ALGO
)

# Sign transaction
signed_txn = txn.sign(sender_private_key)

# Send transaction
tx_id = client.send_transaction(signed_txn)

print("Transaction sent! TxID:", tx_id)