import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const MockStablecoin = await ethers.getContractFactory("MockStablecoin");
  const stablecoin = await MockStablecoin.deploy();
  await stablecoin.waitForDeployment();
  console.log("MockStablecoin:", await stablecoin.getAddress());

  const CarbonCreditNFT = await ethers.getContractFactory("CarbonCreditNFT");
  const creditNFT = await CarbonCreditNFT.deploy();
  await creditNFT.waitForDeployment();
  console.log("CarbonCreditNFT:", await creditNFT.getAddress());

  const CreditDEX = await ethers.getContractFactory("CreditDEX");
  const dex = await CreditDEX.deploy(await creditNFT.getAddress(), await stablecoin.getAddress());
  await dex.waitForDeployment();
  console.log("CreditDEX:", await dex.getAddress());

  const MerchantPayment = await ethers.getContractFactory("MerchantPayment");
  const merchant = await MerchantPayment.deploy(await stablecoin.getAddress(), deployer.address);
  await merchant.waitForDeployment();
  console.log("MerchantPayment:", await merchant.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
