import { menuStructure } from "@/lib/constants/menu-structure";

type MenuDepth3 = { id: string; url: string };
type MenuDepth2 = { id?: string; url: string; depth3?: MenuDepth3[] };
type MenuDepth1 = { id: string; url: string; depth2?: MenuDepth2[] };

export type SubTopItem = {
  id: string;
  url: string;
  menuId: string;          // depth1 id
  depth2Id: string | null; // depth2 id (없으면 null)
};

const cleanUrl = (u: string) => (u.startsWith("/") ? u : `/${u}`);
const normalizePath = (pathname: string) => pathname.replace(/^\/[a-z]{2}\//, "/"); // /ko/... 제거

export function getSubTopButton(pathname: string): SubTopItem[] {
  const cleanPath = normalizePath(pathname);

  const depth1List = menuStructure as MenuDepth1[];

  // 1) 현재 path가 속한 depth1 찾기 (자기 url prefix 또는 자식 url prefix/일치)
  const currentDepth1 = depth1List.find((d1) => {
    const d1Url = cleanUrl(d1.url);
    if (cleanPath.startsWith(d1Url)) return true;

    return (d1.depth2 ?? []).some((d2) => {
      const d2Url = cleanUrl(d2.url);
      if (cleanPath.startsWith(d2Url)) return true;

      return (d2.depth3 ?? []).some((d3) => cleanUrl(d3.url) === cleanPath);
    });
  });

  if (!currentDepth1) return [];

  // 2) depth1-only면 → depth1 뿌림
  if (!currentDepth1.depth2 || currentDepth1.depth2.length === 0) {
    return [
      {
        id: currentDepth1.id,
        url: cleanUrl(currentDepth1.url),
        menuId: currentDepth1.id,
        depth2Id: null,
      },
    ];
  }

  // 3) depth3 매칭되면 → 그 depth2의 depth3 리스트 뿌림
  for (const d2 of currentDepth1.depth2) {
    const d3List = d2.depth3 ?? [];
    const hasDepth3Match = d3List.some((d3) => cleanUrl(d3.url) === cleanPath);

    if (hasDepth3Match && d3List.length > 0) {
      return d3List.map((d3) => ({
        id: d3.id,
        url: cleanUrl(d3.url),
        menuId: currentDepth1.id,
        depth2Id: d2.id ?? null, // ✅ depth2에 id 없는 케이스 방어
      }));
    }
  }

  // 4) depth2까지만 있는 경우(or depth3 매칭 실패) → depth2 리스트 뿌림
  return currentDepth1.depth2.map((d2, idx) => ({
    id: d2.id ?? `depth2_${idx}`,  // ✅ id 없는 depth2 대비
    url: cleanUrl(d2.url),
    menuId: currentDepth1.id,
    depth2Id: d2.id ?? null,
  }));
}
