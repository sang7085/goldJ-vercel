"use client";
import { useEffect, useState } from "react";
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import HomePage from './[lng]/(main)/home/page';



export default function Home() {
  const [isOpen, setIsOpen] = useState(false); // header에서 overflow 여부 넘겨받기
  const [isMobile, setIsMobile] = useState(false);
	
  // header 메뉴 overflow
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 📏 초기 체크
    const checkDevice = () => window.innerWidth <= 1023;
    let current = checkDevice();
    setIsMobile(current);
    console.log("Fsdfsd")

    // 📡 리사이즈 핸들러
    const handleResize = () => {
      const next = checkDevice();

      if (next !== current) {
        current = next;
        setIsMobile(next);
        console.log(next ? "📱 모바일 전환됨" : "💻 PC 전환됨");
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

	return (
		<>
			<Header isMobile={isMobile} isOpen={isOpen} setIsOpen={setIsOpen} />
			<HomePage isMobile={isMobile} />
			<Footer isMobile={isMobile} />
		</>
	);
}
