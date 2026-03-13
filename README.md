# Cybabot - AI Trading Bot Builder

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-cyan" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License">
  <img src="https://img.shields.io/badge/Stack-Next.js+Supabase-black" alt="Stack">
</p>

**Cybabot** is the ultimate agentic AI trading bot builder. Describe your trading strategy in plain English, and our 5-agent AI system will research, backtest, and deploy it automatically.

## Features

- 🤖 **5-Agent AI Research System**: Hypothesis Designer → Data Scout → Backtesting Agent → Performance Analysis → Notebook Assembler
- 💬 **Natural Language Interface**: Describe strategies in plain English
- 📊 **Advanced Backtesting**: Monte Carlo, walk-forward analysis, overfitting detection
- 📈 **Professional Templates**: 10+ pre-built strategies (RSI, MACD, ICT, Grid, Breakout, etc.)
- 🚀 **One-Click Deploy**: Generate TradingView alerts and connect to brokers
- 🔒 **Secure Authentication**: Supabase Auth with Google + Email + Magic Link

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Supabase (Postgres, Auth, Storage)
- **AI**: Grok API (xAI), OpenAI, Anthropic Claude
- **Charts**: TradingView Lightweight Charts, Recharts, Plotly

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase account
- Grok API key or OpenAI API key

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/cybabot.git
cd cybabot

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your API keys

# Run development server
npm run dev
```

### Environment Variables

See [.env.example](.env.example) for required environment variables.

## Project Structure

```
cybabot/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/            # API routes
│   │   ├── auth/           # Authentication pages
│   │   ├── dashboard/       # Main dashboard
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Landing page
│   ├── components/         # React components
│   │   └── ui/             # shadcn/ui components
│   └── lib/                # Utility functions
├── supabase/
│   └── schema.sql          # Database schema
├── public/                 # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
└── DEPLOY.md              # Deployment guide
```

## Usage

1. **Sign Up**: Create an account using Google or email
2. **Describe Strategy**: Type your trading idea in the chat
3. **AI Research**: Watch the 5 agents analyze and develop your strategy
4. **Review Results**: See backtest results, performance metrics
5. **Export Code**: Get production-ready Pine Script, Python, or MQL5 code
6. **Deploy**: Connect to TradingView or your broker

## Pricing

| Tier | Price | Features |
|------|-------|----------|
| Free | $0 | 5 AI/day, 1 workspace, basic templates |
| Premium | $29/mo | Unlimited AI, 10 workspaces, full backtesting |
| Ultra | $79/mo | Everything + live trading, API access |

## Documentation

- [Deployment Guide](DEPLOY.md)
- [API Reference](docs/api.md)
- [Template Guide](docs/templates.md)

## Contributing

Contributions are welcome! Please read our [contributing guidelines](CONTRIBUTING.md) first.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Disclaimer

Trading financial instruments carries significant risk. Always backtest strategies thoroughly and trade with caution. Cybabot is for educational purposes only.

---

<p align="center">
  <strong>Turn your trading ideas into automated bots with Cybabot</strong>
  <br>
  <a href="https://cybabot.dev">Website</a> • <a href="https://discord.gg/cybabot">Discord</a> • <a href="https://twitter.com/cybabot">Twitter</a>
</p>
