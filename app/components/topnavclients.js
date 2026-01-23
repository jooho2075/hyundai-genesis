// 'use client';

// import { useState } from 'react';
// import TopNavItems from './topnavitems';

// const options = [
//   '엔진타입',
//   '구동타입',
//   '스포츠패키지',
//   '외장컬러',
//   '휠&타이어',
// ];

// export default function TopNavClient() {
//   const [active, setActive] = useState(options[0]);

//   return (
//     <div className="flex items-center">
//       {options.map((option, index) => (
//         <div key={option} className="flex items-center">
//           <button onClick={() => setActive(option)}>
//             <TopNavItems option={option} active={active === option} />
//           </button>

//           {index !== options.length - 1 && (
//             <img src="/right.png" className="w-4 h-4 mx-6" />
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

'use client';

import TopNavItems from "./topnavitems";

const options = [
  '엔진타입',
  '구동타입',
  '스포츠패키지',
  '외장컬러',
  '휠&타이어',
];

export default function TopNavClients({ active, onChange }) {
  return (
    <div className="flex items-center">
      {options.map((option, index) => (
        <div key={option} className="flex items-center">
          <button type="button" onClick={() => onChange(option)}>
            <TopNavItems option={option} active={active === option} />
          </button>

          {index !== options.length - 1 && (
            <img src="/right.png" className="w-4 h-4 mx-6" alt="divider" />
          )}
        </div>
      ))}
    </div>
  );
}
