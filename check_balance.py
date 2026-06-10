from algosdk.v2client import algod

# Connect to Algorand TestNet
algod_address = "https://testnet-api.algonode.cloud"
client = algod.AlgodClient("", algod_address)

# Replace with YOUR wallet address
account = "X3WXCUK6DIVLKLS4NJRC5KTOXPHOY52AQY5XXZ32NUTD5DKEGTLT5VXXOE"

# Fetch account info
info = client.account_info(account)

# Print balance
print("Balance (microAlgos):", info['amount'])
print("Balance (ALGO):", info['amount'] / 1_000_000)