import TopNavClients from "../components/topnavclients";

export default function TopLayout({ active, onChange }) {
  return (
    <div className="flex items-center w-full h-14 bg-black">
      <div className="text-white font-bold ml-4">G80</div>

      <div className="ml-80">
        <img src="/down-chevron.png" className="w-3 h-3" alt="down" />
      </div>

      <div className="ml-10">
        <img src="/left-chevron.png" className="w-3 h-3 mx-2" alt="left" />
      </div>

      <div className="ml-6">
        <TopNavClients active={active} onChange={onChange} />
      </div>
    </div>
  );
}
