'use client';

import Link from 'next/link';
import styles from '@/styles/components/layout/Header.module.css';
import { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { dashboardAPI } from '@/lib/api';
import Image from 'next/image';

export default function Header() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const boardCode = searchParams.get('code') || 'BOARD';
    const isBoardPage = pathname === '/board';
    const [openMenus, setOpenMenus] = useState([]);
    const [waitingCount, setWaitingCount] = useState(0);
    const {user} = useAuth();

    const handleMenuClick = (index) => {
        setOpenMenus((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
    };

    // 사용자 폼 요청 대기 수 가져오기
    useEffect(() => {
        const fetchWaitingCount = async () => {
            try {
                const waitingCnt = await dashboardAPI.getCountDashboard();
                setWaitingCount(waitingCnt);
            } catch (error) {
                console.error(error);
                setWaitingCount(0);
            }
        };
        fetchWaitingCount();
    }, []);

    // 커뮤니티 메뉴 활성화 상태 체크
    const isCommunityActive = pathname.startsWith('/board');

    // 고객센터 메뉴 활성화 상태 체크
    const isSubmissionActive = pathname.startsWith('/submission');

    // 환경설정 메뉴 활성화 상태 체크
    const isSettingActive = pathname.startsWith('/setting');

    useEffect(() => {
        if (isCommunityActive && !openMenus.includes(1)) {
            setOpenMenus((prev) => [...prev, 1]);
        }
    }, [isCommunityActive, openMenus]);

    useEffect(() => {
        if (isSubmissionActive && !openMenus.includes(2)) {
            setOpenMenus((prev) => [...prev, 2]);
        }
    }, [isSubmissionActive, openMenus]);

    useEffect(() => {
        if (isSettingActive && !openMenus.includes(3)) {
            setOpenMenus((prev) => [...prev, 3]);
        }
    }, [isSettingActive, openMenus]);

    return (
        <>
            <header className={styles.header}>
                <h1 className={styles.theone_logo}>
                    <Link href={'/'} title='홈으로'>
                        <Image src='/logo.svg' alt='로고' width={220} height={50} />
                    </Link>
                </h1>

                <nav className={styles.gnb}>
                    <Link href={'/'}>
                        <div className={`${styles.dep_1} ${pathname === '/' ? styles.on : ''}`}>
                            <div className={styles.icon_title_box}>
                                <span className={styles.home_icon}>
                                    <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                        <path d='M240-200h133.85v-201.54q0-15.36 10.39-25.76 10.4-10.39 25.76-10.39h140q15.36 0 25.76 10.39 10.39 10.4 10.39 25.76V-200H720v-353.85q0-3.07-1.35-5.57-1.34-2.5-3.65-4.43L487.31-735q-3.08-2.69-7.31-2.69-4.23 0-7.31 2.69L245-563.85q-2.31 1.93-3.65 4.43-1.35 2.5-1.35 5.57V-200Zm-60 0v-353.85q0-17.17 7.68-32.53 7.69-15.37 21.24-25.31l227.7-171.54q18.95-14.46 43.32-14.46t43.44 14.46l227.7 171.54q13.55 9.94 21.24 25.31 7.68 15.36 7.68 32.53V-200q0 24.54-17.73 42.27Q744.54-140 720-140H562.31q-15.37 0-25.76-10.4-10.4-10.39-10.4-25.76v-201.53h-92.3v201.53q0 15.37-10.4 25.76-10.39 10.4-25.76 10.4H240q-24.54 0-42.27-17.73Q180-175.46 180-200Zm300-269.23Z'></path>
                                    </svg>
                                </span>
                                <p>대시보드</p>
                            </div>
                            <div className={styles.dash_alarm}>
                                <span className={styles.alarm_text}>{waitingCount}</span>
                                <span className={styles.right_arrow}>
                                    <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                        <path d='M517.85-480 354.92-642.92q-8.3-8.31-8.5-20.89-.19-12.57 8.5-21.27 8.7-8.69 21.08-8.69 12.38 0 21.08 8.69l179.77 179.77q5.61 5.62 7.92 11.85 2.31 6.23 2.31 13.46t-2.31 13.46q-2.31 6.23-7.92 11.85L397.08-274.92q-8.31 8.3-20.89 8.5-12.57.19-21.27-8.5-8.69-8.7-8.69-21.08 0-12.38 8.69-21.08L517.85-480Z'></path>
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </Link>

                    {/* MENU ::: 홈페이지 관리 */}
                    <div className={styles.menu_item}>
                        <p className={styles.cat_1_text}>홈페이지 관리</p>
                        <div className={styles.dep_2_layout}>
                            <div className={styles.dep_2}>
                                <Link href='/popup'>
                                    <div className={`${styles.dep_1} ${pathname === '/popup' ? styles.on : ''}`}>
                                        <div className={styles.icon_title_box}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='m480-467.15 71.38 43.3q9.85 6.23 19.7-.69 9.84-6.92 7.23-18.77l-18.85-81.23 63.39-54.77q9.23-8.23 5.61-19.38-3.61-11.16-16.08-12.16l-83.23-7-32.69-76.61q-4.61-10.85-16.46-10.85-11.85 0-16.46 10.85l-32.69 76.61-83.23 7q-12.47 1-16.08 12.16-3.62 11.15 5.61 19.38l63.39 54.77-18.85 81.23q-2.61 11.85 7.23 18.77 9.85 6.92 19.7.69l71.38-43.3ZM241.54-260l-80.08 80.07q-17.07 17.08-39.27 7.74Q100-181.54 100-205.85v-581.84Q100-818 121-839q21-21 51.31-21h615.38Q818-860 839-839q21 21 21 51.31v455.38Q860-302 839-281q-21 21-51.31 21H241.54ZM216-320h571.69q4.62 0 8.46-3.85 3.85-3.84 3.85-8.46v-455.38q0-4.62-3.85-8.46-3.84-3.85-8.46-3.85H172.31q-4.62 0-8.46 3.85-3.85 3.84-3.85 8.46v523.08L216-320Zm-56 0v-480 480Z'></path>
                                                </svg>{' '}
                                            </span>
                                            <p>팝업 설정</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>

                            <div className={styles.dep_2}>
                                <div className={`${styles.dep_1} ${openMenus.includes(1) || isCommunityActive ? styles.on : ''}`} onClick={() => handleMenuClick(1)}>
                                    <div className={styles.icon_title_box}>
                                        <span className={styles.home_icon}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M212.31-140q-29.83 0-51.07-21.24Q140-182.48 140-212.31v-535.38q0-29.83 21.24-51.07Q182.48-820 212.31-820h535.38q29.83 0 51.07 21.24Q820-777.52 820-747.69v535.38q0 29.83-21.24 51.07Q777.52-140 747.69-140H212.31Zm0-60h535.38q5.39 0 8.85-3.46t3.46-8.85V-680H200v467.69q0 5.39 3.46 8.85t8.85 3.46ZM310-490q-12.75 0-21.38-8.63-8.62-8.63-8.62-21.38 0-12.76 8.62-21.37Q297.25-550 310-550h340q12.75 0 21.38 8.63 8.62 8.63 8.62 21.38 0 12.76-8.62 21.37Q662.75-490 650-490H310Zm0 160q-12.75 0-21.38-8.63-8.62-8.63-8.62-21.38 0-12.76 8.62-21.37Q297.25-390 310-390h180q12.75 0 21.38 8.63 8.62 8.63 8.62 21.38 0 12.76-8.62 21.37Q502.75-330 490-330H310Z'></path>
                                            </svg>
                                        </span>
                                        <p>게시판</p>
                                    </div>
                                    <div>
                                        <span className={`${styles.right_arrow} ${openMenus.includes(1) || isCommunityActive ? styles.arrow_open : ''}`}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M480-372.92q-7.23 0-13.46-2.31t-11.85-7.92L274.92-562.92q-8.3-8.31-8.5-20.89-.19-12.57 8.5-21.27 8.7-8.69 21.08-8.69 12.38 0 21.08 8.69L480-442.15l162.92-162.93q8.31-8.3 20.89-8.5 12.57-.19 21.27 8.5 8.69 8.7 8.69 21.08 0 12.38-8.69 21.08L505.31-383.15q-5.62 5.61-11.85 7.92-6.23 2.31-13.46 2.31Z'></path>
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                                <ul className={`${styles.dep_2_list} ${openMenus.includes(1) || isCommunityActive ? styles.on : ''}`}>
                                    <li className={isBoardPage && boardCode === 'EVENT' ? styles.on : ''}>
                                        <Link href={'/board?code=EVENT'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>칼럼</p>
                                        </Link>
                                    </li>

                                    <li className={isBoardPage && boardCode === 'YOUTUBE' ? styles.on : ''}>
                                        <Link href={'/board?code=YOUTUBE'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>프로모션</p>
                                        </Link>
                                    </li>

                                    <li className={isBoardPage && boardCode === 'NEWS' ? styles.on : ''}>
                                        <Link href={'/board?code=NEWS'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>비포에프터</p>
                                        </Link>
                                    </li>
{/* 
                                    <li className={isBoardPage && boardCode === 'REVIEW' ? styles.on : ''}>
                                        <Link href={'/board?code=REVIEW'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>첫눈애 후기</p>
                                        </Link>
                                    </li>

                                    <li className={isBoardPage && boardCode === 'POPUP' ? styles.on : ''}>
                                        <Link href={'/board?code=POPUP'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>유튜브 팝업</p>
                                        </Link>
                                    </li> */}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* MENU ::: 홈페이지 문의 관리 */}
                    <div className={styles.menu_item}>
                        <p className={styles.cat_1_text}>예약/상담 관리</p>
                            <div className={styles.dep_2}>
                                <div className={`${styles.dep_1} ${openMenus.includes(2) || isSubmissionActive ? styles.on : ''}`} onClick={() => handleMenuClick(2)}>
                                    <div className={styles.icon_title_box}>
                                        <span className={styles.home_icon}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M485.39-140q-12.77 0-21.39-8.62-8.61-8.61-8.61-21.38t8.61-21.38q8.62-8.62 21.39-8.62h262.3q5 0 8.66-3.08 3.65-3.07 3.65-8.07v-279.77q0-114.7-82.08-193.12-82.07-78.42-197.92-78.42t-197.92 78.42Q200-605.62 200-490.92v205.53q0 12.77-8.62 21.39-8.61 8.61-21.38 8.61-28.77 0-49.38-20.03Q100-295.46 100-324.23v-77.69q0-19.46 11.08-35.66 11.08-16.19 28.92-26.03l1.85-51.08q4.92-65.31 33.92-121t74.38-96.96q45.39-41.27 104.77-64.31Q414.31-820 480-820t124.77 23.04q59.08 23.04 104.77 64t74.38 96.65q28.69 55.7 34.23 121l1.85 50.08q17.46 8.23 28.73 23.54Q860-426.38 860-407.54v89.31q0 18.84-11.27 34.15-11.27 15.31-28.73 23.54v49.39q0 29.53-21.19 50.34Q777.61-140 747.69-140h-262.3Zm-117.7-269.23q-14.69 0-25.04-9.96-10.34-9.96-10.34-24.66 0-14.69 10.34-24.84 10.35-10.16 25.04-10.16 14.7 0 25.04 10.16 10.35 10.15 10.35 24.84 0 14.7-10.35 24.66-10.34 9.96-25.04 9.96Zm224.62 0q-14.7 0-25.04-9.96-10.35-9.96-10.35-24.66 0-14.69 10.35-24.84 10.34-10.16 25.04-10.16 14.69 0 25.04 10.16 10.34 10.15 10.34 24.84 0 14.7-10.34 24.66-10.35 9.96-25.04 9.96ZM254.85-472q-6.23-97.92 60.92-167.58 67.15-69.65 166.23-69.65 83.23 0 146.88 51.5 63.66 51.5 77.27 133.34-85.23-1-157.5-44.76-72.27-43.77-110.96-120-15.23 74.61-63.84 131.92-48.62 57.31-119 85.23Z'></path>
                                            </svg>
                                        </span>
                                        <p>고객센터</p>
                                    </div>
                                    <div>
                                        <span className={`${styles.right_arrow} ${openMenus.includes(2) || isSubmissionActive ? styles.arrow_open : ''}`}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M480-372.92q-7.23 0-13.46-2.31t-11.85-7.92L274.92-562.92q-8.3-8.31-8.5-20.89-.19-12.57 8.5-21.27 8.7-8.69 21.08-8.69 12.38 0 21.08 8.69L480-442.15l162.92-162.93q8.31-8.3 20.89-8.5 12.57-.19 21.27 8.5 8.69 8.7 8.69 21.08 0 12.38-8.69 21.08L505.31-383.15q-5.62 5.61-11.85 7.92-6.23 2.31-13.46 2.31Z'></path>
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            <ul className={`${styles.dep_2_list} ${openMenus.includes(2) || isSubmissionActive ? styles.on : ''}`}>
                                <li className={isSubmissionActive && searchParams.get('code') === 'RESERVE' ? styles.on : ''}>
                                    <Link href={'/submission?code=RESERVE'}>
                                        <span className={styles.home_icon}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                            </svg>
                                        </span>
                                        <p>온라인 예약</p>
                                    </Link>
                                </li>

                                <li className={isSubmissionActive && searchParams.get('code') === 'COUNSEL' ? styles.on : ''}>
                                    <Link href={'/submission?code=COUNSEL'}>
                                        <span className={styles.home_icon}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                            </svg>
                                        </span>
                                        <p>온라인 상담</p>
                                    </Link>
                                </li>

                                <li className={isSubmissionActive && searchParams.get('code') === 'ADVERT' ? styles.on : ''}>
                                    <Link href={'/submission?code=ADVERT'}>
                                        <span className={styles.home_icon}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                            </svg>
                                        </span>
                                        <p>제휴/광고</p>
                                    </Link>
                                </li>
                                <li className={isSubmissionActive && searchParams.get('code') === 'QUICK' ? styles.on : ''}>
                                    <Link href={'/submission?code=QUICK'}>
                                        <span className={styles.home_icon}>
                                            <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                            </svg>
                                        </span>
                                        <p>빠른상담신청</p>
                                    </Link>
                                </li>
                            </ul>
                      </div>
                    </div>

                    {/* MENU ::: 환경설정/회원 관리 */}
                    <div className={styles.menu_item}>
                      <p className={styles.cat_1_text}>환경 설정</p>
                      <div className={styles.dep_2_layout}>
                          <div className={styles.dep_2}>
                                <div className={`${styles.dep_1} ${openMenus.includes(3) || isSettingActive ? styles.on : ''}`} onClick={() => handleMenuClick(3)}>
                                    <div className={styles.icon_title_box}>
                                        <span className={styles.home_icon}>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            height="24px"
                                            viewBox="0 -960 960 960"
                                            width="24px"
                                            fill="#5f6368"
                                          >
                                            <path d="M435.69-100q-20.46 0-35.34-13.58-14.89-13.57-18.12-33.42l-9.77-74.85q-16.07-5.38-32.96-15.07-16.88-9.7-30.19-20.77L240-228.23q-18.85 8.31-37.88 1.61-19.04-6.69-29.58-24.3l-45.08-78.16q-10.54-17.61-6.07-37.27 4.46-19.65 20.46-32.42l59.92-45q-1.38-8.92-1.96-17.92-.58-9-.58-17.93 0-8.53.58-17.34t1.96-19.27l-59.92-45q-16-12.77-20.27-32.62-4.27-19.84 6.27-37.46l44.69-77q10.54-17.23 29.58-24.11 19.03-6.89 37.88 1.42l68.92 29.08q14.47-11.46 30.89-20.96t32.27-15.27L382.23-813q3.23-19.85 18.12-33.42Q415.23-860 435.69-860h88.62q20.46 0 35.34 13.58 14.89 13.57 18.12 33.42l9.77 75.23q18 6.54 32.57 15.27 14.58 8.73 29.43 20.58L720.39-731q18.84-8.31 37.88-1.42 19.04 6.88 29.57 24.11l44.7 77.39q10.54 17.61 6.07 37.27-4.46 19.65-20.46 32.42l-61.46 46.15q2.15 9.69 2.35 18.12.19 8.42.19 16.96 0 8.15-.39 16.58-.38 8.42-2.76 19.27l60.3 45.38q16 12.77 20.66 32.42 4.65 19.66-5.89 37.27l-45.31 77.77q-10.53 17.62-29.76 24.31-19.23 6.69-38.08-1.62l-68.46-29.46q-14.85 11.85-30.31 20.96-15.46 9.12-31.69 14.89L577.77-147q-3.23 19.85-18.12 33.42Q544.77-100 524.31-100h-88.62Zm4.31-60h78.62L533-267.15q30.62-8 55.96-22.73 25.35-14.74 48.89-37.89L737.23-286l39.39-68-86.77-65.38q5-15.54 6.8-30.47 1.81-14.92 1.81-30.15 0-15.62-1.81-30.15-1.8-14.54-6.8-29.7L777.38-606 738-674l-100.54 42.38q-20.08-21.46-48.11-37.92-28.04-16.46-56.73-23.31L520-800h-79.38l-13.24 106.77q-30.61 7.23-56.53 22.15-25.93 14.93-49.47 38.46L222-674l-39.38 68L269-541.62q-5 14.24-7 29.62t-2 32.38q0 15.62 2 30.62 2 15 6.62 29.62l-86 65.38L222-286l99-42q22.77 23.38 48.69 38.31 25.93 14.92 57.31 22.92L440-160Zm40.46-200q49.92 0 84.96-35.04 35.04-35.04 35.04-84.96 0-49.92-35.04-84.96Q530.38-600 480.46-600q-50.54 0-85.27 35.04T360.46-480q0 49.92 34.73 84.96Q429.92-360 480.46-360ZM480-480Z"></path>
                                          </svg>
                                        </span>
                                        <p>환경 설정</p>
                                    </div>
                                    <div>
                                        <span className={`${styles.right_arrow} ${openMenus.includes(3) ? styles.arrow_open : ''}`}>
                                        <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                <path d='M480-372.92q-7.23 0-13.46-2.31t-11.85-7.92L274.92-562.92q-8.3-8.31-8.5-20.89-.19-12.57 8.5-21.27 8.7-8.69 21.08-8.69 12.38 0 21.08 8.69L480-442.15l162.92-162.93q8.31-8.3 20.89-8.5 12.57-.19 21.27 8.5 8.69 8.7 8.69 21.08 0 12.38-8.69 21.08L505.31-383.15q-5.62 5.61-11.85 7.92-6.23 2.31-13.46 2.31Z'></path>
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                                <ul className={`${styles.dep_2_list} ${openMenus.includes(3) || isSettingActive ? styles.on : ''}`}>
                                    <li className={pathname === '/setting' ? styles.on : ''}>
                                        <Link href={'/setting'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>기본 환경 설정</p>
                                        </Link>
                                    </li>

                                    <li className={pathname === '/schedule/default' ? styles.on : ''}>
                                        <Link href={'/schedule/default'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>예약 환경 설정</p>
                                        </Link>
                                    </li>

                                    <li className={pathname === '/schedule' ? styles.on : ''}>
                                        <Link href={'/schedule'}>
                                            <span className={styles.home_icon}>
                                                <svg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='#5f6368'>
                                                    <path d='M480-480Zm0 280q-116 0-198-82t-82-198q0-116 82-198t198-82q116 0 198 82t82 198q0 116-82 198t-198 82Zm0-80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Z'></path>
                                                </svg>
                                            </span>
                                            <p>예약 스케줄 설정</p>
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                          <div className={styles.dep_2}>
                              <Link href='/user'>
                                  <div className={`${styles.dep_1} ${pathname === '/user' ? styles.on : ''}`}>
                                      <div className={styles.icon_title_box}>
                                          <span className={styles.home_icon}>
                                          <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          height="24px"
                                          viewBox="0 -960 960 960"
                                          width="24px"
                                          fill="#5f6368"
                                          >
                                          <path d="M677.69-387.69q-37.38 0-63.69-26.31-26.31-26.31-26.31-63.69 0-37.39 26.31-63.7 26.31-26.3 63.69-26.3 37.39 0 63.69 26.3 26.31 26.31 26.31 63.7 0 37.38-26.31 63.69-26.3 26.31-63.69 26.31Zm-190 163.84v-9.84q0-21.31 10.9-39.13 10.9-17.82 30.95-25.64 35.23-14.62 72.58-21.93 37.34-7.3 75.57-7.3 38.23 0 75.58 7.3 37.34 7.31 72.58 21.93 20.05 7.82 30.94 25.64 10.9 17.82 10.9 39.13v9.84q0 15.37-10.39 25.76-10.4 10.4-25.76 10.4H523.85q-15.37 0-25.76-10.4-10.4-10.39-10.4-25.76Zm-95.38-268.46q-57.75 0-98.88-41.12-41.12-41.13-41.12-98.88 0-57.75 41.12-98.87 41.13-41.13 98.88-41.13 57.75 0 98.87 41.13 41.13 41.12 41.13 98.87 0 57.75-41.13 98.88-41.12 41.12-98.87 41.12Zm0-140Zm-300 355.65q0-29.96 15.65-55.07 15.66-25.12 42.96-37.81 56.54-28.46 117.37-43.31 60.83-14.84 124.02-14.84 29.61 0 59.23 4.27 29.61 4.27 59.23 10.34-12.77 12.96-25.54 25.93l-25.54 25.92q-16.84-4.04-33.69-5.25-16.85-1.21-33.69-1.21-56.08 0-110.23 12.84Q227.92-342 178.46-316q-11.54 6.15-18.85 16.11-7.3 9.97-7.3 23.27v28.93h240v23.23q0 11.66 4.09 21.07 4.09 9.42 11.45 15.7H153.08q-25.31 0-43.04-17.73-17.73-17.74-17.73-43.04v-28.2Zm300 28.97Zm0-304.62q33 0 56.5-23.5t23.5-56.5q0-33-23.5-56.5t-56.5-23.5q-33 0-56.5 23.5t-23.5 56.5q0 33 23.5 56.5t56.5 23.5Z"></path>
                                          </svg>
                                          </span>
                                          <p>회원 관리</p>
                                      </div>
                                  </div>
                              </Link>
                          </div>
                      </div>
                    </div>  
                    
                    {/* 방문자 통계 */}
                    <div className={styles.menu_item}>
                        <p className={styles.cat_1_text}>통계</p>
                        <div className={styles.dep_2_layout}>
                            <div className={styles.dep_2}>
                                <Link href='/analytics'>
                                    <div className={`${styles.dep_1} ${pathname.startsWith('/analytics') ? styles.on : ''}`}>
                                        <div className={styles.icon_title_box}>
                                            <span className={styles.home_icon}>
                                                <Image src='/view.png' alt='접속자 현황' width={24} height={24} />
                                            </span>
                                            <p>방문자 현황</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>

            {/* 쿠쿠 캐릭터 - 스크롤에 따라 화면 하단에서 따라다님 */}
            {/* <div className={styles.floating_cucu}>
                <Image src={'/img/cucu.png'} alt='logo' width={128} height={228} priority />
            </div> */}
        </>
    );
}
