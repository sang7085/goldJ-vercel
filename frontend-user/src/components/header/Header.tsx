'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import { isHeaderOpenAtom } from '@/stores/uiAtoms';
import { useLenis } from '@/provider/lenisProvider';
import { useDevice } from '@/hooks/useDevice';
import { menuStructure } from '@/lib/constants/menu-structure';
import { locales } from '@/lib/i18n/settings';
import { Link, usePathname } from '@/lib/i18n/navigation';
import { detectScrollDirection } from '@/lib/utils/scrollDetector';

import { useAtom, useSetAtom } from 'jotai';
import { authModalAtom } from '@/stores/uiAtoms';
import { useAuth } from '@/hooks/useAuth';
import { BoardData, getBoardList } from '@/lib/api/board';
import { convertImageUrl } from '@/lib/utils/backend-image';

export default function Header() {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [isDown, setIsDown] = useState(null);
  const [isLenisPrevent, setIsLenisPrevent] = useState(false);
  const lenis = useLenis();
  const isDevice = useDevice();
  const [promotionList, setPromotionList] = useState<BoardData[]>([]);
  const [isLoadingPromo, setIsLoadingPromo] = useState(true);

  const currentLocale = useLocale(); // 현재 언어
  const pathname = usePathname(); // 현재 경로

  // 모달
  const setAuthOpen = useSetAtom(authModalAtom);

  // 헤더 열림 상태
  const [isHeaderOpen, setIsHeaderOpen] = useAtom(isHeaderOpenAtom);

  // 인증 상태 확인
  const { isAuthenticated, logout } = useAuth();

  // 401 에러 시 모달 열기 이벤트 리스너
  useEffect(() => {
    const handleOpenAuthModal = () => {
      setAuthOpen(true);
    };
    window.addEventListener('openAuthModal', handleOpenAuthModal);
    return () => {
      window.removeEventListener('openAuthModal', handleOpenAuthModal);
    };
  }, [setAuthOpen]);

  useEffect(() => {
    const fetchHeaderPromotions = async () => {
      setIsLoadingPromo(true);
      try {
        const response = await getBoardList({
          code: 'PROMO',
          page: 1,
          itemsPerPage: 5,
          pagingLimit: 10,
        });
        if (response.success && response.data) {
          setPromotionList(response.data.items);
        } else {
          console.error(response.message);
          setPromotionList([]);
        }
      } catch (error) {
        console.error(error);
        setPromotionList([]);
      } finally {
        setIsLoadingPromo(false);
      }
    };

    fetchHeaderPromotions();
  }, []);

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

  // toggleMenu 후 페이지 이동할 때 Lenis 복구
  useEffect(() => {
    lenis?.start();
    setIsHeaderOpen(false);
    setIsLenisPrevent(false);
    setIsDown(null);
  }, [pathname]);

  const downMenu = (index: any) => {
    setIsDown(isDown === index ? null : index);
  };

  const handleClickLangBtn = () => {
    setIsLangListOpen(isLangListOpen ? false : true);
  };

  const handleDepth1Click = (i: number, path: string) => {
    // 🔹 서브메뉴 없으면 → 바로 이동
    if (!subMenus[i]?.length) {
      lenis?.start();
      setIsHeaderOpen(false);
      setIsLenisPrevent(false);
      setIsDown(null);

      window.location.href = path; // or router.push
      return;
    }

    // 🔹 서브메뉴 있으면 → 기존 동작
    downMenu(i);
  };

  return (
    <header
      onMouseLeave={mouseLeave}
      className={`${isHeaderOpen ? 'active' : ''} ${isScroll === false && isHeaderOpen !== true ? 'scroll-down' : ''}`}
    >
      {/* header mob */}
      <div className="header-mob">
        <div className="header-wrap">
          <h1 className="logo">
            <Link href="/">
              <Image src="/images/common/logo.svg" alt="골드제이 로고" fill quality={90} />
            </Link>
          </h1>
          <div className="utils">
            <div
              className={`lang-btn-wrap ${isLangListOpen ? 'active' : ''}`}
              onClick={handleClickLangBtn}
            >
              <button className="lang-box">
                <div className="img-box">
                  <Image
                    src={`/images/icons/icon-lang-${currentLocale}.svg`}
                    alt=""
                    fill
                    quality={90}
                  ></Image>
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
            <button
              className="my-page"
              onClick={() => {
                if (isAuthenticated) {
                  if (confirm('로그아웃하시겠습니까?')) {
                    logout();
                  }
                } else {
                  setAuthOpen(true);
                }
              }}
            >
              <div className="img-box">
                <Image
                  src={
                    isAuthenticated
                      ? '/images/icons/icon-logout.svg'
                      : '/images/icons/icon-mypage.svg'
                  }
                  alt={isAuthenticated ? '로그아웃' : '마이페이지'}
                  fill
                  quality={90}
                />
              </div>
            </button>
          </div>
          <button role="button" className="hamberger-menu" onClick={toggleMenu}>
            <Image src="/images/icons/icon-hamberger.svg" alt="햄버거 메뉴" fill quality={90} />
          </button>
        </div>
        <div className="dimd" onClick={toggleMenu}></div>
        <div className="slide-menu" data-lenis-prevent={isLenisPrevent}>
          <div className="profile">
            <div className="profile-box"></div>
            {isAuthenticated ? (
              <button
                className="login"
                onClick={() => {
                  if (confirm('로그아웃하시겠습니까?')) {
                    logout();
                  }
                }}
              >
                LOGOUT
              </button>
            ) : (
              <button
                className="login"
                onClick={() => {
                  setAuthOpen(true);
                }}
              >
                LOGIN
              </button>
            )}
          </div>
          <div className="promo-box">
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={1}
              loop={promotionList.length > 1}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              navigation={{
                prevEl: '.btn.prev',
                nextEl: '.btn.next',
              }}
            >
              {isLoadingPromo ? (
                <SwiperSlide className="promo-list">
                  <div style={{ width: 284, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    로딩 중...
                  </div>
                </SwiperSlide>
              ) : promotionList.length === 0 ? (
                <SwiperSlide className="promo-list">
                  <div style={{ width: 284, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                    등록된 프로모션이 없습니다.
                  </div>
                </SwiperSlide>
              ) : (
                promotionList.map((item, index) => (
                  <SwiperSlide key={item.seq || index} className="promo-list">
                    <Link href={`/${currentLocale}/promotion/${item.seq}`}>
                      {item.thumbnail ? (
                        <img
                          src={convertImageUrl(item.thumbnail)}
                          alt={item.title || `프로모션${index + 1}`}
                          width={284}
                          height={100}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                          loading="lazy"
                        />
                      ) : (
                        <div style={{ width: 284, height: 100, backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          이미지 없음
                        </div>
                      )}
                    </Link>
                  </SwiperSlide>
                ))
              )}
              <div className="btn-wrap">
                <div className="btn prev"></div>
                <div className="btn next"></div>
              </div>
            </Swiper>
            {/* <Link href={'/ko/promotion'} className="primary-btn">
              <span>PROMOTION</span>
            </Link> */}
          </div>
          <div className="menu-wrap">
            {menus.map((menu, i) => (
              <div
                className={`list depth1 ${isDown === i ? 'active' : ''}`}
                key={i}
                onClick={() => handleDepth1Click(i, menu.path)}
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
              <Link href={'/ko/promotion'}>
                <div className="img-box">
                  <Image src="/images/icons/icon-sns01-mo.svg" alt="" fill quality={90} />
                </div>
                <span>프로모션</span>
              </Link>
            </li>
            <li>
              <Link href="#">
                <div className="img-box">
                  <Image src="/images/icons/icon-sns02-mo.svg" alt="" fill quality={90} />
                </div>
                <span>카톡상담</span>
              </Link>
            </li>
            <li>
              <Link href="#">
                <div className="img-box">
                  <Image src="/images/icons/icon-sns03-mo.svg" alt="" fill quality={90} />
                </div>
                <span>시술예약</span>
              </Link>
            </li>
            <li>
              <Link href={'/ko/review'}>
                <div className="img-box">
                  <Image src="/images/icons/icon-sns04-mo.svg" alt="" fill quality={90} />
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
            <Image src="/images/common/logo.svg" alt="골드제이 로고" fill quality={90} />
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
                <Image
                  src={`/images/icons/icon-lang-${currentLocale}.svg`}
                  alt=""
                  fill
                  quality={90}
                ></Image>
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
                        quality={90}
                      />
                    </div>
                    <div className="lang-btn">{localeTextMatcher(locale)}</div>
                  </Link>
                ))}
            </ul>
          </div>
          <button
            className="my-page"
            onClick={() => {
              if (isAuthenticated) {
                if (confirm('로그아웃하시겠습니까?')) {
                  logout();
                }
              } else {
                setAuthOpen(true);
              }
            }}
          >
            <div className="img-box">
              <Image
                src={
                  isAuthenticated
                    ? '/images/icons/icon-logout.svg'
                    : '/images/icons/icon-mypage.svg'
                }
                alt={isAuthenticated ? '로그아웃' : '마이페이지'}
                fill
              />
            </div>
          </button>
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
                // loop={true}
                loop={promotionList.length > 1}
              >
                {isLoadingPromo ? (
                  <SwiperSlide>
                    <div style={{ width: 240, height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      로딩 중...
                    </div>
                  </SwiperSlide>
                ) : promotionList.length === 0 ? (
                  <SwiperSlide>
                    <div style={{ width: 240, height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      등록된 프로모션이 없습니다.
                    </div>
                  </SwiperSlide>
                ) : (
                  promotionList.map((item, index) => (
                    <SwiperSlide key={item.seq || index}>
                      <Link href={`/${currentLocale}/promotion/${item.seq}`}>
                        {item.thumbnail ? (
                          <img
                            src={convertImageUrl(item.thumbnail)}
                            alt={item.title || `배너${index + 1}`}
                            width={240}
                            height={240}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                            loading="lazy"
                          />
                        ) : (
                          <div style={{ width: 240, height: 240, backgroundColor: '#f0f0f0' }} />
                        )}
                      </Link>
                    </SwiperSlide>
                  ))
                )}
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
