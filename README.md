# 🌿 EcoFlow — Autonomous Carbon Credit Treasury

> **The Future of Carbon Markets on BNB Chain**

EcoFlow is a decentralized platform for verified carbon credit issuance, trading, and retirement built on BNB Smart Chain (BSC Testnet). It brings transparency, liquidity, and trust to the carbon credit market through NFT-based credits, community-driven verification, and a dedicated DEX.

## 🏗️ Architecture

```
┌──────────────┐     ┌──────────────┐     ┌──────────────────┐
│   Vue 3 UI   │────▶│  Express API │────▶│  BSC Testnet      │
│  TailwindCSS │     │  PostgreSQL  │     │  Smart Contracts  │
└──────────────┘     └──────────────┘     └──────────────────┘
```

### Smart Contracts (Solidity)
- **CarbonCreditNFT** — ERC-721 token representing verified carbon credits with full provenance metadata
- **CreditDEX** — Decentralized exchange for trading carbon credit NFTs with 2.5% fee
- **MerchantPayment** — Point-of-sale carbon tax integration with automatic credit retirement

### Backend
- **Express.js** REST API with blockchain event indexing
- **PostgreSQL** for off-chain data and analytics
- **ethers.js** for contract interaction

### Frontend
- **Vue 3** with Composition API
- **TailwindCSS** for styling
- **Web3 wallet** integration (MetaMask)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- MetaMask with BSC Testnet configured

### Setup

```bash
# Clone
git clone https://github.com/dodevs/ecoflow.git
cd ecoflow

# Install dependencies
npm install

# Smart contracts
cd contracts
npx hardhat compile
npx hardhat deploy --network bscTestnet

# Backend
cd ../backend
cp .env.example .env
npm install
npm run migrate
npm start

# Frontend
cd ../frontend
npm install
npm run dev
```

## 📊 Platform Metrics (Demo)

| Metric | Value |
|--------|-------|
| CO₂ Offset | 45,200 tonnes |
| Credits Minted | 2,750 |
| Carbon Tax Collected | $493,000 |
| Active Projects | 128 |

## 💰 Business Model

- **2.5%** DEX trading fee on every carbon credit trade
- **2.0%** merchant carbon tax commission
- **Verification staking** — verifiers stake tokens; slashing for bad actors
- **Enterprise API** — premium access for corporate offset procurement

## 🗺️ Roadmap

| Quarter | Milestone |
|---------|-----------|
| Q1 2025 | MVP launch, BSC Testnet, BNB Hackathon |
| Q2 2025 | Mainnet deploy, Verra/Gold Standard integration, security audit |
| Q3 2025 | Merchant SDK, mobile app, enterprise pilots |
| Q4 2025 | Compliance market bridge, cross-chain, DAO governance |

## 🌍 The Problem We Solve

The $2B voluntary carbon credit market is opaque, fragmented, and plagued by fraud — 90% of credits are low quality. EcoFlow brings blockchain-based transparency, decentralized verification, and instant liquidity to create a trusted carbon market.

## 👥 Team

**Faheem Khan** — Founder & Lead Developer @ [Dodevs Agency](https://dodevs.com)

## 📄 Pitch Deck

Open `PITCH_DECK.html` in a browser for the full presentation. Print to PDF for a shareable deck.

## 📜 License

MIT

---

**Built with 💚 on BNB Chain**
