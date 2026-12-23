import Logo from "./Logo";

/** Logo opening shown when the site first loads. Pure CSS, so it never waits for scripts. */
export default function Opening() {
  return (
    <div className="opening pointer-events-none fixed inset-0 z-[95]" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="opening-panel absolute inset-y-0 bg-ink" style={{ left: `${i * 16.6667}%`, width: "calc(16.6667% + 1px)", animationDelay: `calc(var(--open) + ${Math.abs(i - 2.5) * 0.06}s)` }} />
      ))}
      <div className="opening-mark absolute inset-0 grid place-items-center text-white">
        <div className="w-[min(62vw,22rem)]">
          <div className="opening-rail h-1 bg-white" />
          <div className="overflow-hidden pt-5"><Logo className="opening-logo w-full" /></div>
        </div>
      </div>
    </div>
  );
}
