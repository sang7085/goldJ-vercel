'use client';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useLenis } from '@/provider/lenisProvider';

// plugin
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const columnData = [
  {
    id: 1,
    title: '브라이트아이즈란 무엇인가?',
    txt: (
      <>
        피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수
        있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면,
        실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한
        브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.
      </>
    ),
    image: '/images/sub/img-column-detail-demo.jpg',
  },
  {
    id: 2,
    title: '브라이트아이즈란 무엇인가?',
    txt: (
      <>
        피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수
        있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면,
        실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한
        브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.
      </>
    ),
    image: '/images/sub/img-column-detail-demo.jpg',
  },
  {
    id: 3,
    title: '브라이트아이즈란 무엇인가?',
    txt: (
      <>
        피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수
        있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면,
        실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한
        브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.
      </>
    ),
    image: '/images/sub/img-column-detail-demo.jpg',
  },
];

export default function ColumnDetailPage() {
  const isDevice = useDevice();
  const [activeIndex, setActiveIndex] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLDivElement>(null);

  const lenis = useLenis();

  const scrollToTab = (index: number) => {
    const el = document.getElementById(`tab-${index}`);
    if (!el || !lenis) return;

    setActiveIndex(index);

    lenis.scrollTo(el, {
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
  };

  useEffect(() => {
    if (!wrapRef.current || !tocRef.current) return;
  
    gsap.registerPlugin(ScrollTrigger);
  
    ScrollTrigger.matchMedia({
      // ✅ PC만 pin
      '(min-width: 1024px)': () => {
        const trigger = ScrollTrigger.create({
          trigger: wrapRef.current!,
          start: 'top 15rem',
          end: 'bottom center',
          pin: tocRef.current!,
          pinSpacing: false,
          pinType: 'transform',
          anticipatePin: 1,
        });
  
        return () => {
          trigger.kill();
        };
      },
  
      '(max-width: 1023px)': () => {
        gsap.set(tocRef.current!, {
          clearProps: 'all',
        });
      },
    });
  
  }, []);

  return (
    <>
      <div className="column-detail con-1440">
        <div className="tit-wrap">
          <div className="tit">브라이트아이즈로 수술없이 다크서클 개선할 수 있을까?</div>
          <p className="date">2025.11.10</p>
        </div>
        <div className="content" ref={wrapRef}>
          <div className="fixed-item" ref={tocRef}>
            <div className="tit">목차</div>
            <ul className="list-wrap">
              {columnData.map((item, i) => (
                <li className={`list ${activeIndex === i ? 'active' : ''}`} key={i}>
                  <button onClick={() => scrollToTab(i)}>
                    <span className="num">{item.id}</span>
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="flow-item">
            {columnData.map((item, i) => (
              <div className="flow-list" id={`tab-${i}`} key={i}>
                <div className="tit">{item.title}</div>
                <p className="txt">{item.txt}</p>
                <div className="img-box">
                  <Image src={item.image} alt="" width={600} height={354} quality={90} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <Link href={"/ko/column"} className="primary-btn big center">
          <span>목록보기</span>
        </Link>
      </div>
    </>
  );
}
