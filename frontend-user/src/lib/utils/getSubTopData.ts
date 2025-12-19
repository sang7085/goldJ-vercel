// import { subTopDataMap, type SubTopData } from "@/lib/constants/sub-top-data";

// export function getSubTopData(pathname: string): SubTopData | null {
//   const cleanPath = pathname.replace(/^\/[a-z]{2}\//, "");

//   return subTopDataMap[cleanPath] ?? null;
// }


import { subTopDataMap, type SubTopData } from '@/lib/constants/sub-top-data';

export function getSubTopData(pathname: string): SubTopData | null {
  const cleanPath = pathname.replace(/^\/[a-z]{2}\//, '');

  /** 1️⃣ 정확 매칭 */
  if (subTopDataMap[cleanPath]) {
    return subTopDataMap[cleanPath];
  }

  /** 2️⃣ 상위 depth 매칭 */
  const segments = cleanPath.split('/');
  while (segments.length > 1) {
    segments.pop();
    const key = segments.join('/');
    if (subTopDataMap[key]) {
      return subTopDataMap[key];
    }
  }

  /** 3️⃣ 최후의 보루: title 기준 bgKey 재사용 */
  const lastSegment = cleanPath.split('/').pop();
  if (!lastSegment) return null;

  const fallback = Object.values(subTopDataMap).find(
    (item) => item.title && cleanPath.includes(item.title.toLowerCase())
  );

  return fallback ?? null;
}
