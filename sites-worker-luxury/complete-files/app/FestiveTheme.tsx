'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';

import { festiveSeason, millisecondsUntilFestiveSunset } from '@/lib/festive-season';

const flakes = Array.from({ length: 45 }, (_, index) => {
  const size = 1.8 + ((index * 7) % 13) * 0.31;
  const seconds = 23 - size * 2.2 + (index % 6);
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
  const publicStorefront = Boolean(pathname && !/^\/(?:bite-link|track|management|verify)(?:\/|$)/.test(pathname));
  const [active, setActive] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/png';
    icon.href = '/december-2026/icon.png';

    function updateTheme() {
      const season = festiveSeason();

      if (!season) {
        delete root.dataset.londonBiteSeason;
        delete root.dataset.londonBiteWinter;
        setActive(false);
        icon.remove();
        return;
      }

      root.dataset.londonBiteSeason = season;
      if (publicStorefront) root.dataset.londonBiteWinter = 'storefront';
      else delete root.dataset.londonBiteWinter;
      setActive(publicStorefront);
      if (!icon.isConnected) document.head.appendChild(icon);
    }

    updateTheme();
    const timer = window.setInterval(updateTheme, 30_000);
    const untilSunset = millisecondsUntilFestiveSunset();
    const sunset = untilSunset>0 && untilSunset<=2_147_483_647 ? window.setTimeout(updateTheme, untilSunset) : undefined;
    document.addEventListener('visibilitychange', updateTheme);
    return () => {
      window.clearInterval(timer);
      if(sunset!==undefined)window.clearTimeout(sunset);
      document.removeEventListener('visibilitychange', updateTheme);
      delete root.dataset.londonBiteSeason;
      delete root.dataset.londonBiteWinter;
      icon.remove();
    };
  }, [publicStorefront]);

  return active && publicStorefront ? (
    <div className="lb-winter-snow" aria-hidden="true">
      {flakes.map((style, index) => <span key={index} style={style} />)}
    </div>
  ) : null;
}
