import React, { useContext } from "react";
import { HiArrowRight } from "react-icons/hi";
import { SiEthereum } from "react-icons/si";

import { TransactionContext } from "../context/TransactionContext";
import { Loader } from "./";
import { shortenAddress } from "../utils/shortenAddress";
import { isContractConfigured } from "../utils/constants";

const features = ["Reliability", "Security", "Ethereum", "Web 3.0", "Low fees", "On-chain proof"];

const Input = ({ label, placeholder, name, type, value, handleChange }) => (
  <label className="block w-full text-left group">
    <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 group-focus-within:text-brand-400/90 transition">
      {label}
    </span>
    <input
      placeholder={placeholder}
      type={type}
      step="0.0001"
      value={value}
      onChange={(e) => handleChange(e, name)}
      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-zinc-100
        placeholder:text-zinc-500 shadow-sm transition
        focus:border-brand-400/40 focus:ring-2 focus:ring-brand-400/20 focus:outline-none"
    />
  </label>
);

const Welcome = () => {
  const { connectWallet, currentAccount, formData, sendTransaction, handleChange, isLoading } = useContext(
    TransactionContext
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const { addressTo, amount, keyword, message } = formData;
    if (!addressTo || !amount || !keyword || !message) {
      window.alert("Please fill in all fields (address, amount, keyword, message).");
      return;
    }
    void sendTransaction();
  };

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 pb-16 pt-4 md:pt-8 md:pb-24">
      <div className="flex flex-col mf:flex-row mf:items-stretch items-center justify-between gap-10 md:gap-14">
        <div className="flex-1 w-full text-left animate-fade-in">
          {isContractConfigured && (
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400/50" />
              Ready
            </p>
          )}
          <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.1] tracking-tight text-white">
            Send crypto
            <br />
            <span className="text-zinc-400">with clarity</span>
          </h1>
          <p className="mt-4 max-w-lg text-base sm:text-lg font-normal text-zinc-400 leading-relaxed">
            {isContractConfigured
              ? "Transfer ETH and keep a simple on-chain record. Connect your wallet to continue."
              : "Connect your wallet to send and sign transactions in your browser."}
          </p>

          {!currentAccount && (
            <button
              type="button"
              onClick={connectWallet}
              className="mt-8 inline-flex items-center gap-2 rounded-full pl-4 pr-5 py-3 text-sm font-semibold
                text-slate-950 bg-gradient-to-r from-brand-300 to-brand-500
                shadow-glow transition hover:brightness-105 hover:shadow-glow
                focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080c]"
            >
              <SiEthereum className="text-lg" aria-hidden />
              Connect wallet
              <HiArrowRight className="text-base opacity-80" />
            </button>
          )}

          <div className="mt-12 sm:mt-14 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 max-w-xl">
            {features.map((label) => (
              <div
                key={label}
                className="min-h-[64px] sm:min-h-[72px] flex items-center justify-center rounded-xl border border-white/10
                  bg-white/[0.02] text-xs sm:text-sm font-medium text-zinc-300
                  transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md mf:max-w-lg flex flex-col items-stretch gap-5">
          <div
            className="eth-card-modern relative h-40 sm:h-44 rounded-2xl p-5 sm:p-6 flex flex-col justify-between
              text-white border border-white/10 shadow-card"
          >
            <div className="relative z-10 flex justify-between items-start">
              <div className="w-10 h-10 rounded-full border border-white/20 bg-white/10 flex items-center justify-center">
                <SiEthereum className="text-xl" aria-hidden />
              </div>
              {isContractConfigured && (
                <span className="text-[10px] uppercase tracking-widest text-white/60">Testnet</span>
              )}
            </div>
            <div className="relative z-10">
              <p className="font-mono text-sm text-white/90 tracking-wide">
                {currentAccount ? shortenAddress(currentAccount) : "Not connected"}
              </p>
              {isContractConfigured && <p className="text-lg font-semibold mt-0.5">Sepolia</p>}
            </div>
          </div>

          <div className="glass-form p-5 sm:p-6 w-full">
            <h2 className="text-lg font-semibold text-white mb-1">Send</h2>
            <p className="text-xs text-zinc-500 mb-5">All fields are required to submit.</p>
            <div className="flex flex-col gap-3.5">
              <Input
                label="To address"
                placeholder="0x…"
                name="addressTo"
                type="text"
                value={formData.addressTo}
                handleChange={handleChange}
              />
              <Input
                label="Amount (ETH)"
                placeholder="0.0"
                name="amount"
                type="number"
                value={formData.amount}
                handleChange={handleChange}
              />
              <Input
                label="Keyword (GIF search)"
                placeholder="e.g. success"
                name="keyword"
                type="text"
                value={formData.keyword}
                handleChange={handleChange}
              />
              <Input
                label="Message"
                placeholder="A short note"
                name="message"
                type="text"
                value={formData.message}
                handleChange={handleChange}
              />
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-5" />

            {isLoading ? (
              <div className="py-2">
                <Loader />
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full rounded-xl py-3 text-sm font-semibold text-slate-950
                  bg-gradient-to-r from-violet-500/90 to-brand-500/95
                  shadow-glow-violet transition hover:brightness-110
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50"
              >
                Send now
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
