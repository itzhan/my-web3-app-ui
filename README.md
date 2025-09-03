# TSender - Multi-Token Sender DApp

A modern Web3 decentralized application built with Next.js that allows users to send ERC20 tokens to multiple recipients in a single transaction. This DApp provides an efficient and cost-effective solution for token distribution, airdrops, and batch transfers.

## ✨ Features

- **Multi-Recipient Token Transfers**: Send tokens to multiple addresses in one transaction
- **ERC20 Token Support**: Works with any standard ERC20 token
- **Wallet Integration**: Seamless connection with MetaMask and other Web3 wallets via RainbowKit
- **Multi-Chain Support**: Currently supports Anvil (local), zkSync, and Ethereum Mainnet
- **Real-time Transaction Details**: Live preview of transaction summary before execution
- **Local Storage Persistence**: Form data is automatically saved and restored
- **Responsive Design**: Modern UI with dark/light mode support
- **Gas Optimization**: Automatic approval handling and batch processing
- **Testing Suite**: Comprehensive E2E testing with Playwright and Synpress

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- MetaMask or compatible Web3 wallet
- WalletConnect Project ID

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ts-tsender
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Add your WalletConnect Project ID:

   ```env
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
   ```

4. **Start the development server**

   ```bash
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Development

### Available Scripts

```bash
# Development
pnpm dev              # Start development server with Turbopack
pnpm build            # Build for production
pnpm start            # Start production server

# Code Quality
pnpm lint             # Run Biome linter
pnpm format           # Format code with Biome

# Testing
pnpm test:unit        # Run unit tests with Vitest
pnpm test:e2e         # Run E2E tests with Playwright

# Blockchain Development
pnpm anvil            # Start Anvil local blockchain with saved state
```

### Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   └── providers.tsx      # Web3 providers setup
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   └── TokenSenderForm.tsx # Main token sending form
├── constants.tsx          # Contract addresses and ABIs
├── rainbowKitConfig.tsx   # RainbowKit configuration
└── utils/                 # Utility functions
    ├── calculateTotal.ts  # Amount calculation logic
    └── index.ts          # Utility exports

tests/                     # E2E tests
├── basic.spec.ts         # Main test suite
└── wallet-setup/         # Test configuration
```

## 📖 Usage

### Basic Token Transfer

1. **Connect Wallet**: Click the "Connect Wallet" button and select your preferred wallet
2. **Enter Token Address**: Input the ERC20 token contract address
3. **Add Recipients**: Enter recipient addresses (comma or newline separated)
4. **Set Amounts**: Specify amounts in wei (comma or newline separated)
5. **Review Transaction**: Check the transaction summary
6. **Send Tokens**: Click "SEND TOKENS" and confirm in your wallet

### Example Input Format

**Recipients:**

```
0x1234567890123456789012345678901234567890, 0x0987654321098765432109876543210987654321
0xabcdefabcdefabcdefabcdefabcdefabcdefabcd
```

**Amounts (in wei):**

```
1000000000000000000, 2000000000000000000
3000000000000000000
```

### Supported Networks

- **Anvil (Local)**: Chain ID 31337 - For development and testing
- **zkSync**: Chain ID 324 - Layer 2 scaling solution
- **Ethereum Mainnet**: Chain ID 1 - Production network

## 🧪 Testing

### Unit Tests

Run unit tests with Vitest:

```bash
pnpm test:unit
```

### E2E Tests

The project includes comprehensive E2E tests using Playwright and Synpress for MetaMask integration:

```bash
# Run E2E tests
pnpm test:e2e

# Run tests in headed mode
pnpm test:e2e --headed

# Run specific test file
pnpm test:e2e tests/basic.spec.ts
```

### Test Coverage

- Wallet connection flow
- Form validation
- Transaction execution
- Multi-recipient transfers
- Error handling

## 🔧 Configuration

### Contract Addresses

Update contract addresses in `src/constants.tsx`:

```typescript
export const chainsToTsSender: ContractsConfig = {
  31337: {
    // Anvil local
    tsender: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  },
  1: {
    // Ethereum Mainnet
    tsender: "0x...", // Add your deployed contract address
  },
  // Add other supported chains
};
```

### Supported Chains

Add new chains in `src/rainbowKitConfig.tsx`:

```typescript
import { yourChain } from "wagmi/chains";

const config = getDefaultConfig({
  // ... other config
  chains: [anvil, zksync, mainnet, yourChain],
});
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard:
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
3. **Deploy** - Vercel will automatically build and deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:

```bash
# Build the application
pnpm build

# The built files will be in the 'out' directory
# Deploy the 'out' directory to your hosting platform
```

### Environment Variables

| Variable                               | Description                    | Required |
| -------------------------------------- | ------------------------------ | -------- |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect Cloud Project ID | Yes      |

## 🔒 Security Considerations

- **Smart Contract Auditing**: Ensure the TSender contract is audited before mainnet deployment
- **Input Validation**: Always verify token addresses and amounts before transactions
- **Gas Limits**: Be aware of gas limits when sending to many recipients
- **Private Keys**: Never expose private keys or sensitive information
- **Network Verification**: Double-check you're on the correct network before transactions

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style (enforced by Biome)
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: Report bugs and request features via [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions**: Join community discussions in [GitHub Discussions](https://github.com/your-repo/discussions)
- **Documentation**: Check the [docs/](docs/) folder for additional documentation

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [RainbowKit](https://www.rainbowkit.com/) - Wallet connection UI
- [Wagmi](https://wagmi.sh/) - React hooks for Ethereum
- [Viem](https://viem.sh/) - TypeScript interface for Ethereum
- [Playwright](https://playwright.dev/) - E2E testing
- [Synpress](https://github.com/Synthetixio/synpress) - MetaMask testing utilities

---

**⚠️ Disclaimer**: This software is provided "as is" without warranty. Always test thoroughly on testnets before using on mainnet. The authors are not responsible for any loss of funds.
