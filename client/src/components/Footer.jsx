import React from "react";

import logo from "../../images/logo.png";
import { isContractConfigured } from "../utils/constants";

const Footer = () => (
  <footer className="w-full page-gradient-footer border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col items-center py-12 px-4 sm:px-6">
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
        <div className="flex flex-col items-center sm:items-start gap-2">
          <img src={logo} alt="" className="h-8 w-auto opacity-90" />
          {isContractConfigured && (
            <p className="text-sm text-zinc-500">Test environment · Not financial advice</p>
          )}
        </div>
        <nav className="flex flex-wrap justify-center sm:justify-end gap-x-6 gap-y-2 text-sm text-zinc-400">
          {["Market", "Exchange", "Tutorials", "Wallets"].map((label) => (
            <span
              key={label}
              className="cursor-default transition hover:text-brand-300"
            >
              {label}
            </span>
          ))}
        </nav>
      </div>

      {isContractConfigured && (
        <p className="text-zinc-500 text-sm text-center mt-8 max-w-md">
          Double-check network and address before every send.
        </p>
      )}
      <a
        href="mailto:support@sendcypto.com"
        className="text-sm text-brand-400/90 hover:text-brand-300 mt-2 transition"
      >
        support@sendcypto.com
      </a>

      <div className="w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-8" />

      <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-zinc-500">
        <p>SendCrypto 2026</p>
        <p>All rights reserved</p>
      </div>
    </div>
  </footer>
);

export default Footer;
