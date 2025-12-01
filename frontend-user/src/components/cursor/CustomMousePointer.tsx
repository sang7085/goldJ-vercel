'use client';

import { useEffect, useRef } from 'react';

export default function CustomMousePointer() {
  const cursorRef = useRef(null);
  const cursor2Ref = useRef(null);
  const cursor3Ref = useRef(null);
  const pos1 = useRef({ x: 0, y: 0 });
  const pos2 = useRef({ x: 0, y: 0 });
  const pos3 = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  // 커서
  useEffect(() => {
    const cursor1: any = cursorRef.current;
    const cursor2: any = cursor2Ref.current;
    const cursor3: any = cursor3Ref.current;
    if (!cursor1 || !cursor2 || !cursor3) return;

    const handleMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMove);

    let raf: any;

    const follow = () => {
      pos1.current.x += (target.current.x - pos1.current.x) * 0.15;
      pos1.current.y += (target.current.y - pos1.current.y) * 0.15;
      cursor1.style.left = pos1.current.x + 'px';
      cursor1.style.top = pos1.current.y + 'px';

      pos2.current.x += (target.current.x - pos2.current.x) * 0.08;
      pos2.current.y += (target.current.y - pos2.current.y) * 0.08;
      cursor2.style.left = pos2.current.x + 'px';
      cursor2.style.top = pos2.current.y + 'px';

      pos3.current.x += (target.current.x - pos3.current.x) * 0.06;
      pos3.current.y += (target.current.y - pos3.current.y) * 0.06;
      cursor3.style.left = pos3.current.x + 'px';
      cursor3.style.top = pos3.current.y + 'px';

      raf = requestAnimationFrame(follow);
    };
    follow();

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // 커서 호버시
  useEffect(() => {
    const cursor = document.querySelector('.cursor');
    const cursorWrap = document.querySelector('.cursor-wrap');
    if (!cursor) return;

    const hoverTargets = document.querySelectorAll(
      'a, button, [data-cursor="hover"], .swiper-pagination-bullet, .hover-info, .doctor-list, .tab-btn'
    );

    if (!cursorWrap) return;

    const add = () => cursorWrap.classList.add('active');
    const remove = () => cursorWrap.classList.remove('active');

    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', add);
      el.addEventListener('mouseleave', remove);
    });

    return () => {
      hoverTargets.forEach((el) => {
        el.removeEventListener('mouseenter', add);
        el.removeEventListener('mouseleave', remove);
      });
    };
  }, []);

  return (
    <div className="cursor-wrap">
      <div className="cursor" ref={cursorRef}>
        <div className="cursor-dot"></div>
      </div>
      <div className="cursor" ref={cursor2Ref}></div>
      <div className="cursor" ref={cursor3Ref}></div>
    </div>
  );
}
