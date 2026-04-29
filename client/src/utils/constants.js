import abi from "./Transactions.json";

export const contractABI = abi.abi;
export const contractAddress =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_CONTRACT_ADDRESS) || "";

const isAddress = (s) => typeof s === "string" && /^0x[a-fA-F0-9]{40}$/.test(s);

/** True when `VITE_CONTRACT_ADDRESS` is a valid contract address (UI can show on-chain features). */
export const isContractConfigured = isAddress(contractAddress);
