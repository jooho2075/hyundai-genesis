// app/configure/engine/page.tsx
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import DRIVE_DATA from '@/public/data/drivetrain.json';

const DRIVE_OPTIONS_2_5 = DRIVE_DATA.drivetrain.gasoline2_5;
const DRIVE_OPTIONS_3_5 = DRIVE_DATA.drivetrain.gasoline3_5;


export default function DrivePage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const engine = searchParams.get('engine');
    const drive = searchParams.get('drivetrain');

    const OPTIONS =
        engine === 'C'
        ? DRIVE_OPTIONS_3_5
        : DRIVE_OPTIONS_2_5;

  const [selected, setSelected] = useState(OPTIONS.find((e) => e.code === drive));
  
    const handleSelect = (drive) => {
        setSelected(drive);
  
        const params = new URLSearchParams(searchParams.toString());
        params.set('drivetrain', drive.code);
  
        router.replace(`?${params.toString()}`, {
            scroll: false,
        });
    };

  return (
    <div className="mt-14 h-[calc(100vh-3.5rem)] flex bg-[#111]">
      {/* LEFT 영역 */}
      <section className="flex-1 relative flex flex-col items-center justify-center">
        <img
          src={selected.imageUrl}
          alt={selected.name}
          className="max-w-[720px] w-full object-contain"
        />
      </section>

      {/* RIGHT 영역 */}
      <aside className="w-[500px] border-l border-white/10 p-10 text-white">
        <h2 className="mt-5 pb-8 text-xl font-semibold text-orange-400 border-b border-white/10">
          2. 구동 타입
        </h2>

        <ul className="space-y-0">
          {OPTIONS.map((drive) => {
            const isActive = drive.name === selected.name;

            return (
              <li
                key={drive.name}
                onClick={() => handleSelect(drive)}
                className={`cursor-pointer border-b pt-8 pb-8 transition
                  ${isActive
                    ? 'border-white bg-[#111]'
                    : 'border-white/10 hover:border-white/30'
                  }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold">{drive.name}</p>
                    <p className="mt-1 text-sm text-white/60">
                      + {drive.price.toLocaleString()} 원
                    </p>
                  </div>

                  <img
                    src={drive.imageUrl}
                    alt="구동축사진"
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