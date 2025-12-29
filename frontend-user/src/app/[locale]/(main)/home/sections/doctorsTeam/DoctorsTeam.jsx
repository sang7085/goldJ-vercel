'use client';
import "./doctorsTeam.scss"
import { use, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';
import Image from 'next/image';
import { useDevice } from '@/hooks/useDevice';

export default function DoctorsTeam({}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isDevice = useDevice();

  const doctors = [
    {
      id: 1,
      name: '이현주',
      title: '대표원장',
      desc: '필러 KOL, 리프팅 중점진료',
      txt: '아무리 마케팅을 잘해도 재진율이 낮다면 오래가기 어렵다고 생각합니다. 골드제이의원을 찾아주신 모든 고객님들께 한 분 한 분 정성을 다해 진료하며, 다녀가신 분들이 만족하시고 다시 내원하실 수 있도록 언제나 최선을 다해 노력하겠습니다.',
      img: '/images/common/img-doctors01.jpg',
      imgTablet: '/images/common/img-doctors-tablet01.jpg',
      path: '/ko/about/doctors',
    },
    {
      id: 2,
      name: '김나현',
      title: '원장',
      desc: '레이저, 스킨부스터 집중진료',
      txt: '고객 한 분 한 분이 가진 진정한 아름다움을 찾아드리기 위해 높은 완성도의 시술을 지향합니다. 각자의 개성과 조화를 이루는 ‘나만의 아름다움’을 위해, 진심 어린 공감과 맞춤 시술로 함께하겠습니다.',
      img: '/images/common/img-doctors02.jpg',
      imgTablet: '/images/common/img-doctors-tablet02.jpg',
      path: '/ko/about/doctors',
    },
    {
      id: 3,
      name: '도승연',
      title: '원장',
      desc: '레이저, 필러 중점진료',
      txt: '섬세한 디테일과 진정성 있는 시술로 고객 한 분, 한 분께 다가갑니다. 진심이 담긴 시술만이 최고의 결과를 만든다는 믿음으로, 시술 시간이 오래 걸리더라도 정성과 책임을 다해 최상의 결과를 추구합니다.',
      img: '/images/common/img-doctors03.jpg',
      imgTablet: '/images/common/img-doctors-tablet03.jpg',
      path: '/ko/about/doctors',
    },
    {
      id: 4,
      name: '유정수',
      title: '원장',
      desc: '레이저, 필러 중점진료',
      txt: '섬세한 기술과 정교한 감각으로 가장 조화로운 변화를 경험해보세요. 균형 잡힌 디자인과 섬세한 손길로, 자연스럽지만 확실한 아름다움을 완성해 드리겠습니다.',
      img: '/images/common/img-doctors04.jpg',
      imgTablet: '/images/common/img-doctors-tablet04.jpg',
      path: '/ko/about/doctors',
    },
  ];

  const doctorsTab = [
    {
      tit: '이현주 대표원장',
    },
    {
      tit: '김나현 원장',
    },
    {
      tit: '도승연 원장',
    },
    {
      tit: '유정수 원장',
    },
  ];

  return (
    <>
      <section className="doctors-sec">
          <div className="tab-wrap">
            {doctorsTab.map((tab, i) => (
              <div
                className={`tab-list ${activeIndex === i ? 'active' : ''}`}
                key={i}
                onClick={() => setActiveIndex(i)}
              >
                <button>{tab.tit}</button>
              </div>
            ))}
          </div>
        {/* {isDevice !== 'pc' ? (
        ) : null} */}
        <div className="list-wrap">
          {doctors.map((doctor, i) => (
            <div key={i} className={`doctor-list ${activeIndex === i ? 'active' : ''}`}>
              <div className="doctor-wrap">
                <div className="img-box" onClick={() => setActiveIndex(i)}>
                  <Image className="only-pc" src={doctor.img} alt="" fill quality={90} />
                  <Image className="only-mob" src={doctor.imgTablet} alt="" fill quality={90} />
                </div>
                <div className="doctor-info">
                  <div className="logo-box">
                    <Image src="/images/common/img-logo-none-text.svg" alt="" fill quality={90} />
                    <div className="hover-dimd"></div>
                  </div>
                  <h2 className="tit">
                    <span>{doctor.name}</span>
                    <span>{doctor.title}</span>
                  </h2>
                  <div className="sub-tit">{doctor.desc}</div>
                  <div className="txt">{doctor.txt}</div>
                  <Link
                    href={doctor.path}
                    className={`primary-btn big`}
                  >
                    <span>원장님 더 알아보기</span>
                  </Link>
                </div>
              </div>
              <div className="under-info">
                <h2 className="tit">
                  <p>{doctor.name}</p>
                  <span>|</span>
                  {doctor.title}
                </h2>
                <div className="sub-tit">{doctor.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
