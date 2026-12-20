import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Official HK logo displayed untouched in shape, aspect ratio, and color */}
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 ${
          compact ? 'w-9 h-9' : 'w-10 h-10'
        } ${
          isLightText
            ? 'bg-[#8c6b57] ring-1 ring-white/25'
            : 'bg-[#8c6b57] border border-[var(--brand-border)]'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-medium tracking-[0.08em] mt-1 ${
              isLightText ? 'text-[#e7dcd2]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
