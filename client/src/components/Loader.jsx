const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-4" role="status" aria-live="polite">
      <div
        className="h-10 w-10 rounded-full border-2 border-white/10 border-t-brand-400 border-r-brand-400/50 animate-spin"
        aria-hidden
      />
      <span className="text-xs font-medium text-zinc-500 tracking-wide">Confirm in your wallet…</span>
    </div>
  );
};

export default Loader;
