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
import { EffectFade, Pagination, Navigation } from 'swiper/modules';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

type ClinicDay = {
  day: '월' | '화' | '수' | '목' | '금' | '토';
  status: '진료' | '휴진';
};

const doctorsData = [
  {
    button: '이현주 대표원장',
    name: '이현주',
    position: '대표원장',
    title: '필러 KOL, 리프팅 중점진료',
    img: '/images/sub/img-doctors01.jpg',
    imgMob: '/images/sub/img-doctors01-mob.jpg',
    desc: (
      <>
        아무리 마케팅을 잘해도 재진율이 낮다면 오래가기 어렵다고 생각합니다.
        <br className="only-pc" />
        골드제이의원을 찾아주신 모든 고객님들께 한 분 한 분 정성을 다해 진료하며,
        <br className="only-pc" />
        다녀가신 분들이 만족하시고 다시 내원하실 수 있도록 언제나 최선을 다해 노력하겠습니다.
      </>
    ),
    clinicHours: [
      { day: '월', status: '진료' },
      { day: '화', status: '진료' },
      { day: '수', status: '진료' },
      { day: '목', status: '휴진' },
      { day: '금', status: '진료' },
      { day: '토', status: '진료' },
    ],
    profile: [
      '경희대학교 의과대학/의학전문대학원 졸업',
      '삼성서울병원 수련',
      '원클리닉 인천점 부원장',
      '유앤아이의원 수원점 대표원장',
      '오빗의원 부원장',
      '노즈랩의원 부원장',
      '갈더마 공식 레스틸렌 LMT (local mentor trainer)',
      '갈더마 스컬트라 공식 마스터',
      '바임 글로벌 공식 쥬베룩 마이스터 (meister of JUVELOOK)',
      '멀츠 공식 벨로테로 엑스퍼트 커미티',
      '멀츠 공식 레디어스 TTT',
      '알마 공식 티타늄 코리아 마스터',
      '휴젤 채움, 바이리즌 공식 자문위원 (휴젤 프로토콜 개발센터 지정병원)',
      '하이드라페이셜 공식 자문위원 (하이드라페이셜 블랙 다이아몬드 센터 병원)',
      '엘러간 스킨바이브 by 쥬비덤 공식 매뉴얼 가이드 자문닥터 (Skinvive injection manual guide)',
      '스킨수티컬즈 ISC 센터 (Integrated Skin Care Center)',
    ],
  },
  {
    button: '김나현 원장',
    name: '김나현',
    position: '원장',
    title: '레이저, 스킨부스터 집중진료',
    img: '/images/sub/img-doctors02.jpg',
    imgMob: '/images/sub/img-doctors02-mob.jpg',
    desc: (
      <>
        섬세한 디테일과 진정성 있는 시술로 고객 한 분, 한 분께 다가갑니다.
        <br className="only-pc" />
        진심이 담긴 시술만이 최고의 결과를 만든다는 믿음으로, <br className="only-pc" />
        시술 시간이 오래 걸리더라도 정성과 책임을 다해 최상의 결과를 추구합니다.
      </>
    ),
    clinicHours: [
      { day: '월', status: '진료' },
      { day: '화', status: '진료' },
      { day: '수', status: '휴진' },
      { day: '목', status: '휴진' },
      { day: '금', status: '진료' },
      { day: '토', status: '진료' },
    ],
    profile: [
      '순천향대학교 의학과 졸업',
      '순천향대학교 서울병원 가정의학과 전문의',
      '시안의원 부원장',
      '여름의원 부원장',
      '멀츠 공식 울쎄라 마스터',
      '솔타 공식 써마지 마스터',
      '파마리서치 리쥬란 엑스퍼트',
      '알마 튠페이스 마스터',
      '미라젯 레이저 마스터',
    ],
  },
  {
    button: '도승연 원장',
    name: '도승연',
    position: '원장',
    title: '레이저, 필러 중점진료',
    img: '/images/sub/img-doctors03.jpg',
    imgMob: '/images/sub/img-doctors03-mob.jpg',
    desc: (
      <>
        고객 한 분 한 분이 가진 진정한 아름다움을 찾아드리기 위해 높은 완성도의 시술을 지향합니다.
        <br className="only-pc" />
        각자의 개성과 조화를 이루는 ‘나만의 아름다움’을 위해, 진심 어린 공감과 맞춤 시술로
        함께하겠습니다.
      </>
    ),
    clinicHours: [
      { day: '월', status: '진료' },
      { day: '화', status: '진료' },
      { day: '수', status: '휴진' },
      { day: '목', status: '진료' },
      { day: '금', status: '진료' },
      { day: '토', status: '진료' },
    ],
    profile: [
      '이화여자대학교 의과대학 졸업',
      '가톨릭중앙의료원 수련',
      '뷰티라운지 수원점 부원장',
      '멀츠 공식 울쎄라 마스터',
      '솔타 공식 써마지 마스터',
      '바임 쥬베룩 엑스퍼트',
      '휴젤 채움 엑스퍼트',
      '휴젤 바이리즌 엑스퍼트',
      '알마 티타늄리프팅 마스터',
      '올리지오 리프팅 마스터',
    ],
  },
  {
    button: '유정수 원장',
    name: '유정수',
    position: '원장',
    title: '레이저, 필러 중점진료',
    img: '/images/sub/img-doctors04.jpg',
    imgMob: '/images/sub/img-doctors04-mob.jpg',
    desc: (
      <>
        섬세한 기술과 정교한 감각으로 가장 조화로운 변화를 경험해보세요. <br className="only-pc" />
        균형 잡힌 디자인과 섬세한 손길로, 자연스럽지만 확실한 아름다움을 완성해 드리겠습니다.
      </>
    ),
    clinicHours: [
      { day: '월', status: '진료' },
      { day: '화', status: '휴진' },
      { day: '수', status: '진료' },
      { day: '목', status: '진료' },
      { day: '금', status: '진료' },
      { day: '토', status: '진료' },
    ],
    profile: [
      '중앙대학교 의과대학 졸업',
      '중앙대학교병원 수련',
      '메이퓨어의원 부원장',
      '멀츠 공식 울쎄라 마스터',
      '솔타 공식 써마지 마스터',
      '바임 쥬베룩 엑스퍼트',
      '휴젤 채움 엑스퍼트',
      '휴젤 바이리즌 엑스퍼트',
      '알마 티타늄리프팅 마스터',
    ],
  },
  // {
  //   button: '박성영 원장',
  //   name: '박성영',
  //   position: '원장',
  //   title: '레이저, 스킨부스터 집중 진료',
  //   img: '/images/sub/img-doctors05.jpg',
  //   imgMob: '/images/sub/img-doctors05-mob.jpg',
  //   desc: (
  //     <>
  //       진료는 상담을 거쳐 완성도를 쌓는 과정입니다. 빠른 변화를 권하지 않습니다.{' '}
  //       <br className="only-pc" />
  //       대신, 충분한 상담을 통해 오래 만족할 선택을 함께 고민합니다.
  //     </>
  //   ),
  //   clinicHours: [
  //     { day: '월', status: '진료' },
  //     { day: '화', status: '진료' },
  //     { day: '수', status: '진료' },
  //     { day: '목', status: '휴진' },
  //     { day: '금', status: '진료' },
  //     { day: '토', status: '진료' },
  //   ],
  //   profile: [
  //     '경북대학교 의과대학 졸업',
  //     '연세대학교 졸업',
  //     '닥터에버스의원 부원장',
  //     '스노우의원 부원장',
  //     '파머리서치 리쥬란 엑스퍼트',
  //     '알마 티타늄리프팅 마스터',
  //   ],
  // },
];

export default function DoctorsPage() {
  const lenis = useLenis();
  const [activeTab, setActiveTab] = useState(0);

  // Aos
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // 탭 이동 관련
  const tabWrapRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<HTMLButtonElement[]>([]);

  useEffect(() => {
    const container = tabWrapRef.current;
    const activeBtn = tabBtnRefs.current[activeTab];

    if (!container || !activeBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();

    const offset =
      btnRect.left -
      containerRect.left -
      (containerRect.width / 2 - btnRect.width / 2);

    container.scrollTo({
      left: container.scrollLeft + offset,
      behavior: 'smooth',
    });
  }, [activeTab]);

  return (
    <>
      {/* sub intro section start */}
      <div className="tit-sec con-1440 pdb-0 sub-intro-section">
        <div className="content" data-aos="fade-up">
          <div className="left-box">
            <div className="tit-wrap">
              <div className="sub-tit">GJ Clinic Doctors</div>
              <div className="tit">아름다움을 완성하는 전문 의료진</div>
              <p className="txt">
                환자 한 분 한 분의 아름다움을 과학적으로 연구하며,
                <br className="only-pc" />
                풍부한 임상 경험을 바탕으로 안전하고 세심한 진료를 제공합니다.
                <br className="only-pc" />
                골드제이의원 의료진은 자연스러운 결과와 높은 만족도를 위해
                <br className="only-pc" />
                끝까지 책임지는 진료를 약속드립니다.
              </p>
            </div>
          </div>
          <div className="right-box">
            <div className="img-box">
              <Image
                src={'/images/sub/img-doctors-intro.jpg'}
                alt=""
                width={976}
                height={600}
                priority
              />
            </div>
          </div>
        </div>
      </div>
      {/* sub intro section end */}
      {/* sub flow-txt-section start */}
      <div className="floating-txt flow-txt-section">
        <div className="track">
          <div className="item">Gold J Skin Design Clinic Gold J Skin Design Clinic</div>
          <div className="item">Gold J Skin Design Clinic Gold J Skin Design Clinic</div>
        </div>
      </div>
      {/* sub flow-txt-section end */}
      {/* sub doctors-section start */}
      <div className="doctors-section con-1440 pdt-0">
        <div className="tab-btn-wrap" ref={tabWrapRef}>
          {doctorsData.map((item, i) => (
            <button
              key={i}
              ref={(el) => {
                if (el) tabBtnRefs.current[i] = el;
              }}
              className={`tab-btn ${activeTab === i ? 'active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {item.button}
            </button>
          ))}
        </div>
        <div className="tab-panel">
          {doctorsData.map((item, i) => (
            <div className={`doctor-list ${activeTab === i ? 'active' : ''}`} key={i}>
              <div className="img-box">
                <Image className="only-pc" src={item.img} alt="" width={610} height={730} quality={90} />
                <Image className="only-mob" src={item.imgMob} alt="" width={333} height={240} quality={90} />
              </div>
              <div className="info-box">
                <div className="name">
                  {item.name} <span>{item.position}</span>
                </div>
                <div className="tit">{item.title}</div>
                <div className="txt">{item.desc}</div>
                <div className="clinic-hours">
                <div className="day-row">
                  {item.clinicHours.map((dayItem, idx) => (
                    <div
                      key={idx}
                      className={`day-col ${dayItem.status === '휴진' ? 'off' : 'on'}`}
                    >
                      <div className="day">{dayItem.day}</div>
                      <div className="status"><span>{dayItem.status}</span></div>
                    </div>
                  ))}
                </div>
              </div>
                <div
                  className="profile-box lenis-ignore"
                  onMouseEnter={() => lenis?.stop()}
                  onMouseLeave={() => lenis?.start()}
                >
                  <div className="profile-tit">학력 / 경력</div>
                  <ul className="item-wrap">
                    {item.profile.map((text, idx) => (
                      <li key={idx} className="item">
                        · {text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* sub doctors-section end */}
      {/* sub news section start */}
      {/* <div className="news-section">
        <div className="tit-wrap">
          <div className="sub-tit">Gold J News & Press</div>
          <div className="tit">언론보도</div>
        </div>
        <Swiper className="news-swiper"
          slidesPerView={"auto"}
          modules={[Navigation]}
          navigation={{
            prevEl: ".prev",
            nextEl: ".next",
          }}
        >
          <SwiperSlide className="news-list">
            <div className="company">헬스중앙</div>
            <div className="tit">HA 필러, 시술 후 부작용 위험 낮추려면</div>
            <p className="txt">아름다움과 젊음에 대한 사회적 관심과 열망이 갈수록 높아지고 있다. 성별, 연령대를 넘어 미용·성형 시술에 대한 수요 역시 빠르게 증가하는 추세다. 다양한 뷰티 시술 중 히알루론산(HA)필러의 인기는 여전히 독보적이다.</p>
            <p className="date">2023.10.04</p>
            <Link href={""} className="more">
              <span>Read More</span>
              <div className="img-box">
                <Image src={"/images/sub/icon-sub-more.svg"} alt="" width={48} height={48} quality={90} />
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide className="news-list">
            <div className="company">헬스중앙</div>
            <div className="tit">HA 필러, 시술 후 부작용 위험 낮추려면</div>
            <p className="txt">아름다움과 젊음에 대한 사회적 관심과 열망이 갈수록 높아지고 있다. 성별, 연령대를 넘어 미용·성형 시술에 대한 수요 역시 빠르게 증가하는 추세다. 다양한 뷰티 시술 중 히알루론산(HA)필러의 인기는 여전히 독보적이다.</p>
            <p className="date">2023.10.04</p>
            <Link href={""} className="more">
              <span>Read More</span>
              <div className="img-box">
                <Image src={"/images/sub/icon-sub-more.svg"} alt="" width={48} height={48} quality={90} />
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide className="news-list">
            <div className="company">헬스중앙</div>
            <div className="tit">HA 필러, 시술 후 부작용 위험 낮추려면</div>
            <p className="txt">아름다움과 젊음에 대한 사회적 관심과 열망이 갈수록 높아지고 있다. 성별, 연령대를 넘어 미용·성형 시술에 대한 수요 역시 빠르게 증가하는 추세다. 다양한 뷰티 시술 중 히알루론산(HA)필러의 인기는 여전히 독보적이다.</p>
            <p className="date">2023.10.04</p>
            <Link href={""} className="more">
              <span>Read More</span>
              <div className="img-box">
                <Image src={"/images/sub/icon-sub-more.svg"} alt="" width={48} height={48} quality={90} />
              </div>
            </Link>
          </SwiperSlide>
        </Swiper>
        <div className="news-arrow-wrap">
          <button className="news-arrow prev"></button>
          <button className="news-arrow next"></button>
        </div>
      </div> */}
      {/* sub news section end */}
      {/* sub academic section start */}
      {/* <div className="academic-section con-1440">
        <div className="tit-wrap">
          <div className="sub-tit">Gold J Academics</div>
          <div className="tit">학술활동</div>
        </div>
        <div className="content">
          <Link href={""} className="item-list">
            <div className="img-box">
              <Image src={"/images/sub/img-academics01.jpg"} alt="" width={240} height={150} quality={90} />
            </div>
            <div className="info-box">
              <div className="sub-tit">이현주 대표원장</div>
              <div className="tit">바이리즌 키닥터 sPEAKER</div>
              <p className="txt">내용이 들어갑니다. 내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.</p>
            </div>
          </Link>
          <Link href={""} className="item-list">
            <div className="img-box">
              <Image src={"/images/sub/img-academics01.jpg"} alt="" width={240} height={150} quality={90} />
            </div>
            <div className="info-box">
              <div className="sub-tit">이현주 대표원장</div>
              <div className="tit">바이리즌 키닥터 sPEAKER</div>
              <p className="txt">내용이 들어갑니다. 내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.</p>
            </div>
          </Link>
          <Link href={""} className="item-list">
            <div className="img-box">
              <Image src={"/images/sub/img-academics02.jpg"} alt="" width={240} height={150} quality={90} />
            </div>
            <div className="info-box">
              <div className="sub-tit">이현주 대표원장</div>
              <div className="tit">바이리즌 키닥터 sPEAKER</div>
              <p className="txt">내용이 들어갑니다. 내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.</p>
            </div>
          </Link>
          <Link href={""} className="item-list">
            <div className="img-box">
              <Image src={"/images/sub/img-academics03.jpg"} alt="" width={240} height={150} quality={90} />
            </div>
            <div className="info-box">
              <div className="sub-tit">이현주 대표원장</div>
              <div className="tit">바이리즌 키닥터 sPEAKER</div>
              <p className="txt">내용이 들어갑니다. 내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.</p>
            </div>
          </Link>
          <Link href={""} className="item-list">
            <div className="img-box">
              <Image src={"/images/sub/img-academics04.jpg"} alt="" width={240} height={150} quality={90} />
            </div>
            <div className="info-box">
              <div className="sub-tit">이현주 대표원장</div>
              <div className="tit">바이리즌 키닥터 sPEAKER</div>
              <p className="txt">내용이 들어갑니다. 내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.</p>
            </div>
          </Link>
          <Link href={""} className="item-list">
            <div className="img-box">
              <Image src={"/images/sub/img-academics05.jpg"} alt="" width={240} height={150} quality={90} />
            </div>
            <div className="info-box">
              <div className="sub-tit">이현주 대표원장</div>
              <div className="tit">바이리즌 키닥터 sPEAKER</div>
              <p className="txt">내용이 들어갑니다. 내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.내용이 들어갑니다.</p>
            </div>
          </Link>
        </div>
        <div className="pagination-wrap">
          <div className="prev-wrap">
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
      </div> */}
      {/* sub academic section end */}
    </>
  );
}
