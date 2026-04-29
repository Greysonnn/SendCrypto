import React, { useContext } from "react";
import { HiMenuAlt4 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";

import { TransactionContext } from "../context/TransactionContext";
import { shortenAddress } from "../utils/shortenAddress";
import logo from "../../images/logo.png";

const NavLink = ({ title, className = "" }) => (
  <li
    className={`text-sm font-medium text-zinc-300 transition hover:text-white ${className}`}
  >
    {title}
  </li>
);

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);
  const { currentAccount, connectWallet } = useContext(TransactionContext);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#08080c]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#08080c]/60">
      <nav className="max-w-7xl mx-auto flex w-full items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
        <div className="flex min-w-0 items-center gap-2">
          <img src={logo} alt="SendCrypto" className="h-8 w-auto sm:h-9 cursor-pointer opacity-90 hover:opacity-100 transition" />
          <span className="hidden sm:block text-sm font-semibold tracking-tight text-white/90">SendCrypto</span>
        </div>

        <ul className="text-white items-center list-none flex-row justify-end gap-1 sm:gap-2 hidden md:flex">
          {["Market", "Exchange", "Learn", "Wallets"].map((item) => (
            <NavLink key={item} title={item} className="px-3 py-2 rounded-lg cursor-default hover:bg-white/5" />
          ))}
          <li className="ml-2 pl-2 border-l border-white/10">
            <button
              type="button"
              onClick={() => {
                if (!currentAccount) void connectWallet();
              }}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-950
                bg-gradient-to-r from-brand-300 via-brand-400 to-teal-500
                shadow-glow transition hover:shadow-lg hover:brightness-105
                focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080c]"
            >
              {currentAccount ? (
                <span className="font-mono text-xs sm:text-sm">{shortenAddress(currentAccount)}</span>
              ) : (
                "Connect"
              )}
            </button>
          </li>
        </ul>

        <div className="flex md:hidden items-center">
          <button
            type="button"
            className="p-2 rounded-lg text-white/90 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
            aria-label={toggleMenu ? "Close menu" : "Open menu"}
            onClick={() => setToggleMenu((v) => !v)}
          >
            {toggleMenu ? <AiOutlineClose className="text-2xl" /> : <HiMenuAlt4 className="text-2xl" />}
          </button>
        </div>
      </nav>

      {toggleMenu && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          aria-hidden
          onClick={() => setToggleMenu(false)}
        />
      )}
      {toggleMenu && (
        <ul
          className="z-50 fixed top-0 right-0 h-full w-[min(85vw,320px)] p-5 pt-14
            flex flex-col gap-2 list-none bg-[#0c0c12]/95 backdrop-blur-xl
            border-l border-white/10 shadow-card animate-slide-in"
        >
          {["Market", "Exchange", "Learn", "Wallets"].map((item) => (
            <li key={item} className="text-zinc-200 py-2 text-base border-b border-white/5">
              {item}
            </li>
          ))}
          <li className="pt-3">
            <button
              type="button"
              onClick={() => {
                if (!currentAccount) void connectWallet();
                setToggleMenu(false);
              }}
              className="w-full rounded-full py-3 text-sm font-semibold text-slate-950
                bg-gradient-to-r from-brand-300 to-brand-500 shadow-glow"
            >
              {currentAccount ? shortenAddress(currentAccount) : "Connect wallet"}
            </button>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
