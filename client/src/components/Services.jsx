import React from "react";
import { BsShieldFillCheck } from "react-icons/bs";
import { BiSearchAlt } from "react-icons/bi";
import { RiHeart2Fill } from "react-icons/ri";

const ServiceCard = ({ accent, title, icon, subtitle }) => (
  <div
    className="group flex flex-row items-start glass-panel p-4 sm:p-5 m-0 sm:m-0 cursor-default
      transition duration-300 hover:-translate-y-0.5 hover:shadow-glow hover:border-white/15"
  >
    <div
      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-white shadow-lg ${accent}`}
    >
      {icon}
    </div>
    <div className="ml-4 flex flex-1 min-w-0 flex-col">
      <h3 className="text-white text-base sm:text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 text-zinc-400 text-sm leading-relaxed md:max-w-sm">{subtitle}</p>
    </div>
  </div>
);

const Services = () => (
  <section className="w-full page-gradient-mid border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch justify-between gap-10 md:gap-16 py-16 md:py-24 px-4 sm:px-6">
      <div className="flex-1 flex flex-col justify-center text-left max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-400/90 mb-3">Services</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gradient leading-tight">
          Built for a clear
          <br />
          experience
        </h2>
        <p className="text-left my-4 text-zinc-400 text-base sm:text-lg font-normal leading-relaxed">
          Testnet-friendly flows, readable copy, and a layout that stays comfortable on small and large
          screens.
        </p>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-3 w-full max-w-lg mx-auto md:mx-0">
        <ServiceCard
          accent="bg-gradient-to-br from-blue-600 to-indigo-700"
          title="Security first"
          icon={<BsShieldFillCheck className="text-xl" aria-hidden />}
          subtitle="Your keys stay in your wallet. We never store credentials on a server—this app is client-only."
        />
        <ServiceCard
          accent="bg-gradient-to-br from-violet-600 to-fuchsia-700"
          title="Transparent rates"
          icon={<BiSearchAlt className="text-xl" aria-hidden />}
          subtitle="See the amount and destination before you confirm the transaction in MetaMask."
        />
        <ServiceCard
          accent="bg-gradient-to-br from-rose-500 to-orange-600"
          title="Fast feedback"
          icon={<RiHeart2Fill className="text-xl" aria-hidden />}
          subtitle="Loading states and on-chain events help you know when your send has landed."
        />
      </div>
    </div>
  </section>
);

export default Services;
