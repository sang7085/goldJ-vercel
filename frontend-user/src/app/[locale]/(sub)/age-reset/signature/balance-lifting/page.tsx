'use client';

// component
import SubCardSection from '@/components/sub/SubCardSection/page';
import SubAccordionSection from '@/components/sub/SubAccordionSection/page';
import HandsSwiper from '@/components/sub/HandsSwiper/page';
import SubMaskSection from '@/components/sub/SubMaskSection/page';
import SynergySwiper from '@/components/sub/SynergySwiper/page';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import Image from 'next/image';
import Link from 'next/link';

// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import CountUp from 'react-countup';
import { EffectFade, Pagination, Navigation } from 'swiper/modules';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const handAngle = [
  { hour: 0, minute: 180 },
  { hour: 90, minute: 240 },
  { hour: 215, minute: 0 },
  { hour: 270, minute: 25 },
];

const clockData = [
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub01.png',
    tit: 'Age reset solution',
    subTit: '에이지 리셋 솔루션',
    desc: (
      <>
        골드제이의 에이지 리셋 솔루션은 단순한 리프팅이 아닌 얼굴의 <br className="only-pc" />
        균형 · 탄력 · 표정까지 섬세하게 조율하는 프리미엄 프로그램입니다.
        <br className="only-pc" />
        대표 시그니처인 밸런스 리프팅, 글로우핏 아이즈, 밸런스드 스마일을 <br className="only-pc" />
        통해 당신의 시간을 되돌리는 듯한 변화를 경험해보세요.
      </>
    ),
  },
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub02.png',
    tit: 'Age reset solution',
    subTit: '밸런스 리프팅',
    desc: (
      <>
        골드제이 밸런스 리프팅은 실리프팅, 필러, 보톡스를 <br className="only-pc" />
        피부 상태 · 볼륨 · 탄력 저하 정도에 맞춰 조합하는 맞춤 시술로 <br className="only-pc" />
        자연스러운 인상 개선과 조화로운 윤곽을 동시에 완성합니다.
      </>
    ),
  },
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub03.png',
    tit: 'Age reset solution',
    subTit: '밸런스드 스마일',
    desc: (
      <>
        골드제이 글로우핏 아이즈(GLOW FIT EYES) 는 <br className="only-pc" />
        눈가 주변부의 탄력 저하, 주름, 꺼짐, 다크서클 등을 개선하는 <br className="only-pc" />
        에이지 리셋(AGE RESET) 시그니처 복합 프로그램입니다.
      </>
    ),
  },
  {
    hourTxt: <>Age reset solution</>,
    img: '/images/sub/img-clock-bg-sub04.png',
    tit: 'Age reset solution',
    subTit: '에이지 리셋 솔루션',
    desc: (
      <>
        골드제이 밸런스드 스마일(Balanced Smile) 은 <br className="only-pc" />
        입가 주변의 팔자주름, 마리오네트라인, 입가 세로주름 등 <br className="only-pc" />
        노화로 인해 탄력이 떨어진 부위를 집중적으로 개선하는 <br className="only-pc" />
        입가 전용 시그니처 복합 리프팅 프로그램입니다.
      </>
    ),
  },
];

// card section data
const cards = [
  {
    title: '노화 원인별 복합 솔루션',
    txt: (
      <>
        피부 탄력, 볼륨 부족, 잔주름 등 원인을 구분해
        <br />
        실, 필러, 보톡스를 조합하여 근본적인 개선이 가능합니다.
      </>
    ),
    img: '/images/sub/img-balance-lifting-card01.jpg',
  },
  {
    title: '부위별 맞춤 리프팅 디자인',
    txt: (
      <>
        턱선 · 팔자 · 볼 · 이마 등 부위별 탄력 저하 정도에 따라
        <br />
        리프팅 강도와 주입 깊이를 세밀하게 설계합니다.
      </>
    ),
    img: '/images/sub/img-balance-lifting-card02.jpg',
  },
  {
    title: '즉각적인 탄력과 장기적인 유지력',
    txt: (
      <>
        시술 직후 리프팅 효과가 나타나며, <br />
        시간이 지날수록 콜라겐 재생으로 탄력이 더욱 강화됩니다.
      </>
    ),
    img: '/images/sub/img-balance-lifting-card03.jpg',
  },
];

// mask section data
const maskData = [
  {
    id: '1',
    tit: '팔자주름',
    subTit: 'Nasolabial Fold',
    txt: <>깊어진 팔자선을 완화하여 부드럽고 어려 보이는 인상으로 개선합니다.</>,
    img: '/images/sub/img-mask-nasolabial-fold.png',
    pos: {
      pc: { top: '31.9rem', right: '14.3rem' },
      tablet: { top: '16.5rem', right: '8.1rem' },
    },
  },
  {
    id: '2',
    tit: '마리오네트 라인',
    subTit: 'Marionette Line',
    txt: <>입꼬리 아래 처진 선을 개선해 생기 있고 환한 인상을 완성합니다.</>,
    img: '/images/sub/img-mask-marionette.png',
    pos: {
      pc: { top: '34.5rem', left: '14rem' },
      tablet: { top: '17rem', left: '7rem'},
    },
  },
  {
    id: '3',
    tit: '턱선',
    subTit: 'Jawline',
    txt: <>턱선의 처짐과 늘어진 살을 당겨 정돈된 윤곽을 만들어줍니다.</>,
    img: '/images/sub/img-mask-jawline.png',
    pos: {
      pc: { bottom: '22.3rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '11.1rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
  {
    id: '4',
    tit: '볼·이마·눈가',
    subTit: 'Cheeks / Forehead / Eye Area',
    txt: <>꺼짐 부위를 채워 자연스러운 볼륨감과 탄력을 복원합니다.</>,
    img: '/images/sub/img-mask-eyearea.png',
    pos: {
      pc: { top: '20.7rem', right: '11.3rem' },
      tablet: { top: '10.8rem', right: '5.7rem' },
    },
  },
  {
    id: '5',
    tit: '목',
    subTit: 'Neck',
    txt: <>세로·가로 주름을 완화하고 피부 탄력을 높여 깔끔한 목선을 만듭니다.</>,
    img: '/images/sub/img-mask-neck.png',
    pos: {
      pc: { bottom: '16.8rem', left: '50%', transform: 'translateX(-50%)' },
      tablet: { bottom: '8.4rem', left: '50%', transform: 'translateX(-50%)' },
    },
  },
];

// cert section data
const certData = [
  {
    bgImage: '/images/sub/img-cert-touchup-kiss.jpg',
    tit: '터치업키스 프로그램',
    txt: (
      <>
        골드제이의원은 피부 과학의 새로운 패러다임을 열기 위해 끊임없는 연구와 노하우를 바탕으로,
        티타늄 리프팅과 쥬베룩을 결합한 '티베룩' 시그니처 프로그램을 개발·운영하고 있습니다.
      </>
    ),
    certTxt: (
      <>
        터치업키스
        <br /> 특허 상표권 등록
      </>
    ),
    certImg: '/images/sub/img-cert-touchup-kiss-mob.jpg',
  },
];

// tab section data
const tabProcessData = [
  {
    num: '1',
    txt: <>얼굴 비율, 처짐 정도, 피부 두께를 분석하여 실, 필러, 보톡스의 조합을 계획합니다.</>,
    tab: '맞춤 진단 및 디자인 설계',
  },
  {
    num: '2',
    txt: <>PDO 또는 PLLA 성분의 실을 피부층에 주입해 처진 조직을 당기고 탄력을 복원합니다.</>,
    tab: '리프팅 실 삽입',
  },
  {
    num: '3',
    txt: (
      <>
        꺼짐이 있는 부위에 필러를 주입하여 볼륨감을 되살립니다.
      </>
    ),
    tab: '필러 주입 및 볼륨 교정',
  },
  {
    num: '4',
    txt: <>표정 주름과 잔선을 정리하고 피부결을 정돈해 자연스럽고 탄력 있는 리프팅을 완성합니다.</>,
    tab: '보톡스 시술로 마무리',
  },
];

// accordion section data
const accordionData = {
  titleKo: '밸런스 리프팅 시술 종류',
  // 영문일때 subTitEn, 한글일 때 subTitKo
  subTitEn: 'Types of Balance Lifting Treatment',
  // tab 있을 때 start
  tabs: ['블루로즈 포르테', '실루엣 소프트', "필러", "보톡스"],
  images: ['/images/sub/img-acco-bluerose.png', '/images/sub/img-acco-silhouette-soft.png', "/images/sub/img-acco-filler.png", "/images/sub/img-acco-botox.png"],
  // tab 있을 때 end
  tabList: [
    {
      items: [
        {
          num: '1.',
          title: 'PDO(Polydioxanone) 성분의 프리미엄 리프팅 실',
          txt: (
            <>
              생체 흡수성 실로, 피부 조직을 단단히 견인하며 안전성이 입증되었습니다.
            </>
          ),
        },
        {
          num: '2.',
          title: '강력한 견인력과 높은 유지력',
          txt: (
            <>처진 조직을 효과적으로 당겨주며, 탄력 개선과 윤곽 정리에 탁월합니다.</>
          ),
        },
        {
          num: '3.',
          title: '처진 조직을 효과적으로 당겨주며, 탄력 개선과 윤곽 정리에 탁월합니다.',
          txt: (
            <>
              팔자주름, 마리오네트, 턱선 등 얼굴 전반에 사용 가능해 균형 잡힌 리프팅이 가능합니다.
            </>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: 'PLLA(Poly-L-Lactic Acid) 성분의 프리미엄 리프팅 실',
          txt: (
            <>피부 속 콜라겐 생성을 유도하여 시간이 지날수록 탄력 있는 피부로 개선됩니다.</>
          ),
        },
        {
          num: '2.',
          title: '자연스러운 볼륨 리프팅 효과',
          txt: (
            <>
              볼륨과 리프팅을 동시에 유도하며, 인위적이지 않은 부드러운 결과를 제공합니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '오랜 지속력과 높은 만족도',
          txt: (
            <>리프팅 효과가 장기간 유지되며, 다양한 응용 디자인이 가능합니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '히알루론산(Hyaluronic Acid) 성분으로 피부 조직과 자연 결합',
          txt: (
            <>피부에 부드럽게 밀착되어 매끄러운 볼륨을 형성합니다.</>
          ),
        },
        {
          num: '2.',
          title: '꺼진 부위의 볼륨 복원 및 주름 개선',
          txt: (
            <>
              팔자주름·마리오네트·인디언밴드 등 탄력이 부족한 부위에 적합합니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '자연스러운 윤곽과 탄력 강화',
          txt: (
            <>얼굴 전반의 균형을 맞추며, 탄력 있는 동안 윤곽을 완성합니다.</>
          ),
        },
      ],
    },
    {
      items: [
        {
          num: '1.',
          title: '근육의 움직임을 조절해 주름 완화',
          txt: (
            <>표정근 작용을 완화시켜 잔주름과 표정주름을 동시에 개선합니다.</>
          ),
        },
        {
          num: '2.',
          title: '피부결 및 모공 개선 효과',
          txt: (
            <>
              리프팅과 병행 시 피부결이 매끄러워지고 모공이 축소됩니다.
            </>
          ),
        },
        {
          num: '3.',
          title: '자연스럽고 생기 있는 인상 완성',
          txt: (
            <>피부 탄력을 높여 맑고 정돈된 인상을 만들어줍니다.</>
          ),
        },
      ],
    },
  ],
};

// hands section data
const handsData = [
  {
    img: '/images/sub/img-hand-balance-lifting01.jpg',
    tit: '노화의 ‘원인’을 개선하는 맞춤 설계',
    txt: (
      <>
        피부층 · 지방층 · 근육층 각각의 문제를 진단해
        단계별로 복합 개선이 가능합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-balance-lifting02.jpg',
    tit: 'PDO·PLLA 실의 안정적인 리프팅 시스템',
    txt: (
      <>
        인체에 안전한 실을 사용해 강력한 견인력과 긴 지속력을 유지합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-balance-lifting03.jpg',
    tit: '필러 + 실 + 보톡스의 시너지 효과',
    txt: (
      <>
        즉각적인 리프팅 효과와 장기적인 콜라겐 재생을 동시에 유도합니다.
      </>
    ),
  },
  {
    img: '/images/sub/img-hand-balance-lifting04.jpg',
    tit: '개인별 맞춤 디자인 리프팅',
    txt: (
      <>
        모두에게 동일한 디자인을 적용하지 않고,
        얼굴형과 노화 정도에 따라 세밀하게 설계합니다.
      </>
    ),
  },
];

// recommend section data
const recommendData = [
  {
    num: '1',
    tit: '얼굴의 여러 부위가 동시에 처지거나 꺼짐이 고민인 분',
    txt: <>실 · 필러 · 보톡스 조합으로 복합적인 개선을 원하시는 분께 적합합니다.</>,
  },
  {
    num: '2',
    tit: '팔자주름 · 마리오네트 등으로 인상이 피로해 보이는 분',
    txt: <>자연스럽고 생기 있는 인상을 되찾고 싶은 분께 권장됩니다.</>,
  },
  {
    num: '3',
    tit: '수술 없이 리프팅 효과를 원하시는 분',
    txt: <>비수술 복합 프로그램으로 빠르고 안전한 결과를 원하는 분께 알맞습니다.</>,
  },
  {
    num: '4',
    tit: '즉각적인 효과와 장기적인 탄력을 함께 원하는 분',
    txt: <>시술 직후 리프팅과 시간이 지날수록 탄력 개선을 경험하고 싶은 분께 추천됩니다.</>,
  },
];

// core-value section data
const coreValueData = [
  {
    iconImg: '/images/sub/icon-core-value01.svg',
    img: '/images/sub/img-core-value01.jpg',
    imgMob: '/images/sub/img-core-value01-mob.jpg',
    tit: '1. 황금비율을 향한 원장님의 진심 어린 1:1 디자인',
    txt: (
      <>
        골드제이 원장님은 고객님의 이야기를 경청하고, 얼굴 윤곽, 표정 습관, 노화 패턴 등을 손수
        파악하여 황금비율에 가까운 맞춤 디자인을 직접 설계합니다.
      </>
    ),
  },
  {
    iconImg: '/images/sub/icon-core-value02.svg',
    img: '/images/sub/img-core-value02.jpg',
    imgMob: '/images/sub/img-core-value02-mob.jpg',
    tit: '2. 눈에 보이는 과학적 정밀 시스템',
    txt: (
      <>
        골드제이는 감(感)에 의존하지 않습니다. 초음파를 비롯한 전문 진단 장비를 활용하여 피부 속 상태를 정확하게 측정합니다.
      </>
    ),
  },
  {
    iconImg: '/images/sub/icon-core-value03.svg',
    img: '/images/sub/img-core-value03.jpg',
    imgMob: '/images/sub/img-core-value03-mob.jpg',
    tit: '3. 안전하고 섬세한 시술로 완성하는 자연스러운 결과',
    txt: (
      <>
        진단과 디자인이 아무리 좋아도 시술이 섬세하지 못하면 부자연스럽습니다. 골드제이 원장님은 정밀 진단 데이터를 바탕으로 오차 없는 정교한 테크닉을 적용합니다.
      </>
    ),
  },
];

const skinTabs = [
  {
    num: 1,
    btnImgOn: '/images/sub/img-collagen-tab01.png',
    info: {
      tit: '스컬트라 (Sculpter)',
      txt: (
        <>
          스컬트라는 PLLA(Poly lactic Acid)란 성분으로 이루어져 콜라겐 생성을 유도합니다.
          <br />
          미국 FDA 승인 및 한국 식약처 허가를 받은 콜라겐 생성 촉진 주사로 체내 콜라겐 생성을
          활성화하여 볼륨이 꺼진 부위에 자연스럽게 볼륨을 채워줍니다.
          <br />
          또한 재생인자를 통해 콜라겐을 자극하여 피부 깊숙한 곳까지 재생시킵니다.
        </>
      ),
    },
    tag: ['피부결 개선', '주름 개선', '피부 탄력'],
    img: '/images/sub/img-collagen01.jpg',
  },
  {
    num: 2,
    btnImgOn: '/images/sub/img-collagen-tab02.png',
    info: {
      tit: '레디어스 (Radiesse)',
      txt: (
        <>
          레디어스는 체내에 존재하는 미네랄 CaHA로 미국 FDA의 승인을 받고 안전성이 입증된 콜라겐
          부스터입니다.
          <br />
          레디어스는 피부 진피 아래쪽에 직접적으로 콜라겐 합성을 유도하는 물질을 주입하여 즉시
          차오르는 볼륨과 피부결, 피부톤, 주름 등을 자연스럽게 개선시켜
          <br />
          줍니다.
        </>
      ),
    },
    tag: ['피부톤 개선', '주름 개선', '피부결 탄력'],
    img: '/images/sub/img-collagen02.jpg',
  },
  {
    num: 3,
    btnImgOn: '/images/sub/img-collagen-tab03.png',
    info: {
      tit: '쥬베룩 (JuveLook) - 볼륨, 스킨, I(아이), G(글램)',
      txt: (
        <>
          쥬베룩은 식약처 허가를 받아 안전성을 입증받은 제품으로 미국 FDA의 승인을 받은 <br />
          물질인 고분자 PLA와 HA(히알루론산)를 결합시킨 콜라겐 생성 주사입니다.
          <br />
          자가 콜라겐 생성 촉진이 뛰어나기 때문에 피부결, 잔주름, 모공 및 흉터 개선에 효과가 있어
          자연스러운 안티에이징이 가능합니다.
        </>
      ),
    },
    tag: ['피부결 개선', '피부톤 개선', '모공 및 흉터 개선'],
    img: '/images/sub/img-collagen03.jpg',
  },
  {
    num: 4,
    btnImgOn: '/images/sub/img-collagen-tab04.png',
    info: {
      tit: '엘라비에 리투오 (Elravie Re2O)',
      txt: (
        <>
          엘라비에 리투오는 무세포동종진피(hADM)를 미분화시켜 가공한 재료로, 콜라겐뿐만 아니라
          엘라스틴, 히알루론산 등 실제 피부 ECM(세포외 기질) 성분으로 구성된 차세대 ECM
          부스터입니다. <br />
          피부 속 콜라겐과 엘라스틴을 포함한 즉각적이고, 근본적인 피부 개선에 도움을 줍니다.
        </>
      ),
    },
    tag: ['피부 탄력 및 밀도 개선', '피부 구조 복원'],
    img: '/images/sub/img-collagen04.jpg',
  },
  {
    num: 5,
    btnImgOn: '/images/sub/img-collagen-tab05.png',
    info: {
      tit: '셀안티에이징(줄기 세포 피부 주사)',
      txt: (
        <>
          골드제이의 셀 안티에이징 줄기세포는 인체를 구성하는 다양한 세포나 조직으로 <br />
          분화할 수 있는 능력과 스스로 증식할 수 있는 능력을 가진 미분화 세포입니다. <br />
          이는 피부, 장기 기능, 면역력 등 전반적인 신체 기능을 활성화하여 근본적인 건강 개선과
          항노화에 <br />
          도움을 줍니다.
        </>
      ),
    },
    tag: ['면역 기능 강화', '신체 내부 재생 능력 향상'],
    img: '/images/sub/img-collagen05.jpg',
  },
];

export default function BalanceLiftingPage() {
  const isDevice = useDevice();
  const swiperRef = useRef<any>(null);
  const hands = useRef<any>(null);
  const handsSec = useRef<any>(null);
  const [tabActiveIndex, setTabActiveIndex] = useState(0);

  // video motion start
  const videoSecRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLDivElement | null>(null);
  const wallLeftRef = useRef<HTMLDivElement | null>(null);
  const wallRightRef = useRef<HTMLDivElement | null>(null);

  // tab
  const [activeTab, setActiveTab] = useState(0);

  // clock
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const MAX_INDEX = clockData.length - 1;

  useEffect(() => {
    if (!isAutoPlay) return;

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % clockData.length);
    }, 6000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isAutoPlay]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    if (intervalRef.current) clearInterval(intervalRef.current);

    setActiveIndex((prev) => (prev === 0 ? clockData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    if (intervalRef.current) clearInterval(intervalRef.current);

    setActiveIndex((prev) => (prev + 1) % clockData.length);
  };

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  //Video
  useEffect(() => {
    if (!videoSecRef.current || !wallLeftRef.current || !wallRightRef.current) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: videoSecRef.current,
        start: 'top top',
        onEnter: () => {
          gsap.to(videoRef.current, {
            opacity: 1,
            duration: 1,
          });
          gsap.to(wallLeftRef.current, {
            left: '-50%',
            duration: 2,
          });
          gsap.to(wallRightRef.current, {
            right: '-50%',
            duration: 2,
          });
        },
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  // hands section
  useEffect(() => {
    gsap.to(hands.current, {
      maskPosition: 0,
      scrollTrigger: {
        trigger: handsSec.current,
        start: 'top center',
      },
    });
  }, []);
  return (
    <>
      {/* sub clock section start */}
      <div className="sub-clock-section">
        <div className="content">
          <div className="left-box">
            <div className="hour-txt">
              <div className="txt">Age reset solution</div>
              <div className="txt">
                Balance <br />
                Lifting
              </div>
              <div className="txt">Glow Fit Eyes</div>
              <div className="txt">
                Balanced <br />
                Smile
              </div>
            </div>
            <div className="tab-panel">
              {clockData.map((item, i) => (
                <div key={i} className={`tab-list ${activeIndex === i ? 'active' : ''}`}>
                  <Image src={item.img} alt="" width={393} height={393} />
                </div>
              ))}
            </div>
            <div className="clock-hands">
              <div
                className="hour-hand"
                style={{
                  transform: `translateX(-50%) rotate(${handAngle[activeIndex]?.hour}deg)`,
                }}
              ></div>
              <div
                className="minute-hand"
                style={{
                  transform: `translateX(-50%) rotate(${handAngle[activeIndex]?.minute}deg)`,
                }}
              ></div>
              <div className="clock-circle"></div>
            </div>
            <div className="clock"></div>
          </div>
          <div className="right-box">
            <div className="tit-wrap">
              <div className="sub-tit">GJ Age reset solution</div>
              <div className="tit">
                골드제이에서 당신의 시간을 되돌리는 듯한 변화를 경험해보세요.
              </div>
            </div>
            <div className="tab-info">
              {clockData.map((item, i) => (
                <div key={i} className={`info-list ${activeIndex === i ? 'active' : ''}`}>
                  <div className="tit">{item.tit}</div>
                  <div className="sub-tit">{item.subTit}</div>
                  <p className="txt">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="tab-btn-wrap">
              <button className="tab-btn prev" onClick={handlePrev} />
              <button className="tab-btn next" onClick={handleNext} />
            </div>
          </div>
        </div>
      </div>
      {/* sub clock section end */}
      {/* sub hero section start */}
      <div className={`tit-sec sub-hero-section`}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">About Balance Lifting</div>
          <div className="tit">밸런스 리프팅이란?</div>
          <p className="txt">
            골드제이 밸런스 리프팅(Balance Lifting) 은 개인의 노화 진행 단계와 얼굴 구조에 따라 처진
            부위, 꺼진 볼륨, 잔주름 등을 복합적으로 개선하는 맞춤형 리프팅 프로그램입니다. 골드제이
            밸런스 리프팅은 실리프팅 , 필러, 보톡스를 피부 상태 · 볼륨 · 탄력 저하 정도에 맞춰
            조합하는 맞춤 시술로, 자연스러운 인상 개선과 조화로운 윤곽을 동시에 완성합니다.
          </p>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image
            className="only-pc"
            src={'/images/sub/img-balance-lifting01.png'}
            alt=""
            width={1440}
            height={540}
          />
          <Image
            className="only-mob"
            src={'/images/sub/img-balance-lifting01.png'}
            alt=""
            width={335}
            height={173}
          />
        </div>
      </div>
      {/* tab text section end */}
      {/* card section start */}
      <div className="tit-sec sub-card-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Advantages of Balance Lifting</div>
          <div className="tit">밸런스 리프팅의 장점</div>
        </div>
        <div className={`card-wrap col-${cards.length}`} data-aos="fade-up">
          {cards.map((item, i) => (
            <SubCardSection key={i} {...item} />
          ))}
        </div>
      </div>
      {/* card section end */}
      {/* mask section start */}
      <div className="tit-sec sub-mask-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Balance Lifting Treatment</div>
          <div className="tit">밸런스 리프팅 시술 가능 부위</div>
        </div>
        <div className="content" data-aos="fade-up">
          <SubMaskSection data={maskData} />
        </div>
        <div className="floating-txt">
          <div className="track">
            <div className="item">Balance Lifting Balance Lifting</div>
            <div className="item">Balance Lifting Balance Lifting</div>
          </div>
        </div>
      </div>
      {/* mask section end */}
      {/* tab text section start */}
      <div className="tit-sec tab-process-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Balance Lifting Treatment Process</div>
          <div className="tit">밸런스 리프팅 시술 과정</div>
        </div>
        {isDevice === 'pc' || isDevice === 'tablet' ? (
          <>
            {/* pc, tablet */}
            <div className="tab-con" data-aos="fade-up">
              <div className="tab-btn-wrap">
                {tabProcessData.map((item, i) => (
                  <div
                    className={`btn-list ${tabActiveIndex === i ? 'active' : ''}`}
                    key={i}
                    onClick={() => setTabActiveIndex(i)}
                  >
                    <div className="num">
                      <span>{item.num}</span>
                    </div>
                    <button className="tab-btn">{item.tab}</button>
                  </div>
                ))}
              </div>
              <div className="tab-content">
                {tabProcessData.map((item, i) => (
                  <p className={`txt ${tabActiveIndex === i ? 'active' : ''}`} key={i}>
                    {item.txt}
                  </p>
                ))}
              </div>
              <div className="img-box">
                <Image src={'/images/sub/img-sub-process01.jpg'} alt="" width={1440} height={520} />
              </div>
            </div>
          </>
        ) : (
          <>
            {/* mobile */}
            <div className="content" data-aos="fade-up">
              <div className="txt-box">
                {tabProcessData.map((item, i) => (
                  <div className="txt-list" key={i}>
                    <div className="num">{item.num}</div>
                    <div className="tit">{item.tab}</div>
                    <div className="txt">{item.txt}</div>
                  </div>
                ))}
              </div>
              <div className="img-box">
                <Image
                  src={'/images/sub/img-sub-process01.jpg'}
                  alt=""
                  width={333}
                  height={220}
                />
              </div>
            </div>
          </>
        )}
      </div>
      {/* tab text section end */}
      {/* accordion section start */}
      <div className="tit-sec accordion-section">
        <div className="content" data-aos="fade-up">
          <SubAccordionSection data={accordionData} />
        </div>
      </div>
      {/* accordion section end */}
        {/* hands section start */}
      <div className="tit-sec hands-section" ref={handsSec}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Gold J Balance Lifting Speciality</div>
          <div className="tit">
            골드제이
            <br />
            밸런스 리프팅의<br />
             특별함
          </div>
          <div className="img-box">
            <img src="/images/common/img-hands-on.png" alt="" className="path-out" ref={hands} />
            <img src="/images/common/img-hands-off.png" alt="" />
          </div>
        </div>
        <div className="content" data-aos="fade-up">
          <HandsSwiper data={handsData} />
        </div>
      </div>
      {/* hands section start */}
      {/* recommend section start */}
      <div className="tit-sec recommend-section">
        <div className="content" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Balance Lifting</div>
            <div className="tit">밸런스 리프팅 이런 분들께 권장합니다</div>
          </div>
          <div className="info-wrap">
            {recommendData.map((item, i) => (
              <div className="info-list" key={i}>
                <div className="num">
                  <span>{item.num}</span>
                </div>
                <div className="txt-wrap">
                  <div className="tit">{item.tit}</div>
                  <p className="txt">{item.txt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="img-box" data-aos="fade-up">
          <Image src={'/images/sub/img-sub-recommend.jpg'} alt="" width={488} height={620} />
        </div>
      </div>
      {/* recommend section end */}
      {/* balance section start */}
      <div className="tit-sec balance-section">
        <div className="left-box" data-aos="fade-up">
          <div className="img-box">
            <Image src={'/images/sub/img-sub-balance01.jpg'} alt="" width={610} height={680} />
          </div>
        </div>
        <div className="right-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">More Balanced Beauty</div>
            <div className="tit">
              완성도를 더하는 시너지 조합
              <br /> GJ 밸런스 시술 추천
            </div>
          </div>
          <Swiper className="balance-swiper" slidesPerView={'auto'}>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/signature/glow-fit-eyes">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-glow-fit-eyes.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">글로우 핏 아이즈 </div>
                  <p className="txt">
                    밸런스 리프팅과 함께하면 눈가의 탄력과 
                    밝기까지 개선되어 얼굴 전체가 더욱 선명하고 
                    젊은 인상으로 완성됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide className="balance-list">
              <Link href="/ko/filler/signature/balanced-smile">
                <div className="img-box">
                  <Image
                    src={'/images/sub/img-balance-balanced-smile.jpg'}
                    alt=""
                    width={300}
                    height={352}
                  />
                </div>
                <div className="info-wrap">
                  <div className="tit">밸런스드 스마일</div>
                  <p className="txt">
                    밸런스 리프팅과 함께하면 전체 리프팅 효과에 
                    더해 입가 라인까지 자연스럽게 정돈되어한층 부드럽고 생기 있는 인상으로 완성됩니다.
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      {/* balance section end */}
      {/* coreValue section start */}
      <div className="tit-sec core-value-section" data-aos="fade-up">
        <div className="tit-wrap only-mob">
          <div className="sub-tit">Core Values of Gold J Clinic</div>
          <div className="tit">골드제이의원의 핵심가치</div>
        </div>
        <div className="content">
          <Swiper
            modules={[EffectFade, Pagination, Navigation]}
            className="coreval-swiper"
            effect="fade"
            fadeEffect={{ crossFade: true }}
            slidesPerView={1}
            navigation={{
              nextEl: ".btn-next",
              prevEl: ".btn-prev",
            }}
          >
            {coreValueData.map((item, i) => (
              <SwiperSlide className="coreval-list" key={i}>
                <div className="left-box box-area">
                  <div className="img-box">
                    <Image
                      src={`${isDevice === "pc" ? item.img : item.imgMob }`}
                      alt=""
                      width={832}
                      height={539}
                    />
                  </div>
                </div>
                <div className="right-box box-area">
                  <div className="tit-wrap only-pc">
                    <div className="sub-tit">Core Values of Gold J Clinic</div>
                    <div className="tit">골드제이의원의 핵심가치</div>
                  </div>
                  <div className="img-box">
                    <Image src={item.iconImg} alt="" fill />
                  </div>
                  <div className="txt-box">
                    <div className="tit">{item.tit}</div>
                    <p className="txt">{item.txt}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
            <div className="btn-wrap">
              <button className="btn-prev"></button>
              <button className="btn-next"></button>
            </div>
          </Swiper>
        </div>
      </div>
      {/* coreValue section end */}
      {/* review section start */}
      <div className="tit-sec review-section">
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">Before & After</div>
        </div>
        <div className="content" data-aos="fade-up">
          <Swiper className="review-swiper" slidesPerView={'auto'}>
            <SwiperSlide className="review-list login">
              <button>
                <div className="img-box">
                  <div className="before">
                    <Image
                      src={'/images/sub/img-review-before-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image
                      src={'/images/sub/img-review-after-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                </div>
                <div className="info-box">
                  <div className="tit">시그니처 리프팅</div>
                </div>
              </button>
            </SwiperSlide>
            <SwiperSlide className="review-list">
              <button>
                <div className="img-box">
                  <div className="before">
                    <Image
                      src={'/images/sub/img-review-before-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image
                      src={'/images/sub/img-review-after-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                </div>
                <div className="info-box">
                  <div className="tit">시그니처 리프팅</div>
                </div>
              </button>
            </SwiperSlide>
            <SwiperSlide className="review-list">
              <button>
                <div className="img-box">
                  <div className="before">
                    <Image
                      src={'/images/sub/img-review-before-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image
                      src={'/images/sub/img-review-after-demo.jpg'}
                      alt=""
                      width={233}
                      height={233}
                      priority
                    />
                  </div>
                </div>
                <div className="info-box">
                  <div className="tit">시그니처 리프팅</div>
                </div>
              </button>
            </SwiperSlide>
          </Swiper>
          <button className="primary-btn big center">
            <span>비포 & 애프터 전체보기</span>
          </button>
        </div>
      </div>
      {/* review section end */}

      {/* oxy tab section start */}
      <div className="skin-tab-section con-1440 type-age">
        <div className="left-box">
          <div className="tit-wrap">
            <div className="sub-tit">GJ Collagen Center</div>
            <div className="tit">
              품질에 기술은 더한
              <br />
              골드제이 콜라겐 시술 종류
            </div>
          </div>
          <div className="hide-img">
            {skinTabs.map((tab, i) => (
              <div className={`img-box ${activeTab === i ? 'active' : ''}`} key={i}>
                <Image className="on" src={tab.img} alt="" width={188} height={210} />
              </div>
            ))}
          </div>
          {/* tab buttons */}
          <div className="tab-btn-wrap">
            {skinTabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(i);
                }}
              >
                <div className="img-box">
                  <Image className="on" src={tab.btnImgOn} alt="" width={120} height={120} />
                </div>
              </button>
            ))}
          </div>

          {/* tab infos */}
          <div className="tab-info-wrap">
            {skinTabs.map((tab, i) => (
              <div className={`tab-info ${activeTab === i ? 'active' : ''}`} key={i}>
                <div className="tit-wrap">
                  <div className="tit">
                    <span className="num">{tab.num}</span>
                    {tab.info.tit}
                  </div>
                  <div className="tag-wrap">
                    {tab.tag?.map((tagItem, idx) => (
                      <div className="tag" key={idx}>
                        {tagItem}
                      </div>
                    ))}
                  </div>
                  <p className="txt">{tab.info.txt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* tab panels */}
        <div className="right-box">
          <div className="tab-panel">
            {skinTabs.map((tab, i) => (
              <div className={`tab-list ${activeTab === i ? 'active' : ''}`} key={i}>
                <div className="img-box">
                  <Image src={tab.img} alt="" width={588} height={686} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* counting section start */}
      <div className="counting-section">
        <div className="tit-wrap">
          <div className="sub-tit">
            볼륨을 가장 잘 아는 볼륨 전문가가 모여 당신의 노화를 가장 자연스럽게 해결합니다.
          </div>
          <div className="tit">GJ 콜라겐 센터 설립</div>
          <p className="txt">
            10년이상 볼륨 리프팅 경력, 콜라겐 시술 5000케이스 달성
            <br />
            레디어스, 쥬베룩, 스컬트라 공식 인증 병원
            <br />
            노화로 인해 볼륨이 감소한 부분을 정확하게 진단하고 고민을 해결하는데 집중합니다
          </p>
        </div>
        <ul className="count-wrap">
          <li className="count">
            <CountUp end={3} duration={2} enableScrollSpy scrollSpyOnce startOnMount={false}>
              {({ countUpRef }) => <span className="count-num" ref={countUpRef} />}
            </CountUp>
            <p className="txt">
              콜라겐 <br className="only-mob" /> 닥터 3인
            </p>
          </li>
          <li className="count">
            <CountUp end={5000} duration={2} enableScrollSpy scrollSpyOnce startOnMount={false}>
              {({ countUpRef }) => <span className="count-num" ref={countUpRef} />}
            </CountUp>
            <p className="txt">
              콜라겐 시술 <br className="only-mob" /> 5000 케이스
            </p>
          </li>
          <li className="count">
            <CountUp end={1} duration={2} enableScrollSpy scrollSpyOnce startOnMount={false}>
              {({ countUpRef }) => <span className="count-num" ref={countUpRef} />}
            </CountUp>
            <p className="txt">
              정품, 정량 <br className="only-mob" /> 1병(vial) 원칙
            </p>
          </li>
        </ul>
        <div className="video-box">
          <video className="only-pc" src="/videos/sub-count.mp4" loop muted playsInline autoPlay />
          <video
            className="only-mob"
            src="/videos/sub-count-mob.mp4"
            loop
            muted
            playsInline
            autoPlay
          />
        </div>
      </div>
      {/* counting section end */}
      {/* after care section start */}
      <div className="after-care-section con-1440 tit-sec">
        <div className="content">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="sub-tit">GOLD J After-care Program</div>
              <div className="tit">당신의 피부, 회복까지 아름답게</div>
              <p className="txt">
                시술의 결과는 시술 직후로 끝나지 않습니다. 골드제이는 고객의 피부가 더욱 안정적이고
                건강하게 회복될 수 있도록 전문적인 애프터 케어 프로그램을 제공합니다.
              </p>
              <p className="txt">
                콜라겐 주사 이후, <span>아르기닌 · 아미노산</span>등 영양 성분을 보충하여 피부 속
                콜라겐 합성을 촉진하고, 시술 효과를 극대화합니다. 작은 차이가 결과를 바꾸듯,
                골드제이는 시술 후의 케어까지 세심하게 설계합니다.
              </p>
            </div>
            <div className="img-wrap">
              <div className="img-box">
                <Image
                  src={'/images/sub/img-after-care-other01.jpg'}
                  alt=""
                  width={170}
                  height={120}
                />
              </div>
              <div className="img-box">
                <Image
                  src={'/images/sub/img-after-care-other02.jpg'}
                  alt=""
                  width={170}
                  height={120}
                />
              </div>
            </div>
          </div>
          <div className="right-box">
            <div className="img-box">
              <Image src={'/images/sub/img-after-care.png'} alt="" width={600} height={600} />
            </div>
          </div>
        </div>
      </div>
      {/* after care section end */}
      {/* sub heritage section start */}
      <div className="tit-sec heritage-section type2">
        <div className="content">
          <div className="left-box" data-aos="fade-up">
            <div className="tit-wrap">
              <div className="tit">Gold J Heritage</div>
              <div className="img-box">
                <Image src={'/images/sub/icon-heritage-type2.svg'} alt="" width={90} height={90} />
              </div>
              <p className="txt">
                골드제이는 볼륨만 10년 이상 연구한 이현주 원장님의 노하우를{' '}
                <br className="only-pc" />
                계승하여 볼륨 리프팅 연구를 위한 <br className="only-pc" />
                콜라겐 센터를 설립하였습니다.
              </p>
              <p className="txt">
                골드제이 콜라겐 센터는 원장님의 정확한 1:1 개별 커스텀이 진행됩니다.
                <br className="only-pc" />
                노화를 예방하는 최적의 시술을 끊임없이 연구하며 <br className="only-pc" />
                앞으로도 많은분들의 아름다움을 골드제이가 함께하겠습니다.
              </p>
            </div>
          </div>
          <div className="right-box" data-aos="fade-up">
            <Image src={'/images/sub/img-heritage-type2.png'} alt="" width={705} height={622} />
          </div>
        </div>
      </div>
      {/* sub heritage section end */}

      {/* video section start */}
      <div className="tit-sec video-visual-section" ref={videoSecRef}>
        <div className="tit-wrap" data-aos="fade-up">
          <div className="sub-tit">The Authority in Lip Filler</div>
          <div className="tit">입술 디자인의 기준을 만듭니다.</div>
          <div className="txt">
            레스틸렌 공식 LMT가 직접 연구 · 시술하는 ‘터치업 키스’
            <br className="only-pc" />
            입술 시술은 단순한 볼륨 주입이 아니라, 움직임 · 탄성 · 윤곽을 모두 고려한 정교한 디자인
            시술입니다.
            <br className="only-pc" />
            골드제이는 갈더마(Galderma) 레스틸렌 공식 LMT(Local Mentor Trainer)로 활동 중인 전문의가
            직접 프로토콜을 연구 · 개발하며,
            <br className="only-pc" />
            안전하고 자연스러운 입체 입술 디자인을 구현하는 ‘터치업키스 프로그램’을 운영합니다.
          </div>
        </div>
        <div className="video-wrap" ref={videoRef}>
          <div className="video-box">
            <div className="wall-wrap">
              <div className="wall left-wall" ref={wallLeftRef}></div>
              <div className="wall right-wall" ref={wallRightRef}></div>
            </div>
            <video src="/videos/sub-video-section01.mp4" autoPlay playsInline muted loop></video>
          </div>
        </div>
      </div>
      {/* video section end */}
      {/* cert section start */}
      <div
        className="tit-sec cert-section"
        style={{ background: `url(${certData[0]!.bgImage}) no-repeat 0 / cover` }}
      >
        <div className="content" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="box-tit">골드제이만의 독자적인 기술력과 노하우를 담았습니다.</div>
            <div className="sub-tit">오직 골드제이에서만 만날 수 있는</div>
            <div className="tit">{certData[0]?.tit}</div>
            <p className="txt">{certData[0]?.txt}</p>
          </div>
          <div className="img-box">
            <p className="txt">{certData[0]?.certTxt}</p>
          </div>
          <div className="cert-box">
            <Image src={certData[0]!.certImg} alt="" width={212} height={300} />
          </div>
          <div className="txt-box">
            <p className="txt">
              본 명칭은 골드제이의원의 등록상표로, 지적재산권의 보호를 받습니다.
              <br className="only-pc" />
              무단 도용 복제 사용 시 상표법 및 부정경쟁방지법에 따라 민형사상 법적 책임이
              부과됩니다. 골드제이의원은 지적재산권 보호를 위해 모든 법적 조치를 취할 것입니다.
            </p>
          </div>
        </div>
      </div>
      {/* cert section end */}
    </>
  );
}
