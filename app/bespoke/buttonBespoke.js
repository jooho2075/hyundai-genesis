'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import PriceDisplay from '../components/priceDisplay';
import { getPriceByCode } from '../components/priceData';

export default function ButtonBespoke({ onPrev, onNext }) {

    //url에서 code 뒤의 값 추출
    const searchParams = useSearchParams();
    const code = searchParams.get('code') || 'DEFAULT';
    const totalPrice = getPriceByCode(code);

    return (
        <div className="fixed bottom-0 left-0 w-full z-[1000] bg-[#111] border-t border-white/10">
            <div className="max-w-[1440px] mx-auto px-6 py-6 md:px-12 md:py-8">
                <div className="flex justify-between items-center mb-6 w-full">

                    {/* 가격 디스플레이 */}
                    <PriceDisplay price={totalPrice} />

                    {/* 햄버거 버튼 */}
                    <button className="w-12 h-12 rounded-full border border-gray-600 flex flex-col items-center justify-center gap-1.5 hover:bg-white/10 transition-colors">
                        <div className="w-6 h-[2px] bg-white"></div>
                        <div className="w-6 h-[2px] bg-white"></div>
                    </button>

                </div>

                {/* 하단 버튼 */}
                <div className="flex items-center gap-2 md:gap-4">
                    <button
                        onClick={onPrev}
                        className="flex-1 h-14 md:h-16 border border-white text-white text-sm md:text-base hover:bg-white hover:text-black transition-all active:scale-[0.98]"
                    >
                        이전
                    </button>

                    <button
                        onClick={onNext}
                        className="flex-1 h-14 md:h-16 bg-white border border-white text-black text-sm md:text-base hover:bg-transparent hover:text-white transition-all active:scale-[0.98]"
                    >
                        다음
                    </button>
                </div>
            </div>

        </div>
    );
}