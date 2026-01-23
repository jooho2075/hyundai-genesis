'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

const STEPS = [
  { label: '엔진 타입', href: '/bespoke/engine' },
  { label: '구동 타입', href: '/bespoke/drivetrain' },
  { label: '스포츠 패키지', href: '/bespoke/sport' },
  { label: '외장 컬러', href: '/bespoke/color' },
  { label: '휠 & 타이어', href: '/bespoke/wheel' },
  { label: '내장 디자인 & 컬러', href: '/bespoke/interior' },
];

export default function StepNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <nav className="flex items-center gap-8 text-sm">
      {STEPS.map((step, index) => {
        const isActive = pathname.startsWith(step.href);

        return (
          <div key={step.href} className="flex items-center gap-8">
            <Link
              href={{
                pathname: step.href,
                query: Object.fromEntries(searchParams.entries()),
              }}
              className={`
                transition-colors whitespace-nowrap font-bold
                ${isActive
                  ? 'text-white font-bold'
                  : 'text-white/40 hover:text-white/70'}
              `}
            >
              {step.label}
            </Link>

            {/* > 구분자 */}
            {index < STEPS.length - 1 && (
              <span className="text-white/30">{'>'}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
}