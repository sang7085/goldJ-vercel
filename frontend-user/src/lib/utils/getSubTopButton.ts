import { menuStructure } from "@/lib/constants/menu-structure";

export type SubTopItem = {
  id: string;
  url: string;
  menuId: string;
  depth2Id: string | null;
};

export function getSubTopButton(pathname: string): SubTopItem[] {
  // locale 제거 → /lifting/...
  const cleanPath = pathname.replace(/^\/[a-z]{2}\//, "/");

  for (const depth1 of menuStructure) {
    if (!depth1.depth2) continue;

    for (const depth2 of depth1.depth2) {
      if (!depth2.depth3) continue;

      // ⭐ depth3 URL을 직접 매칭
      const match = depth2.depth3.some((d3: any) => {
        const cleanD3Url = d3.url.startsWith("/") ? d3.url : `/${d3.url}`;
        return cleanD3Url === cleanPath;
      });

      if (match) {
        // depth3 전체 리턴 (선택 리스트)
        return depth2.depth3.map((d3: any) => ({
          ...d3,
          menuId: depth1.id,
          depth2Id: depth2.id,
        }));
      }
    }
  }

  return [];
}
