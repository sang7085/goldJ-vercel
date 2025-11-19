'use client';
import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { useLenis, useDevice } from '@/provider/lenisProvider';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import Link from 'next/link';

export default function Header({ isIntro, isOpen, setIsOpen, isScroll }) {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [isDown, setIsDown] = useState(null);
  const [islang, SetIslang] = useState(false);
  const [isLenisPrevent, setIsLenisPrevent] = useState(false);
  const lenis = useLenis();
  const isDevice = useDevice();

  const mouseEnter = (index) => {
    if (subMenus[index]) {
      setHoverIndex(index);
    } else {
      setHoverIndex(null);
    }
  };

  const mouseLeave = () => {
    setHoverIndex(null);
  };

  const toggleMenu = () => {
    if (!isOpen) {
      lenis?.stop();
      setIsLenisPrevent(true);
      setIsOpen(true);
    } else {
      lenis?.start();
      setIsLenisPrevent(false);
      setIsOpen(false);
    }
    // isOpen ? setIsOpen(false) : setIsOpen(true);
  };

  const downMenu = (index) => {
    setIsDown(isDown === index ? null : index);
  };

  const langBtn = () => {
    SetIslang(islang ? false : true);
  };

  const menus = [
    { name: 'Gold J Clinic', path: '/' },
    { name: '시그니처 리프팅', path: '/lifting' },
    { name: '시그니처 필러', path: '/filler' },
    { name: '에이지 리셋 솔루션', path: '/reset' },
    { name: '피부교정', path: '/skin' },
    { name: '골드컷', path: '/goldcut' },
    { name: '맨즈', path: '/mens' },
    { name: '칼럼', path: '/column' },
    { name: '프로모션', path: '/promotion' },
  ];

  const subMenus = [
    [
      {
        items: ['골드제이의원', '의료진소개', '골드제이 둘러보기', '보유장비', '진료안내&오시는길'],
      },
    ],
    [
      {
        title: '( SIGNATURE )',
        items: ['스킨울쎄라', '웜업써마지 FLX', '티베룩', '튠베룩'],
      },
      {
        title: '( STANDARD )',
        items: [
          '티탸늄리프팅',
          '튠페이스 리프팅',
          '올리지오 리프팅',
          '레비나스',
          '인모드',
          '리니어지',
        ],
      },
    ],
    [
      {
        title: '( SIGNATURE )',
        items: ['터치업키스', '브라이트아이즈', '커스텀이마필러'],
      },
      {
        title: '( STANDARD )',
        items: ['가로확장입술필러', '커스텀눈밑필러', '목주름지우개', '엘프귀필러'],
      },
    ],
    [
      {
        title: '( SIGNATURE )',
        items: ['밸런스리프팅', '글로우핏아이즈', '밸런스드스마일'],
      },
      {
        title: '( STANDARD )',
        items: [
          'GJ 콜라겐센터',
          '스컬트라',
          '레디어스',
          '쥬베룩',
          '엘라비에 리투오',
          '셀안티에이징',
        ],
      },
    ],
    [
      {
        title: '( SIGNATURE )',
        items: ['트리플글로우', '옴니보어 프로그램', '하이드라페이셜', '제네오엑스'],
      },
      {
        title: '( STANDARD )',
        items: ['커스텀스킨부스터', '커스텀 색소', '여드름 / 흉터'],
      },
    ],
    [{ items: ['프로미엄지방분해솔루션'] }],
    [{ items: ['필러', '리프팅'] }],
  ];

  return (
    <header
      onMouseLeave={mouseLeave}
      className={`${isOpen ? 'active' : ''} ${isScroll === false && isOpen !== true ? 'scroll-down' : ''}`}
    >
      {isDevice === 'tablet' || isDevice === 'mobile' ? (
        // tablet or mobile
        <div className="header-mob">
          <div className="header-wrap">
            <h1 className="logo">
              <Link href="/">
                <Image src="/images/common/logo.svg" alt="골드제이 로고" fill />
              </Link>
            </h1>
            <div className="utils">
              <div className={`lang-btn-wrap ${islang && !isScroll ? "active" : ""}`} onClick={langBtn}>
                <button className="lang-box">
                  <div className="img-box">
                    <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                  </div>
                  <div className="lang-btn">KR</div>
                </button>
                <ul className="lang-list-wrap">
                  <Link className="lang-list" href="#">
                    <div className="img-box">
                      <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                    </div>
                    <div className="lang-btn">EN</div>
                  </Link>
                  <Link className="lang-list" href="#">
                    <div className="img-box">
                      <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                    </div>
                    <div className="lang-btn">JP</div>
                  </Link>
                  <Link className="lang-list" href="#">
                    <div className="img-box">
                      <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                    </div>
                    <div className="lang-btn">CH</div>
                  </Link>
                </ul>
              </div>
              <Link className="my-page" href="#">
                <div className="img-box">
                  <Image src="/images/icons/icon-mypage.svg" alt="" fill></Image>
                </div>
              </Link>
            </div>
            <button role="button" className="hamberger-menu" onClick={toggleMenu}>
              <Image src="/images/icons/icon-hamberger.svg" alt="햄버거 메뉴" fill />
            </button>
          </div>
          <div className="dimd" onClick={toggleMenu}></div>
          <div className="slide-menu" data-lenis-prevent={isLenisPrevent}>
            <div className="profile">
              <div className="profile-box"></div>
              <div className="login">LOGIN</div>
            </div>
            <div className="promo-box">
              <Link href="#" className="primary-btn">
                <span>PROMOTION</span>
              </Link>
            </div>
            <div className="menu-wrap">
              {menus.map((menu, i) => (
                <div
                  className={`list depth1 ${isDown === i ? 'active' : ''}`}
                  key={i}
                  onClick={() => downMenu(i)}
                >
                  <button className={`list-tit ${!subMenus[i]?.length ? 'none' : ''}`}>
                    <span>{menu.name}</span>
                  </button>
                  <div className="depth2">
                    {subMenus[i]?.map((list, i) => (
                      <ul key={i}>
                        {list.title && <li className="title">{list.title}</li>}
                        {list.items.map((item, i) => (
                          <li key={i}>
                            <Link href="#">{item}</Link>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <ul className="sns-box">
              <li>
                <Link href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns01-mo.svg" alt="" fill />
                  </div>
                  <span>프로모션</span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns02-mo.svg" alt="" fill />
                  </div>
                  <span>카톡상담</span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns03-mo.svg" alt="" fill />
                  </div>
                  <span>시술예약</span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-sns04-mo.svg" alt="" fill />
                  </div>
                  <span>전후사진</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className={`header-pc`}>
          <h1 className="logo">
            <Link href="/">
              <Image src="/images/common/logo.svg" alt="골드제이 로고" fill />
            </Link>
          </h1>

          <ul className="gnb">
            {menus.map((menu, i) => (
              <li key={i} onMouseEnter={() => mouseEnter(i)}>
                <Link href={menu.path}>{menu.name}</Link>
              </li>
            ))}
          </ul>

          <div className="utils">
            <div className={`lang-btn-wrap ${islang && !isScroll ? "active" : ""}`} onClick={langBtn}>
              <button className="lang-box">
                <div className="img-box">
                  <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                </div>
                <div className="lang-btn">KR</div>
              </button>
              <ul className="lang-list-wrap">
                <Link className="lang-list" href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                  </div>
                  <div className="lang-btn">EN</div>
                </Link>
                <Link className="lang-list" href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                  </div>
                  <div className="lang-btn">JP</div>
                </Link>
                <Link className="lang-list" href="#">
                  <div className="img-box">
                    <Image src="/images/icons/icon-lang-kr.svg" alt="" fill></Image>
                  </div>
                  <div className="lang-btn">CH</div>
                </Link>
              </ul>
            </div>
            <Link className="my-page" href="#">
              <div className="img-box">
                <Image src="/images/icons/icon-mypage.svg" alt="" fill></Image>
              </div>
            </Link>
          </div>

          <div className={`sub-menu ${hoverIndex !== null && isScroll === true ? 'active' : ''}`}>
            {subMenus.map((menuWrap, i) => (
              <div className={`sub-menu-list ${hoverIndex === i ? 'active' : ''}`} key={i}>
                {menuWrap.map((list, i) => (
                  <ul key={i}>
                    {list.title && <li className="title">{list.title}</li>}
                    {list.items.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <Link href="#">{item}</Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
            <div className="head-promo">
              <div className="promo-wrap">
                <Swiper
                  modules={[Navigation, Autoplay]}
                  dir="ltr"
                  spaceBetween={0}
                  slidesPerView={1}
                  navigation={{
                    prevEl: '.swiper-next',
                    nextEl: '.swiper-prev',
                  }}
                  autoplay={{ delay: 2500, disableOnInteraction: false }}
                  loop={true}
                >
                  <SwiperSlide>
                    <Link href="#">
                      <Image src="/images/common/img-head-promo01.png" alt="배너1" fill />
                    </Link>
                  </SwiperSlide>
                  <SwiperSlide>
                    <Link href="#">
                      <Image src="/images/common/img-head-promo01.png" alt="배너2" fill />
                    </Link>
                  </SwiperSlide>
                  <SwiperSlide>
                    <Link href="#">
                      <Image src="/images/common/img-head-promo01.png" alt="배너3" fill />
                    </Link>
                  </SwiperSlide>
                  <SwiperSlide>
                    <Link href="#">
                      <Image src="/images/common/img-head-promo01.png" alt="배너4" fill />
                    </Link>
                  </SwiperSlide>
                </Swiper>
                <button className="swiper-prev" aria-label="이전 슬라이드"></button>
                <button className="swiper-next" aria-label="다음 슬라이드"></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
