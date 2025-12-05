'use client';

import './page.scss';
import { useRef, useEffect } from 'react';
import Image from 'next/image';

interface DragItem {
  beforeImg: string;
  afterImg: string;
}

interface DragImageProps {
  data: DragItem[];
}

export default function DragImage({ data }: DragImageProps) {
  const { beforeImg, afterImg } = data[0]!;
  const boxRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const box = boxRef.current;
    const slider = sliderRef.current;
    const right = rightRef.current;

    if (!box || !slider || !right) return;

    let isDragging = false;
    let ticking = false;

    // 슬라이더 위치 업데이트
    const updateSlider = (clientX: number) => {
      const rect = box.getBoundingClientRect();
      const x = clientX - rect.left;
      let percent = (x / rect.width) * 100;

      percent = Math.max(0, Math.min(100, percent));

      slider.style.left = `${percent}%`;
      right.style.clipPath = `polygon(${percent}% 0, 100% 0, 100% 100%, ${percent}% 100%)`;
    };

    // hover img 제거 이벤트
    const handleHover = () => {
      box.classList.add('active');
    };
    box.addEventListener('mouseenter', handleHover);

    // 드래그 중 이동
    const handleMove = (event: MouseEvent | TouchEvent) => {
      if (!isDragging) return;

      const clientX =
        event instanceof TouchEvent ? (event.touches?.[0]?.clientX ?? 0) : event.clientX;

      if (!ticking) {
        requestAnimationFrame(() => {
          updateSlider(clientX);
          ticking = false;
        });
        ticking = true;
      }
    };

    // 드래그 시작
    const startDrag = (event: MouseEvent | TouchEvent) => {
      event.preventDefault();
      event.stopPropagation();
      isDragging = true;

      box.classList.add('on', 'dragging');

      document.addEventListener('mousemove', handleMove);
      document.addEventListener('touchmove', handleMove, {
        passive: false,
      });
    };

    // 드래그 종료
    const endDrag = () => {
      isDragging = false;

      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('touchmove', handleMove);

      box.classList.remove('dragging');
      if (!box.matches(':hover')) {
        box.classList.remove('on');
      }
    };

    slider.addEventListener('mousedown', startDrag);
    slider.addEventListener('touchstart', startDrag, { passive: false });

    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);
    document.addEventListener('touchcancel', endDrag);

    return () => {
      slider.removeEventListener('mousedown', startDrag);
      slider.removeEventListener('touchstart', startDrag);
      document.removeEventListener('mouseup', endDrag);
      document.removeEventListener('touchend', endDrag);
      document.removeEventListener('touchcancel', endDrag);
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="drag-box" ref={boxRef}>
      <div className="after-box">
        <Image src={afterImg} alt="after" fill sizes="100%" />
      </div>

      <div className="before-box" ref={rightRef}>
        <Image src={beforeImg} alt="before" fill sizes="100%" />
      </div>
      <div className="txt-wrap only-pc">
        <p className="before-txt float-txt">Before</p>
        <p className="after-txt float-txt">After</p>
      </div>
      <div className="slider-wrap" ref={sliderRef}>
        <div className="line top"></div>
        <button className="drag-btn">
          <Image src="/images/sub/icon-drag-btn.svg" alt="" width={80} height={80} />
        </button>
        <div className="line bottom"></div>
      </div>
      <div className="hover-img only-pc">
        <div className="content">
          <div className="img-box">
            <Image src="/images/sub/icon-drag-hover.svg" alt="" width={40} height={40} />
          </div>
          <p className="txt">
            핸들을 좌우로 움직여 <br />
            시술전후를 확인하세요
          </p>
        </div>
      </div>
    </div>
  );
}
