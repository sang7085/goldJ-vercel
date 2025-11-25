// sub 공통 css파일 여기에 임포트

export default function LocaleSubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* 서브탑 컴포넌트나 서브페이지 공통 레이아웃 여기 */}
      {/* <SubTop /> */}
      <div>서브페이지에서 공통으로 나오는 레이아웃입니다~~</div>
      {children}
    </>
  );
}
