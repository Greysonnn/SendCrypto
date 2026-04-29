import React, { useEffect, useState, useCallback } from "react";
import { ethers } from "ethers";

import { contractABI, contractAddress } from "../utils/constants";
import { ensureSepolia } from "../utils/network";

export const TransactionContext = React.createContext();

const getEthereum = () => (typeof window !== "undefined" ? window.ethereum : null);

const createEthereumContract = () => {
  const ethereum = getEthereum();
  if (!ethereum) return null;
  if (!contractAddress) return null;
  const provider = new ethers.providers.Web3Provider(ethereum);
  const signer = provider.getSigner();
  return new ethers.Contract(contractAddress, contractABI, signer);
};

export const TransactionsProvider = ({ children }) => {
  const [formData, setformData] = useState({ addressTo: "", amount: "", keyword: "", message: "" });
  const [currentAccount, setCurrentAccount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [transactionCount, setTransactionCount] = useState(() => {
    const n = localStorage.getItem("transactionCount");
    return n != null && n !== "" ? Number(n) : 0;
  });
  const [transactions, setTransactions] = useState([]);

  const handleChange = (e, name) => {
    setformData((prevState) => ({ ...prevState, [name]: e.target.value }));
  };

  const getAllTransactions = useCallback(async () => {
    try {
      const ethereum = getEthereum();
      if (!ethereum) return;
      if (!contractAddress) {
        return;
      }
      const transactionsContract = createEthereumContract();
      if (!transactionsContract) return;

      const availableTransactions = await transactionsContract.getAllTransactions();

      const structuredTransactions = availableTransactions.map((transaction) => ({
        addressTo: transaction.receiver,
        addressFrom: transaction.sender,
        timestamp: new Date(transaction.timestamp.toNumber() * 1000).toLocaleString(),
        message: transaction.message,
        keyword: transaction.keyword,
        amount: parseFloat(ethers.utils.formatEther(transaction.amount)),
      }));

      setTransactions(structuredTransactions);
    } catch (error) {
      console.error(error);
    }
  }, []);

  const checkIfTransactionsExists = useCallback(async () => {
    try {
      const ethereum = getEthereum();
      if (!ethereum) return;
      if (!contractAddress) return;
      const transactionsContract = createEthereumContract();
      if (!transactionsContract) return;
      const currentTransactionCount = await transactionsContract.getTransactionCount();
      const n = currentTransactionCount.toNumber();
      setTransactionCount(n);
      window.localStorage.setItem("transactionCount", String(n));
    } catch (error) {
      console.error(error);
    }
  }, []);

  const checkIfWalletIsConnect = useCallback(async () => {
    try {
      const ethereum = getEthereum();
      if (!ethereum) return;

      const accounts = await ethereum.request({ method: "eth_accounts" });

      if (accounts.length) {
        setCurrentAccount(accounts[0]);
        try {
          await ensureSepolia(ethereum);
        } catch (e) {
          console.error(e);
          return;
        }
        await getAllTransactions();
        await checkIfTransactionsExists();
      }
    } catch (error) {
      console.error(error);
    }
  }, [getAllTransactions, checkIfTransactionsExists]);

  const connectWallet = useCallback(async () => {
    const ethereum = getEthereum();
    if (!ethereum) {
      window.alert("Please install MetaMask.");
      return;
    }
    try {
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      if (!accounts.length) return;
      await ensureSepolia(ethereum);
      setCurrentAccount(accounts[0]);
      await getAllTransactions();
      await checkIfTransactionsExists();
    } catch (error) {
      console.error(error);
      window.alert(error?.message || "Could not connect wallet");
    }
  }, [getAllTransactions, checkIfTransactionsExists]);

  const sendTransaction = useCallback(async () => {
    const ethereum = getEthereum();
    if (!ethereum) {
      window.alert("Please install MetaMask.");
      return;
    }
    if (!contractAddress) {
      window.alert("The app is not fully configured. Try again after setup is complete.");
      return;
    }
    const { addressTo, amount, keyword, message } = formData;
    if (!addressTo || !amount || !keyword || !message) {
      window.alert("Please fill in all fields.");
      return;
    }

    setIsLoading(true);
    try {
      await ensureSepolia(ethereum);
      const transactionsContract = createEthereumContract();
      if (!transactionsContract) {
        throw new Error("Contract not available");
      }
      const parsedAmount = ethers.utils.parseEther(amount);

      await ethereum.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: currentAccount,
            to: addressTo,
            gas: "0x5208",
            value: parsedAmount._hex,
          },
        ],
      });

      const txResponse = await transactionsContract.addToBlockchain(
        addressTo,
        parsedAmount,
        message,
        keyword
      );
      await txResponse.wait();

      const transactionsCount = await transactionsContract.getTransactionCount();
      setTransactionCount(transactionsCount.toNumber());
      window.localStorage.setItem("transactionCount", String(transactionsCount.toNumber()));
      await getAllTransactions();
    } catch (error) {
      console.error(error);
      const msg =
        error?.code === 4001
          ? "Transaction was rejected."
          : error?.reason || error?.message || "Transaction failed.";
      window.alert(msg);
    } finally {
      setIsLoading(false);
    }
  }, [formData, currentAccount, getAllTransactions]);

  useEffect(() => {
    checkIfWalletIsConnect();
  }, [checkIfWalletIsConnect]);

  return (
    <TransactionContext.Provider
      value={{
        transactionCount,
        connectWallet,
        transactions,
        currentAccount,
        isLoading,
        sendTransaction,
        handleChange,
        formData,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};
