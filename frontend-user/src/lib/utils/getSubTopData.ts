import { subTopDataMap, type SubTopData } from "@/lib/constants/sub-top-data";

export function getSubTopData(pathname: string): SubTopData | null {
  const cleanPath = pathname.replace(/^\/[a-z]{2}\//, "");

  return subTopDataMap[cleanPath] ?? null;
}
