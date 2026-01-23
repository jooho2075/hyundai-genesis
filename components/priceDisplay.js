'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function PriceDisplay() {
  const searchParams = useSearchParams();
  const engine = searchParams.get('engine');
  const drivetrain = searchParams.get('drivetrain');
  const sport = searchParams.get('sport');

  const BASE_PRICE = 60700000;
  const ENGINE_PRICE = engine === 'C' ? 6600000 : 0;
  const DRIVETRAIN_PRICE = drivetrain === 'C' ? 2800000 : 0;
  const SPORT_PRICE =
    sport === 'sports'
      ? engine === 'B'
        ? 4000000
        : engine === 'C'
          ? 5600000
          : 0
      : 0;

  const targetPrice = BASE_PRICE + ENGINE_PRICE + DRIVETRAIN_PRICE + SPORT_PRICE;

  const [displayPrice, setDisplayPrice] = useState(targetPrice);

  useEffect(() => {
    const duration = 300; // 애니메이션 시간 (ms)
    const startTime = performance.now();
    const startPrice = displayPrice;
    const diff = targetPrice - startPrice;

    if (diff === 0) return;

    function animate(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const value = Math.round(startPrice + diff * eased);

      setDisplayPrice(value);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [targetPrice]);

  return (
    <div className="flex flex-col">
      <span className="text-gray-400 text-[10px] md:text-[15px] font-normal tracking-[0.13em] mb-1">
        예상 견적 금액
      </span>

      <div className="flex items-baseline leading-none">
        <span className="text-white text-2xl md:text-3xl font-normal tracking-tight">
          {displayPrice.toLocaleString()}
        </span>
        <span className="text-sm md:text-lg ml-1 font-normal text-gray-300">
          원
        </span>
      </div>
    </div>
  );
}