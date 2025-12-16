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
    txt: <>피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수 있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면, 실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한 브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.</>,
    image: '/images/sub/img-column-detail-demo.jpg',
  },
  {
    id: 2,
    title: '브라이트아이즈란 무엇인가?',
    txt: <>피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수 있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면, 실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한 브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.</>,
    image: '/images/sub/img-column-detail-demo.jpg',
  },
  {
    id: 3,
    title: '브라이트아이즈란 무엇인가?',
    txt: <>피곤하지 않아도 “요즘 피곤해 보여요”라는 말을 자주 듣는다면, 그림자형 다크서클이 원인일 수 있습니다. 특히 눈밑꺼짐과 지방 돌출이 만들어내는 단차 때문에 조명 아래서 그림자가 생기면, 실제보다 더 피곤하고 예민해 보이는 인상을 주죠. 오늘은 수술 없이도 개선 가능한 브라이트아이즈(눈밑 전용 제품) 시술을 대해 살펴볼게요.</>,
    image: '/images/sub/img-column-detail-demo.jpg',
  },
];

export default function ColumnPage() {
  const isDevice = useDevice();
  const [activeIndex, setActiveIndex] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLDivElement>(null);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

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

  return (
    <>
      <div className="column-section con-1440 tit-sec">
        <div className="left-box" data-aos="fade-up">
          <div className="img-box">
            <Image src={'/images/sub/img-sub-column01.jpg'} alt="" width={588} height={740} />
          </div>
        </div>
        <div className="right-box" data-aos="fade-up">
          <div className="tit-wrap">
            <div className="sub-tit">Gold J Column</div>
            <div className="tit">
              골드제이의원 <br />
              이현주 대표원장의 칼럼
            </div>
            <p className="txt">
              결국 병원을 다시 찾는다는 건, 단순히 시술의 결과 때문만은 아닙니다.
              <br className="only-pc" />첫 방문에서 느낀 신뢰, 세심한 진료 과정 그리고 작은 부분까지
              놓치지 <br className="only-pc" />
              않으려는 마음이 모여 만들어지는 결과라고 생각합니다. <br className="only-pc" />
              골드제이의원은 한 분 한 분의 경험이 곧 우리의 실력이라 믿고 처음 오셨던
              <br className="only-pc" />그 마음 그대로 다시 찾아주실 때에도 변함없이 최선을
              다하겠습니다.
            </p>
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-sub-column02.jpg'} alt="" width={344} height={234} />
          </div>
        </div>
      </div>
      <div className="notice-sec con-1440">
        {/* top area */}
        <div className="content">
          <div className="board-top">
            <p className="total-count">
              총 <span>3</span>건
            </p>

            <div className="search-wrap">
              <input type="text" className="search-input" placeholder="검색어를 입력해주세요" />
              <button type="button" className="search-btn"></button>
            </div>
          </div>

          {/* list */}
          <div className="board-wrap">
            <ul className="board-body">
              <li className="board-row">
                <span className="col-num">3</span>
                <Link href="#" className="col-title">
                  제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이
                  들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이
                  들어갑니다. 제목이 들어갑니다.
                </Link>
                <span className="col-date">2025.11.10</span>
              </li>

              <li className="board-row">
                <span className="col-num">2</span>
                <Link href="#" className="col-title">
                  제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이
                  들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이
                  들어갑니다. 제목이 들어갑니다.
                </Link>
                <span className="col-date">2025.11.10</span>
              </li>

              <li className="board-row">
                <span className="col-num">1</span>
                <Link href="#" className="col-title">
                  제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이
                  들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이 들어갑니다. 제목이
                  들어갑니다. 제목이 들어갑니다.
                </Link>
                <span className="col-date">2025.11.10</span>
              </li>
            </ul>
          </div>
          <div className="pagination-wrap">
            <div className="prev-wrap">
              {/* 더이상 페이지 없을 때 disabled 클래스 */}
              <button className="prev more disabled"></button>
              <button className="prev"></button>
            </div>
            <div className="num-wrap">
              <button className="num active">1</button>
              <button className="num">2</button>
              <button className="num">3</button>
            </div>
            <div className="next-wrap">
              <button className="prev more"></button>
              <button className="prev"></button>
            </div>
          </div>
        </div>
      </div>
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
                  <button onClick={() => scrollToTab(i)}><span className="num">{item.id}</span>{item.title}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="flow-item">
            {columnData.map((item, i) => (
              <div className="flow-list" id={`tab-${i}`} key={i}>
                <div className="tit">{item.title}</div>
                <p className='txt'>{item.txt}</p>
                <div className="img-box">
                  <Image src={item.image} alt="" width={600} height={354} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="primary-btn big center">
          <span>목록보기</span>
        </button>
      </div>
    </>
  );
}
