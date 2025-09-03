import { defineWalletSetup } from '@synthetixio/synpress';
import { MetaMask } from '@synthetixio/synpress/playwright'; // Use Playwright-specific import

const SEED_PHRASE = 'test test test test test test test test test test test junk'; // Example phrase (e.g., from Anvil/Hardhat)
const PASSWORD = 'Ab123168.'; // Example password

// context：浏览器上下文
// walletPage：MetaMask插件所在的页面对象
// 模拟打开钱包，输入助记词导入钱包，设置密码
export default defineWalletSetup(PASSWORD, async (context, walletPage) => {
  const metamask = new MetaMask(context, walletPage, PASSWORD);

  await metamask.importWallet(SEED_PHRASE);

  // 导入自己自定义的token
  // await metamask.addNetwork({ name: 'Anvil', rpcUrl: 'http://127.0.0.1:8545', chainId: 31337, symbol: 'ETH' });
});