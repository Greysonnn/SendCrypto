import React, { useContext } from "react";
import { BiLinkExternal } from "react-icons/bi";

import { TransactionContext } from "../context/TransactionContext";
import { shortenAddress } from "../utils/shortenAddress";
import { EXPLORER_ADDRESS_BASE } from "../utils/network";
import { isContractConfigured } from "../utils/constants";

const TransactionCard = ({ addressTo, addressFrom, timestamp, message, keyword, amount }) => {
  return (
    <article
      className="m-3 flex flex-1 flex-col p-4 sm:p-5 rounded-2xl min-w-[min(100%,280px)] max-w-md
        bg-surface-raised/80 border border-white/10 shadow-card
        transition hover:border-white/15 hover:-translate-y-0.5"
    >
      <div className="flex flex-col w-full gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Transaction</span>
          <a
            href={`${EXPLORER_ADDRESS_BASE}/${addressFrom}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-400/90 hover:text-brand-300 text-xs font-medium inline-flex items-center gap-0.5"
          >
            Explorer
            <BiLinkExternal className="text-sm" aria-hidden />
          </a>
        </div>
        <a
          href={`${EXPLORER_ADDRESS_BASE}/${addressFrom}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm text-zinc-200 hover:text-white transition"
        >
          From: {shortenAddress(addressFrom)}
        </a>
        <a
          href={`${EXPLORER_ADDRESS_BASE}/${addressTo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm text-zinc-200 hover:text-white transition"
        >
          To: {shortenAddress(addressTo)}
        </a>
        <p className="text-sm text-zinc-300">
          <span className="text-zinc-500">Amount</span>{" "}
          <span className="text-white font-medium tabular-nums">{amount} ETH</span>
        </p>
        {message && <p className="text-sm text-zinc-400 border-t border-white/5 pt-3">{message}</p>}
        {keyword && (
          <a
            href={`https://giphy.com/search/${encodeURIComponent(keyword)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-brand-400/90 hover:text-brand-300 inline-flex items-center gap-1 w-fit"
          >
            GIF: {keyword}
            <BiLinkExternal className="text-sm" />
          </a>
        )}

        <div className="mt-1 rounded-xl bg-black/30 border border-white/5 px-3 py-2 w-fit">
          <p className="text-xs font-mono text-brand-300/95">{timestamp}</p>
        </div>
      </div>
    </article>
  );
};

const Transactions = () => {
  const { currentAccount, transactions } = useContext(TransactionContext);
  if (!isContractConfigured) {
    return null;
  }

  const hasReal = currentAccount && transactions && transactions.length > 0;
  return (
    <section className="w-full page-gradient-mid border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col py-16 md:py-20 px-4 sm:px-6">
        {currentAccount ? (
          <h2 className="text-2xl sm:text-3xl font-semibold text-center text-white tracking-tight">Recent activity</h2>
        ) : (
          <h2 className="text-2xl sm:text-3xl font-semibold text-center text-zinc-300 tracking-tight">Connect to view activity</h2>
        )}

        {currentAccount && !hasReal && (
          <p className="text-center text-sm text-zinc-500 mt-6">No activity yet.</p>
        )}

        {hasReal && (
          <div className="flex flex-wrap justify-center items-stretch mt-10 gap-1">
            {[...transactions].reverse().map((tx, i) => (
              <TransactionCard key={`${tx.timestamp}-${i}`} {...tx} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Transactions;
