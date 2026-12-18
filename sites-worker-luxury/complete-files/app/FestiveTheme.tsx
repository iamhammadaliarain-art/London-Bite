'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';

// The campaign runs through 31 December in Pakistan, including in installed apps.
const christmasStart = Date.UTC(2026, 11, 1) - 5 * 60 * 60 * 1000;
const christmasEnd = Date.UTC(2026, 11, 26) - 5 * 60 * 60 * 1000;
const campaignEnd = Date.UTC(2027, 0, 1) - 5 * 60 * 60 * 1000;

const flakes = Array.from({ length: 32 }, (_, index) => {
  const size = 1.3 + ((index * 7) % 13) * 0.29;
  const seconds = 21 - size * 2.6 + (index % 6);
  return {
    '--flake-left': `${(index * 37 + 9) % 99}%`,
    '--flake-size': `${size.toFixed(1)}px`,
    '--flake-speed': `${seconds.toFixed(1)}s`,
    '--flake-delay': `-${(seconds * ((index * 19 + 8) % 31) / 31).toFixed(1)}s`,
    '--flake-drift': `${((index * 7) % 15) - 7}vw`,
    '--flake-opacity': (0.34 + size * 0.105).toFixed(2),
  } as CSSProperties;
});

export default function FestiveTheme() {
  const pathname = usePathname();
  const luxuryStorefront = pathname === "/" || /^\/menu(?:\/|$)/.test(pathname || "");
  const publicStorefront = Boolean(pathname && !/^\/(?:bite-link|track|management|verify)(?:\/|$)/.test(pathname));
  const [active, setActive] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/png';
    icon.href = '/december-2026/icon.png';

    function updateTheme() {
      const now = Date.now();

      if (luxuryStorefront || now < christmasStart || now >= campaignEnd) {
        delete root.dataset.londonBiteSeason;
        delete root.dataset.londonBiteWinter;
        setActive(false);
        icon.remove();
        return;
      }

      root.dataset.londonBiteSeason = now < christmasEnd ? 'christmas' : 'new-year';
      if (publicStorefront) root.dataset.londonBiteWinter = 'storefront';
      setActive(publicStorefront);
      if (!icon.isConnected) document.head.appendChild(icon);
    }

    updateTheme();
    const timer = window.setInterval(updateTheme, 30_000);
    document.addEventListener('visibilitychange', updateTheme);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', updateTheme);
      delete root.dataset.londonBiteSeason;
      delete root.dataset.londonBiteWinter;
      icon.remove();
    };
  }, [publicStorefront, luxuryStorefront]);

  return active && publicStorefront && !luxuryStorefront ? (
    <div className="lb-winter-snow" aria-hidden="true">
      {flakes.map((style, index) => <span key={index} style={style} />)}
    </div>
  ) : null;
}
