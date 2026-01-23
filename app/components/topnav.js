import StepNav from "./topnavitems";


export default function TopNav() {
  return (
    <header className="fixed top-0 left-0 w-full h-14 z-50 bg-[#111] backdrop-blur border-b border-white/10">
      <div className="h-14 px-6 flex items-center justify-between">
        
        {/* 왼쪽 로고 */}
        <div className="text-white text-3xl font-medium tracking-wide">
          G80
        </div>

        {/* 가운데 단계 네비게이션 */}
        <StepNav />

        {/* 오른쪽 닫기 버튼 */}
        <button className="text-white/70 hover:text-white text-xl">
          ✕
        </button>
      </div>
    </header>
  );
}