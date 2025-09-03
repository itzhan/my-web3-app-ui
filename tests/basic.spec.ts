// 1. 创建playwright实例，并从中获取expect组件
// 2. 获取页面之前的状态
// 3. 创建metaMask钱包实例,等待其连接,检查页面是否更新

import { testWithSynpress } from "@synthetixio/synpress";
import { MetaMask, metaMaskFixtures } from "@synthetixio/synpress/playwright";
import basicSetup from "../test/wallet-setup/basic.setup";

// 获取synpress实例
const test = testWithSynpress(metaMaskFixtures(basicSetup));
const { expect } = test;

test("has title", async ({ page }) => {
  await page.
  goto("/");
});

test("should show the airdrop from when connected, otherwise not", async ({
  page,
  context,
  metamask,
  extensionId,
}) => {
  await page.goto("/");

  await expect(page.getByText("Please connect your wallet")).toBeVisible();
  await expect(page.getByText("Token Address")).not.toBeVisible();

  await page.getByTestId("rk-connect-button").click();
  await page.getByTestId("rk-wallet-option-io.metamask").waitFor({
    state: "visible",
    timeout: 30000, // Increase timeout if needed
  });
  await page.getByTestId("rk-wallet-option-io.metamask").click();

  metamask = new MetaMask(
    context,
    page,
    basicSetup.walletPassword,
    extensionId
  );
  await metamask.connectToDapp();

  await expect(page.getByText("Token Address")).toBeVisible();
  await expect(page.getByText("Please connect your wallet")).not.toBeVisible();
});
