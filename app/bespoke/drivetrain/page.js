// app/configure/engine/page.tsx
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const DRIVE_OPTIONS = [
  {
    id: '2.5',
    name: '2WD - 가솔린 2.5 터보',
    code: 'B',
    price: 0,
    // image: '/assets/g80-25my-bto-drivetrain-g2.5-2wd-pc-1024x576.avif',
  },
  {
    id: '3.5',
    name: 'AWD - 가솔린 2.5 터보',
    code: 'C',
    price: 2800000,
    // image: '/assets/g80-25my-bto-drivetrain-g2.5-awd-pc-1024x576.avif',
  },
];


export default function DrivePage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const drive = searchParams.get('drive');
    
    const [selected, setSelected] = useState(
        DRIVE_OPTIONS.find((e) => e.drive === drive) ?? DRIVE_OPTIONS[0]
    );
  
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
          src={selected.image}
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
          {DRIVE_OPTIONS.map((drive) => {
            const isActive = drive.id === selected.id;

            return (
              <li
                key={drive.id}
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
                    src={drive.image}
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