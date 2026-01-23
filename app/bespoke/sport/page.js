'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import SPORT_OPTION from '@/public/data/sportsPackage.json';

export default function PackagePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL에서 엔진 정보(B=2.5, C=3.5)
  const rawEngineParam = searchParams.get('engine') || 'B'; 
  const engineCode = rawEngineParam.split('/')[0];
  const engineKey = engineCode === 'C' ? 'gasoline3.5' : 'gasoline2.5';
  const PACKAGE_OPTIONS = SPORT_OPTION.sportPackage[engineKey];
  
  const currentPkgType = searchParams.get('package') || 'standard';

  const [selected, setSelected] = useState(
    PACKAGE_OPTIONS.find((p) => p.type === currentPkgType) ?? PACKAGE_OPTIONS[0]
  );
  useEffect(() => {
    const updatedOption = PACKAGE_OPTIONS.find((p) => p.type === currentPkgType) ?? PACKAGE_OPTIONS[0];
    setSelected(updatedOption);
  }, [engineKey, currentPkgType, PACKAGE_OPTIONS]);

  const handleSelect = (pkg) => {
    setSelected(pkg);
    const params = new URLSearchParams(searchParams.toString());
    params.set('package', pkg.type);

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="mt-14 h-[calc(100vh-3.5rem)] flex bg-[#111]">
      {/* LEFT 영역 */}
      <section className="flex-1 relative flex flex-col items-center justify-center p-20 text-center">
        <img
          src={selected.imageUrl}
          alt={selected.typeName}
          className="max-w-[720px] w-full object-contain transition-all duration-500"
        />
        <div className="mt-10 max-w-[650px]">
          <h3 className="text-white text-2xl font-light mb-4">{selected.typeName}</h3>
          <p className="text-white/60 text-sm leading-relaxed whitespace-pre-line bg-white/5 p-6 rounded-lg border border-white/5">
            {selected.description}
          </p>
        </div>
      </section>

      {/* RIGHT 영역 */}
      <aside className="w-[500px] border-l border-white/10 p-10 text-white overflow-y-auto">
        <h2 className="mt-5 pb-8 text-xl font-semibold text-orange-400 border-b border-white/10">
          3. 스포츠 패키지
        </h2>
        <ul className="space-y-0">
          {PACKAGE_OPTIONS.map((pkg) => {
            const isActive = pkg.type === selected.type;

            return (
              <li
                key={pkg.type}
                onClick={() => handleSelect(pkg)}
                className={`cursor-pointer border-b pt-8 pb-8 transition
                  ${isActive ? 'border-white bg-[#111]' : 'border-white/10 hover:border-white/30'}
                `}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-lg">{pkg.typeName}</p>
                    <p className="mt-1 text-sm text-white/60">
                      + {pkg.price.toLocaleString()} 원
                    </p>
                  </div>

                  <img
                    src={pkg.imageUrl}
                    alt={pkg.typeName}
                    className={`h-12 object-contain transition ${isActive ? 'opacity-100' : 'opacity-40'}`}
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