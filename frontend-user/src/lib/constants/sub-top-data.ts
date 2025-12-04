
// ✅ SubTop에서 쓸 데이터 타입
export type SubTopData = {
  title: string;
  subTitle?: string;
  desc?: string;
  img?: string;
  imgMob?: string;
  white?: boolean;
  size?: string;
};
  
  export const subTopDataMap: Record<string, SubTopData> = {
    "lifting/signature/scan-ulthera": {
      title: "Scan Ulthera",
      subTitle: "스캔 울쎄라",
      desc: "진단 초음파로 한 번, 울쎄라로 정확하게 두 번 \n 두단계로 완성되는 차별화된 탄력",
      img: "/images/sub/subTop/sub-top-scanulthera.webp",
      imgMob: "/images/sub/subTop/sub-top-scanulthera-mob.webp",
      white: false,
      size: "large",
    },
    
    "lifting/signature/thermage-flx": {
      title: "Thermage FLX",
      subTitle: "웜엄 써마지 FLX",
      desc: "개별 맞춤 디자인으로, 섬세한 결과의 차이를 만들다 \n 독자적인 웜업 써마지 FLX 프로그램 적용",
      img: "/images/sub/subTop/sub-top-thermage.webp",
      imgMob: "/images/sub/subTop/sub-top-thermage-mob.webp",
      white: false,
      size: "large",
    },

    "lifting/signature/tiverook": {
      title: "TIVEROOK",
      subTitle: "티베룩",
      desc: "즉각적인 리프팅과 장기적 탄력 개선을 동시에 \n 오직 골드제이에서만 만날 수 있는 시그니처 프로그램",
      img: "/images/sub/subTop/sub-top-tiverook.webp",
      imgMob: "/images/sub/subTop/sub-top-tiverook-mob.webp",
      white: false,
      size: "large",
    },

    "filler/signature/touchup-kiss": {
      title: "Thermage FLX",
      subTitle: "웜엄 써마지 FLX",
      desc: "개별 맞춤 디자인으로, 섬세한 결과의 차이를 만들다 \n 독자적인 웜업 써마지 FLX 프로그램 적용",
      img: "/images/sub/subTop/sub-top-touchup-kiss.jpg",
      imgMob: "/images/sub/subTop/sub-top-touchup-kiss.jpg",
      white: true,
      size: "small",
    },
  };
  