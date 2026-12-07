/**
 * AdSense-ready architectural container.
 * Renders nothing visually until AdSense is approved and configured,
 * ensuring clean UX without fake ads or broken placeholders.
 */
interface AdSlotProps {
  placement: 'below-hero' | 'between-sections' | 'in-article' | 'page-bottom';
}

export function AdSlot({ placement }: AdSlotProps) {
  const adsEnabled = Boolean(import.meta.env.VITE_ADSENSE_CLIENT);
  if (!adsEnabled) {
    return (
      <div
        className="no-print"
        data-ad-placement={placement}
        aria-hidden="true"
      />
    );
  }

  return (
    <aside
      aria-label="Sponsored content"
      data-ad-placement={placement}
      className="no-print my-6 flex min-h-[90px] items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-xs text-slate-400"
    >
      {/* Insert approved Google AdSense <ins class="adsbygoogle"> unit here */}
    </aside>
  );
}
