import SubTop from "@/components/common/SubTop";
import YoutubePopup from '@/components/youtubePopup/YoutubePopup';

export default function SubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* SubTop을 항상 렌더링하지만 데이터는 내부에서 결정 */}
      <SubTop />
      <YoutubePopup />
      {children}
    </>
  );
}
