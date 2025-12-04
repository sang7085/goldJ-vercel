'use client';

import { useRef, useEffect } from 'react';

export default function TestSlider() {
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

    // 드래그 중 이동
    const handleMove = (event: MouseEvent | TouchEvent) => {
      if (!isDragging) return;

      const clientX =
        event instanceof TouchEvent
          ? event.touches?.[0]?.clientX ?? 0
          : event.clientX;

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
    <div className="drag-box"  ref={boxRef} style={{ position: 'relative', width: '1440px', height: '599px', margin: '40px auto', overflow: 'hidden',}}>
      {/* LEFT IMAGE */}
      <img src="/images/sub/img-drag-before-tiverook.jpg" alt=""
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          objectFit: 'cover',
        }}
      />

      {/* RIGHT IMAGE */}
      <div
        ref={rightRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)',
          overflow: 'hidden',
        }}
      >
        <img
          src="/images/sub/img-drag-after-tiverook.jpg"
          alt="after"
        />
      </div>

      {/* SLIDER HANDLE */}
      <div
        ref={sliderRef}
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          height: '100%',
          transform: 'translateX(-50%)',
          width: '32px',
          background: 'rgba(255,255,255,0.7)',
          border: '2px solid #333',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'ew-resize',
        }}
      >
      </div>
    </div>
  );
}
