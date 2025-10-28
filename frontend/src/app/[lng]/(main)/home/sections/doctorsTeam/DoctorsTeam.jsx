"use client";
import { use, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";

export default function DoctorsTeam({ isMobile }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const doctors = [
    {
      id: 1,
      name: "이현주",
      title: "대표원장",
      desc: "필러 KOL, 리프팅 중점진료",
      txt: "아무리 마케팅을 잘해도 재진율이 낮다면 오래가기 어렵다고 생각합니다. 골드제이의원을 찾아주신 모든 고객님들께 한 분 한 분 정성을 다해 진료하며, 다녀가신 분들이 만족하시고 다시 내원하실 수 있도록 언제나 최선을 다해 노력하겠습니다.",
      img: "/images/common/img-doctors01.jpg"
      },
    {
      id: 2,
      name: "김나현",
      title: "원장",
      desc: "레이저, 스킨부스터 집중진료",
      txt: "아무리 마케팅을 잘해도 재진율이 낮다면 오래가기 어렵다고 생각합니다. 골드제이의원을 찾아주신 모든 고객님들께 한 분 한 분 정성을 다해 진료하며, 다녀가신 분들이 만족하시고 다시 내원하실 수 있도록 언제나 최선을 다해 노력하겠습니다.",
      img: "/images/common/img-doctors02.jpg"
    },
    {
      id: 3,
      name: "도승연",
      title: "원장",
      desc: "레이저, 필러 중점진료",
      txt: "아무리 마케팅을 잘해도 재진율이 낮다면 오래가기 어렵다고 생각합니다. 골드제이의원을 찾아주신 모든 고객님들께 한 분 한 분 정성을 다해 진료하며, 다녀가신 분들이 만족하시고 다시 내원하실 수 있도록 언제나 최선을 다해 노력하겠습니다.",
      img: "/images/common/img-doctors03.jpg"
    },
    {
      id: 4,
      name: "이도윤",
      title: "원장",
      desc: "레이저, 필러 중점진료",
      txt: "아무리 마케팅을 잘해도 재진율이 낮다면 오래가기 어렵다고 생각합니다. 골드제이의원을 찾아주신 모든 고객님들께 한 분 한 분 정성을 다해 진료하며, 다녀가신 분들이 만족하시고 다시 내원하실 수 있도록 언제나 최선을 다해 노력하겠습니다.",
      img: "/images/common/img-doctors04.jpg"
    },
  ]

  return (
    <>
      <section className="doctors-sec">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={0}
          slidesPerView="auto"
          loop={isMobile}
          autoplay={isMobile ? { delay: 2500, disableOnInteraction: false } : false}
          allowTouchMove={isMobile}
          navigation={isMobile ? { prevEl: ".swiper-prev", nextEl: ".swiper-next" } : false}
        >
          {doctors.map((doctor, i) => (
            <SwiperSlide key={i} className={activeIndex === i ? "active" : ""}>
              <div className="doctor-wrap">
                <div className="img-box" onClick={() => setActiveIndex(i)}>
                  <img src={doctor.img} alt="" />
                </div>
                <div className="doctor-info">
                  <div className="logo-box">
                    <img src="/images/common/img-logo-none-text.svg" alt="" />
                    <div className="hover-dimd"></div>
                  </div>
                  <h2 className="tit">
                    <span>{doctor.name}</span>
                    {doctor.title}
                  </h2>
                  <h3 className="sub-tit">{doctor.desc}</h3>
                  <div className="txt">{doctor.txt}</div>
                  <button className="primary-btn big">
                    <span>원장님 더 알아보기</span>
                  </button>
                </div>
              </div>
              <div className="under-info">
                <h2 className="tit">
                  <p>{doctor.name}</p>
                  <span>|</span>
                  {doctor.title}
                </h2>
                <h3 className="sub-tit">{doctor.desc}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
}
