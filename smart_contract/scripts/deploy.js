// Deploys the Transactions contract. Sepolia needs a funded deployer; local Hardhat is free (testnet only).
const hre = require("hardhat");

const SEPOLIA_CHAIN_ID = 11155111;

const printSepoliaFundingHelp = (deployerAddress) => {
  console.error("\n[Deploy] Not enough Sepolia ETH to pay for gas (or balance is 0).");
  console.error(`[Deploy] This deployer address must receive test ETH: ${deployerAddress}`);
  console.error("[Deploy] Send Sepolia ETH to that **exact** address (same account as PRIVATE_KEY in .env), then run again.\n");
  console.error("Faucets (paste your public 0x address, never a private key):");
  console.error("  - https://cloud.google.com/application/web3/faucet/ethereum/sepolia");
  console.error("  - https://sepoliafaucet.com/ \n");
};

const main = async () => {
  const [deployer] = await hre.ethers.getSigners();
  const deployerAddress = await deployer.getAddress();
  const { chainId, name: netName } = await hre.ethers.provider.getNetwork();
  const isSepolia = netName === "sepolia" || Number(chainId) === SEPOLIA_CHAIN_ID;

  if (isSepolia) {
    const bal = await deployer.getBalance();
    const needWei = hre.ethers.BigNumber.from("200000000000000"); // ~0.0002 ETH buffer for contract deploy
    if (bal.lt(needWei)) {
      printSepoliaFundingHelp(deployerAddress);
      console.error(`[Deploy] Current balance: ${hre.ethers.utils.formatEther(bal)} ETH`);
      if (bal.isZero()) {
        process.exit(1);
      }
      const ok = process.env.SKIP_BALANCE_CHECK === "1";
      if (!ok) {
        console.error("If you want to try anyway, set SKIP_BALANCE_CHECK=1 and re-run (may still fail).\n");
        process.exit(1);
      }
    }
  }

  const Transactions = await hre.ethers.getContractFactory("Transactions");
  const transactions = await Transactions.deploy();

  await transactions.deployed();

  const addr = transactions.address;
  console.log("Transactions deployed to:", addr);
  if (isSepolia) {
    console.log("\nAdd this to client/.env (then restart the Vite dev server):");
    console.log("VITE_CONTRACT_ADDRESS=" + addr);
  } else {
    console.log("\n(Local Hardhat: this address is not on a public testnet. Use `npm run deploy:sepolia` with funded Sepolia ETH for a shareable dApp config.)");
  }
};

const runMain = async () => {
  try {
    await main();
    process.exit(0);
  } catch (error) {
    const isFunds =
      error && (error.code === "INSUFFICIENT_FUNDS" || (error.error && error.error.code === -32003));
    if (isFunds) {
      try {
        const [d] = await hre.ethers.getSigners();
        printSepoliaFundingHelp(d ? await d.getAddress() : "(could not read deployer)");
      } catch {
        printSepoliaFundingHelp("(could not read deployer)");
      }
    } else {
      console.error(error);
    }
    process.exit(1);
  }
};

runMain();
