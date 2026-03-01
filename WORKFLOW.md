# EcoFlow — How It Works

## Complete Workflow Guide

---

## 🎯 Overview

EcoFlow connects four key participants through smart contracts on BNB Chain:

1. **Projects** — Carbon offset projects (reforestation, renewable energy)
2. **Verifiers** — Validators who stake tokens to verify credits
3. **Traders** — Buyers and sellers of carbon credits
4. **Merchants** — Businesses collecting carbon tax at point of sale

---

## 📊 User Flows

### Flow 1: Project — Issuing Carbon Credits

```
┌─────────────┐    ┌──────────────┐    ┌─────────────────┐
│  Submit     │───▶│  Verification│───▶│  Mint Credit    │
│  Project    │    │  Period      │    │  NFTs           │
└─────────────┘    └──────────────┘    └────────┬────────┘
                                                │
                   ┌──────────────┐    ┌────────▼────────┐
                   │  Receive     │◀───│  List on        │
                   │  Payment     │    │  DEX            │
                   └──────────────┘    └─────────────────┘
```

**Step-by-Step:**
1. Project submits application with documentation
2. Uploads proof (satellite imagery, sensor data, audits)
3. Enters verification queue
4. Verifiers stake tokens and validate project
5. Upon consensus, credits minted as ERC-721 NFTs
6. Each NFT = 1 tonne CO₂ equivalent
7. Credits listed on DEX for trading
8. Project receives payment when credits sell

---

### Flow 2: Trader — Buying/Selling Credits

```
┌─────────────┐    ┌──────────────┐    ┌─────────────────┐
│  Browse     │───▶│  Review      │───▶│  Purchase       │
│  Credits    │    │  Provenance  │    │  Credits        │
└─────────────┘    └──────────────┘    └────────┬────────┘
                                                │
                   ┌──────────────┐    ┌────────▼────────┐
                   │  Retire or   │◀───│  Hold in        │
                   │  Trade       │    │  Portfolio      │
                   └──────────────┘    └─────────────────┘
```

**Step-by-Step:**
1. Trader browses available credits on DEX
2. Filters by project type, location, vintage
3. Reviews full provenance and verification history
4. Purchases credits (USDT transferred to seller)
5. Receives credit NFTs in wallet
6. Can hold for appreciation or offset purposes
7. Can resell on DEX at any time
8. Can retire credits (burn) for offset claims

---

### Flow 3: Merchant — Carbon Tax Collection

```
┌─────────────┐    ┌──────────────┐    ┌─────────────────┐
│  Customer   │───▶│  Collect     │───▶│  Auto-Purchase  │
│  Purchase   │    │  Carbon Tax  │    │  Credits        │
└─────────────┘    └──────────────┘    └────────┬────────┘
                                                │
                   ┌──────────────┐    ┌────────▼────────┐
                   │  Issue       │◀───│  Auto-Retire    │
                   │  Certificate │    │  Credits        │
                   └──────────────┘    └─────────────────┘
```

**Step-by-Step:**
1. Merchant integrates EcoFlow SDK
2. Customer makes purchase (flight, fuel, goods)
3. Carbon tax calculated based on emissions
4. Tax collected in USDT
5. Smart contract auto-purchases credits from DEX
6. Credits auto-retired (burned)
7. Customer receives offset certificate NFT
8. Merchant dashboard shows total impact

---

### Flow 4: Verifier — Validating Projects

```
┌─────────────┐    ┌──────────────┐    ┌─────────────────┐
│  Stake      │───▶│  Review      │───▶│  Cast           │
│  Tokens     │    │  Evidence    │    │  Vote           │
└─────────────┘    └──────────────┘    └────────┬────────┘
                                                │
                   ┌──────────────┐    ┌────────▼────────┐
                   │  Earn        │◀───│  Consensus      │
                   │  Rewards     │    │  Reached        │
                   └──────────────┘    └─────────────────┘
```

**Step-by-Step:**
1. Verifier stakes tokens to participate
2. Reviews project documentation and evidence
3. Casts vote (approve/reject with confidence score)
4. If consensus reached, credits minted
5. Correct voters earn staking rewards
6. Incorrect voters lose portion of stake (slashing)
7. Reputation score updated for future weight

---

## 🔄 Smart Contract Interactions

### CarbonCreditNFT.sol (ERC-721)

```
mintCredits(ProjectData data, uint256 tonnes) → tokenIds[]
├── Verify project is approved
├── Mint NFTs (1 per tonne)
├── Store provenance metadata
├── Emit CreditsMinted event
└── Return token IDs

retire(uint256 tokenId)
├── Verify caller owns credit
├── Burn NFT permanently
├── Record retirement on-chain
├── Emit CreditRetired event
└── Issue certificate
```

### CreditDEX.sol

```
list(uint256 tokenId, uint256 price)
├── Transfer NFT to DEX
├── Create listing
└── Emit CreditListed event

buy(uint256 listingId)
├── Transfer USDT (minus 2.5% fee)
├── Transfer NFT to buyer
├── Pay seller
└── Emit CreditSold event
```

### MerchantPayment.sol

```
collectCarbonTax(uint256 transactionId, uint256 emissions)
├── Calculate tax amount
├── Collect USDT from customer
├── Auto-purchase credits from DEX
├── Auto-retire credits
├── Mint certificate NFT to customer
└── Emit CarbonTaxCollected event
```

---

## 📱 Frontend Screens

| Screen | Purpose | Key Features |
|--------|---------|--------------|
| **Landing** | Hero + impact | Stats, featured projects |
| **Credit Explorer** | Discovery | Filter, search, provenance |
| **DEX Trading** | Marketplace | Buy/sell, order book |
| **Project Dashboard** | Issuers | Submit, track, earnings |
| **Merchant Portal** | Business | SDK, tax collection, reports |
| **Verifier Panel** | Validation | Stake, vote, earnings |
| **Impact Tracker** | Transparency | Global offset stats |

---

## 📈 Revenue Model

| Stream | Fee | Recipient |
|--------|-----|-----------|
| DEX Trading | 2.5% per trade | Protocol Treasury |
| Carbon Tax | 2% commission | Protocol Treasury |
| Verification | Staking rewards | Verifiers |
| Enterprise API | B2B License | Protocol Treasury |

---

## 🌐 BNB Chain Integration

- **Network:** BSC Testnet (Chain ID: 97)
- **RPC:** https://data-seed-prebsc-1-s1.binance.org:8545
- **Explorer:** https://testnet.bscscan.com

---

*Built for the BNB Chain Smart Builders Hackathon 2025 — RWA + Trading Track*
