'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import { useAtom } from 'jotai';
import { isHeaderOpenAtom } from '@/stores/uiAtoms';
import { useLenis } from '@/provider/lenisProvider';
import { useDevice } from '@/hooks/useDevice';
import { menuStructure } from '@/lib/constants/menu-structure';
import { locales } from '@/lib/i18n/settings';
import { Link, usePathname } from '@/lib/i18n/navigation';
import { detectScrollDirection } from '@/lib/utils/scrollDetector';

export default function Header() {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [isDown, setIsDown] = useState(null);
  const [isLenisPrevent, setIsLenisPrevent] = useState(false);
  const lenis = useLenis();
  const isDevice = useDevice();

  const currentLocale = useLocale(); // 현재 언어
  const pathname = usePathname(); // 현재 경로

  // 헤더 열림 상태
  const [isHeaderOpen, setIsHeaderOpen] = useAtom(isHeaderOpenAtom);

  const localeTextMatcher = (text: string): string => {
    switch (text) {
      case 'ko':
        return 'KR';
      case 'en':
        return 'EN';
      case 'ja':
        return 'JP';
      case 'zh':
        return 'CH';
      default:
        return text;
    }
  };

  // 번역파일 참조
  const t = useTranslations('common');

  const [isLangListOpen, setIsLangListOpen] = useState(false);

  // 스크롤 상태
  const [isScroll, setIsScroll] = useState(true);
  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = Math.max(window.scrollY, 0);

      detectScrollDirection(currentScroll, lastScroll, {
        onScrollDown: () => setIsScroll(false),
        onScrollUp: () => setIsScroll(true),
        onScrollTop: () => setIsScroll(true),
      });

      setIsLangListOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // menu-structure에서 메뉴 정보 구성
  const menus = menuStructure.map((menu) => ({
    id: menu.id,
    name: t(`Header.menu.${menu.id}.title`),
    path: menu.url,
  }));

  // depth2 정보가 있는 메뉴의 서브메뉴 구성
  const subMenus = menuStructure.map((menu) => {
    if (!menu.depth2 || menu.depth2.length === 0) {
      return [];
    }

    // depth2가 items를 직접 가지고 있는 경우 (about 메뉴)
    if (menu.depth2.some((item: any) => !item.depth3)) {
      return menu.depth2.map((item: any) => ({
        title: '',
        items: [
          {
            name: t(`Header.menu.${menu.id}.${item.id}`),
            path: item.url,
          },
        ],
      }));
    }

    // depth2가 depth3를 가지고 있는 경우 (lifting, filler 등)
    return menu.depth2.map((category: any) => {
      const categoryKey = category.id;
      const categoryTitle = categoryKey && t(`Header.menu.${menu.id}.${categoryKey}.title`);
      const items =
        category.depth3?.map((item: any) => ({
          name: categoryKey
            ? t(`Header.menu.${menu.id}.${categoryKey}.${item.id}`)
            : t(`Header.menu.${menu.id}.${item.id}`),
          path: item.url,
        })) || [];

      return {
        title: categoryTitle,
        items,
      };
    });
  });

  const mouseEnter = (index: any) => {
    if (subMenus[index]?.length) {
      setHoverIndex(index);
    } else {
      setHoverIndex(null);
    }
  };

  const mouseLeave = () => {
    setHoverIndex(null);
  };

  const toggleMenu = () => {
    if (!isHeaderOpen) {
      lenis?.stop();
      setIsLenisPrevent(true);
      setIsHeaderOpen(true);
    } else {
      lenis?.start();
      setIsLenisPrevent(false);
      setIsHeaderOpen(false);
    }
  };

  const downMenu = (index: any) => {
    setIsDown(isDown === index ? null : index);
  };

  const handleClickLangBtn = () => {
    setIsLangListOpen(isLangListOpen ? false : true);
  };

  return (
    <header
      onMouseLeave={mouseLeave}
      className={`${isHeaderOpen ? 'active' : ''} ${isScroll === false && isHeaderOpen !== true ? 'scroll-down' : ''}`}
    >
      {/* {isDevice === 'tablet' || isDevice === 'mobile' ? (
        <div className="header-mob">
          <div className="header-wrap">
            <h1 className="logo">
              <Link href="/">
                <Image src="/images/common/logo.svg" alt="골드제이 로고" fill />
              </Link>
            </h1>
            <div className="utils">
              <div
                className={`lang-btn-wrap ${isLangListOpen ? 'active' : ''}`}
                onClick={handleClickLangBtn}
              >
                <button className="lang-box">
                  <div className="img-box">
                    <Image src={`/images/icons/icon-lang-${currentLocale}.svg`} alt="" fill></Image>
                  </div>
                  <div className="lang-btn">{localeTextMatcher(currentLocale)}</div>
                </button>
                <ul className="lang-list-wrap">
                  {locales
                    .filter((locale: string) => locale !== currentLocale)
                    .map((locale: string) => (
                      <Link key={locale} href={pathname} locale={locale} className="lang-list">
                        <div className="img-box">
                          <Image
                            src={`/images/icons/icon-lang-${locale}.svg`}
                            alt={`language_icon_${locale}`}
                            fill
                          />
                        </div>
                        <div className="lang-btn">{localeTextMatcher(locale)}</div>
                      </Link>
                    ))}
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
                    {subMenus[i]?.map((list: any, idx: number) => (
                      <ul key={idx}>
                        {list.title && <li className="title">{list.title}</li>}
                        {list.items.map((item: any, itemIdx: number) => (
                          <li key={itemIdx}>
                            <Link href={item.path}>{item.name}</Link>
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
            <div
              className={`lang-btn-wrap ${isLangListOpen ? 'active' : ''}`}
              onClick={handleClickLangBtn}
            >
              <button className="lang-box">
                <div className="img-box">
                  <Image src={`/images/icons/icon-lang-${currentLocale}.svg`} alt="" fill></Image>
                </div>
                <div className="lang-btn">{localeTextMatcher(currentLocale)}</div>
              </button>
              <ul className="lang-list-wrap">
                {locales
                  .filter((locale: string) => locale !== currentLocale)
                  .map((locale: string) => (
                    <Link key={locale} href={pathname} locale={locale} className="lang-list">
                      <div className="img-box">
                        <Image
                          src={`/images/icons/icon-lang-${locale}.svg`}
                          alt={`language_icon_${locale}`}
                          fill
                        />
                      </div>
                      <div className="lang-btn">{localeTextMatcher(locale)}</div>
                    </Link>
                  ))}
              </ul>
            </div>
            <Link className="my-page" href="#">
              <div className="img-box">
                <Image src="/images/icons/icon-mypage.svg" alt="" fill></Image>
              </div>
            </Link>
          </div>

          <div className={`sub-menu ${hoverIndex !== null && isScroll === true ? 'active' : ''}`}>
            {subMenus.map((menuWrap: any, i: number) =>
              menuWrap.length ? (
                <div className={`sub-menu-list ${hoverIndex === i ? 'active' : ''}`} key={i}>
                  {menuWrap.map((list: any, idx: number) => (
                    <ul key={idx}>
                      {list.title && <li className="title">{list.title}</li>}
                      {list.items.map((item: any, itemIdx: number) => (
                        <li key={itemIdx}>
                          <Link href={item.path}>{item.name}</Link>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              ) : null
            )}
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
      )} */}
      {/* header mob */}
      <div className="header-mob">
        <div className="header-wrap">
          <h1 className="logo">
            <Link href="/">
              <Image src="/images/common/logo.svg" alt="골드제이 로고" fill />
            </Link>
          </h1>
          <div className="utils">
            <div
              className={`lang-btn-wrap ${isLangListOpen ? 'active' : ''}`}
              onClick={handleClickLangBtn}
            >
              <button className="lang-box">
                <div className="img-box">
                  <Image src={`/images/icons/icon-lang-${currentLocale}.svg`} alt="" fill></Image>
                </div>
                <div className="lang-btn">{localeTextMatcher(currentLocale)}</div>
              </button>
              <ul className="lang-list-wrap">
                {locales
                  .filter((locale: string) => locale !== currentLocale)
                  .map((locale: string) => (
                    <Link key={locale} href={pathname} locale={locale} className="lang-list">
                      <div className="img-box">
                        <Image
                          src={`/images/icons/icon-lang-${locale}.svg`}
                          alt={`language_icon_${locale}`}
                          fill
                        />
                      </div>
                      <div className="lang-btn">{localeTextMatcher(locale)}</div>
                    </Link>
                  ))}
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
                  {subMenus[i]?.map((list: any, idx: number) => (
                    <ul key={idx}>
                      {list.title && <li className="title">{list.title}</li>}
                      {list.items.map((item: any, itemIdx: number) => (
                        <li key={itemIdx}>
                          <Link href={item.path}>{item.name}</Link>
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
      {/* header pc */}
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
          <div
            className={`lang-btn-wrap ${isLangListOpen ? 'active' : ''}`}
            onClick={handleClickLangBtn}
          >
            <button className="lang-box">
              <div className="img-box">
                <Image src={`/images/icons/icon-lang-${currentLocale}.svg`} alt="" fill></Image>
              </div>
              <div className="lang-btn">{localeTextMatcher(currentLocale)}</div>
            </button>
            <ul className="lang-list-wrap">
              {locales
                .filter((locale: string) => locale !== currentLocale)
                .map((locale: string) => (
                  <Link key={locale} href={pathname} locale={locale} className="lang-list">
                    <div className="img-box">
                      <Image
                        src={`/images/icons/icon-lang-${locale}.svg`}
                        alt={`language_icon_${locale}`}
                        fill
                      />
                    </div>
                    <div className="lang-btn">{localeTextMatcher(locale)}</div>
                  </Link>
                ))}
            </ul>
          </div>
          <Link className="my-page" href="#">
            <div className="img-box">
              <Image src="/images/icons/icon-mypage.svg" alt="" fill></Image>
            </div>
          </Link>
        </div>

        <div className={`sub-menu ${hoverIndex !== null && isScroll === true ? 'active' : ''}`}>
          {subMenus.map((menuWrap: any, i: number) =>
            menuWrap.length ? (
              <div className={`sub-menu-list ${hoverIndex === i ? 'active' : ''}`} key={i}>
                {menuWrap.map((list: any, idx: number) => (
                  <ul key={idx}>
                    {list.title && <li className="title">{list.title}</li>}
                    {list.items.map((item: any, itemIdx: number) => (
                      <li key={itemIdx}>
                        <Link href={item.path}>{item.name}</Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ) : null
          )}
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
    </header>
  );
}
