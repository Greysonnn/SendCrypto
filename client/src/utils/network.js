/** Sepolia / chain 11155111 (0xaa36a7) — public RPC fallback. */
const SEPOLIA_CHAIN_ID = "0xAA36A7";

const sepoliaChainParams = (rpcUrl) => ({
  chainId: SEPOLIA_CHAIN_ID,
  chainName: "Sepolia",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: [rpcUrl],
  blockExplorerUrls: ["https://sepolia.etherscan.io"],
});

/** Prompt MetaMask to use Sepolia (adds the network if missing). */
export async function ensureSepolia(ethereum) {
  if (!ethereum) return;
  const rpc =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_SEPOLIA_RPC_URL) ||
    "https://rpc.sepolia.org";
  try {
    await ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: SEPOLIA_CHAIN_ID }],
    });
  } catch (switchError) {
    if (switchError?.code === 4001) throw new Error("Network switch was rejected.");
    if (switchError?.code === 4902) {
      await ethereum.request({
        method: "wallet_addEthereumChain",
        params: [sepoliaChainParams(rpc)],
      });
      return;
    }
    throw switchError;
  }
}

export const EXPLORER_ADDRESS_BASE = "https://sepolia.etherscan.io/address";
