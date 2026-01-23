// app/configure/engine/page.tsx
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const ENGINE_OPTIONS = [
  {
    id: '2.5',
    name: '가솔린 2.5 터보',
    code: 'B',
    price: 0,
    image: '/images/engine.avif',
    spec: {
      displacement: '2,497 cc',
      power: '304 ps',
      torque: '43.0 kgf·m',
    },
  },
  {
    id: '3.5',
    name: '가솔린 3.5 터보',
    code: 'C',
    price: 6600000,
    image: '/images/engine.avif',
    spec: {
      displacement: '3,470 cc',
      power: '380 ps',
      torque: '54.0 kgf·m',
    },
  },
];


export default function EnginePage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const engine = searchParams.get('engine');
    
    const [selected, setSelected] = useState(
        ENGINE_OPTIONS.find((e) => e.engine === engine) ?? ENGINE_OPTIONS[0]
    );
  
    const handleSelect = (engine) => {
        setSelected(engine);
  
        const params = new URLSearchParams(searchParams.toString());
        params.set('engine', engine.code);
  
        router.replace(`?${params.toString()}`, {
            scroll: false,
        });
    };

  return (
    <div className="mt-14 h-[calc(100vh-3.5rem)] flex bg-[#111]">
      {/* LEFT 영역 */}
      <section className="flex-1 relative flex flex-col items-center justify-center">
        <img
          src={selected.image}
          alt={selected.name}
          className="max-w-[720px] w-full object-contain"
        />

        {/* 스펙 영역 */}
        <div className="mt-12 flex gap-16 text-white">
          <Spec label="배기량 (cc)" value={selected.spec.displacement} />
          <Spec label="최고 출력 (ps)" value={selected.spec.power} />
          <Spec label="최대 토크 (kgf·m)" value={selected.spec.torque} />
        </div>
      </section>

      {/* RIGHT 영역 */}
      <aside className="w-[500px] border-l border-white/10 p-10 text-white">
        <h2 className="mt-5 pb-8 text-xl font-semibold text-orange-400 border-b border-white/10">
          1. 엔진 타입
        </h2>

        <ul className="space-y-0">
          {ENGINE_OPTIONS.map((engine) => {
            const isActive = engine.id === selected.id;

            return (
              <li
                key={engine.id}
                onClick={() => handleSelect(engine)}
                className={`cursor-pointer border-b pt-8 pb-8 transition
                  ${isActive
                    ? 'border-white bg-[#111]'
                    : 'border-white/10 hover:border-white/30'
                  }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold">{engine.name}</p>
                    <p className="mt-1 text-sm text-white/60">
                      + {engine.price.toLocaleString()} 원
                    </p>
                  </div>

                  <img
                    src={engine.image}
                    alt="엔진사진"
                    className="h-12 object-contain opacity-70"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}

function Spec({ label, value }) {
  return (
    <div className="text-center">
      <p className="text-sm text-white/50">{label}</p>
      <p className="mt-2 text-3xl font-light">{value}</p>
    </div>
  );
}