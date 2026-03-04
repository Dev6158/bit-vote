# Bit-Vote

Bit-Vote is a blockchain-based voting system built using Solidity and Hardhat that demonstrates how decentralized ledgers can provide transparency and tamper resistance in digital elections.

## Problem Statement

Traditional digital voting systems rely on centralized databases which are vulnerable to manipulation, unauthorized access, and single points of failure.

Bit-Vote explores how blockchain can provide:

- Immutable vote records
- Transparent result verification
- Protection against vote tampering

## Key Features

- Voter registration and eligibility verification
- One-person-one-vote enforcement
- Election creation by admin
- Transparent vote tallying
- Immutable vote records

## Architecture

User Wallet (Metamask)
        |
Frontend (React + Ethers.js)
        |
Smart Contract (Solidity)
        |
Local Blockchain (Hardhat)

## Tech Stack

- Solidity
- Hardhat
- Ethers.js
- Node.js
- React (optional frontend)

## How to Run Locally

1. Clone the repository

git clone https://github.com/Dev6158/bit-vote.git

2. Install dependencies

npm install

3. Start local blockchain

npx hardhat node

4. Deploy contract

npx hardhat run scripts/deploy.js --network localhost

5. Run frontend

npm start

## Security Considerations

- Each address can vote only once
- Votes are permanently recorded on-chain
- Smart contract logic prevents vote modification

## Limitations

- Does not solve voter identity verification
- Does not prevent vote buying or coercion
- Gas costs make large-scale elections expensive

## Future Improvements

- Zero Knowledge voting
- Identity verification layer
- Layer-2 scaling

npx hardhat ignition deploy --network sepolia ignition/modules/Counter.ts
```
