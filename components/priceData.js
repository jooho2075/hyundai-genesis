import { useSearchParams } from "next/navigation";

// 임시 data
export const PRICE_MAP = {
  'BBECB': 101700000,
  'AAAAA' : 1003349,
  'DEFAULT': 85000000
};

// CODE 추출
export const getPriceByCode = (code) => {
  return PRICE_MAP[code] || PRICE_MAP['DEFAULT'];
};


