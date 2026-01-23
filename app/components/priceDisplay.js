'use client';

import { useSearchParams } from "next/navigation";

export default function PriceDisplay({ price }) {

  const searchParams = useSearchParams();
  const engine = searchParams.get('engine');

  let totalPrice = 85000000;

  if (engine === 'B') {
    totalPrice += 10;
  }

  return (
    <div className="flex flex-col">
      <span className="text-gray-400 text-[10px] md:text-[15px] font-normal tracking-[0.13em] mb-1">
        예상 견적 금액
      </span>
      <div className="text-white text-2xl md:text-3xl font-bold tracking-tight flex items-baseline leading-none">
        {totalPrice.toLocaleString()}
        <span className="text-sm md:text-lg ml-1 font-normal text-gray-300">원</span>
      </div>
    </div>
  );
}