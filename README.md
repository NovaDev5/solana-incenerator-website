<p align="center">
  <img src="https://img.shields.io/badge/Solana-Mainnet-9945FF?style=for-the-badge&logo=solana&logoColor=white" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
</p>

# 🔥 SolBurner

**Reclaim SOL by burning worthless dust token accounts.**

SolBurner scans your Solana wallet for token accounts worth ≤ $1, lets you select which ones to close, and recovers the ~0.00204 SOL rent deposit from each — all in a single transaction.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 **Dust Detection** | Automatically scans your wallet and identifies token accounts worth $1 or less using real-time wallet portfolio fetch |
| 🔥 **Batch Burning** | Close multiple token accounts in a single transaction — select all or pick individually |
| 💰 **SOL Recovery** | Each closed account returns ~0.00204 SOL in rent. Burn 100 dust tokens and recover ~0.2 SOL |
| 🔒 **Non-Custodial** | Your keys never leave your wallet. All transactions are signed client-side |
| 🌙 **Dark / Light Mode** | Fully themed UI with smooth toggle between dark and light modes |
| 📱 **Responsive** | Works seamlessly on desktop and mobile devices |

---

## 🏗️ Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS + Framer Motion animations
- **Wallet:** [Reown AppKit](https://reown.com/appkit) (Phantom, Solflare, and 300+ wallets)
- **Solana SDK:** `@solana/web3.js` + `@solana/spl-token`
- **Pricing:**  Solana Tracker API v2
- **Notifications:** Sonner

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18
- A [Reown Cloud](https://cloud.reown.com/) project ID

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd solburner

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_REOWN_PROJECT_ID` | ✅ | Your Reown Cloud project ID for wallet connectivity |

### Development

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📂 Project Structure

```
src/
├── components/
│   ├── BurnPanel.tsx        # Burn action bar with SOL recovery estimate
│   ├── BurnSuccess.tsx      # Post-burn success screen with tx link
│   ├── Header.tsx           # App header with wallet button & theme toggle
│   ├── Preloader.tsx        # Initial loading animation
│   ├── ThemeToggle.tsx      # Dark/light mode switch
│   ├── TokenList.tsx        # Selectable list of dust token accounts
│   ├── WalletButton.tsx     # Reown AppKit wallet connect button
│   └── ui/                  # Minimal UI primitives (sonner, tooltip)
├── hooks/
│   └── useTheme.ts          # Theme state management
├── lib/
│   └── utils.ts             # Tailwind merge utility
├── pages/
│   ├── Index.tsx            # Main application page
│   └── NotFound.tsx         # 404 page
├── App.tsx                  # Router + providers
├── main.tsx                 # Entry point
└── index.css                # Design tokens & global styles
```

---

## 🔧 How It Works

```
┌──────────────┐     ┌───────────────┐     ┌──────────────┐
│  Connect      │────▶│  Scan Wallet  │────▶│  Select &    │
│  Wallet       │     │  for Dust     │     │  Burn Tokens │
└──────────────┘     └───────────────┘     └──────────────┘
                            │                      │
                     Solana Tracker API      createCloseAccount
                     Token Metadata         Instructions (batched)
```

1. **Connect** — User connects via Reown AppKit (supports Phantom, Solflare, and 100+ wallets)
2. **Scan** — Fetches all SPL token accounts, prices them via Solana Tracker API, filters for ≤ $1 value
3. **Select** — User picks which accounts to close (select all or individual)
4. **Burn** — Builds a single transaction with `closeAccount` instructions and sends it for signing
5. **Recover** — Rent SOL (~0.00204 per account) is returned to the wallet

---

## 🛡️ Security

- **Non-custodial:** Private keys never leave the user's wallet
- **Client-side only:** no data collection
- **Open source:** Full transparency — audit the code yourself
- **Rent recovery only:** Closing empty token accounts is a native Solana operation

---

## 📄 License

This project is open source. Use at your own risk.

---

<p align="center">
  <sub>Built by NOVE Dev for the Solana community</sub>
</p>
