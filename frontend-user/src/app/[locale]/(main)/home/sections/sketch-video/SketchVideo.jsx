'use client';
import { useEffect, useRef, useState } from 'react';
import './sketchVideoSec.scss';

export default function SketchVideoSection() {
  const [activeIndex, setActiveIndex] = useState(0); // ⭐ 기본 0
  const videoRefs = useRef([]);

  // useEffect(() => {
  //   const handleKeyDown = (e) => {
  //     let index = null;
  //     if (e.key === '1') index = 0;
  //     if (e.key === '2') index = 1;
  //     if (e.key === '3') index = 2;
  //     if (index === null) return;

  //     setActiveIndex(index);

  //     videoRefs.current.forEach((video, i) => {
  //       if (!video) return;

  //       if (i === index) {
  //         video.currentTime = 0;
  //         video.play().catch(() => {});
  //       } else {
  //         video.pause();
  //       }
  //     });
  //   };

  //   window.addEventListener('keydown', handleKeyDown);
  //   return () => window.removeEventListener('keydown', handleKeyDown);
  // }, []);

  return (
    <section className="sketch-video-sec" style={{ display: activeIndex === 2 ? 'none' : 'block' }}>
      <div className="sticky-wrap">
        <div className="video-wrap">
          {/* video 1 : 최초 active */}
          <video
            ref={(el) => (videoRefs.current[0] = el)}
            className={activeIndex === 0 ? 'active' : ''}
            src="/videos/video-sketch.mp4"
            poster="/videos/video-sketch-thumb.png"
            muted
            playsInline
            autoPlay
            loop
            />

          {/* video 2 */}
          {/* <video
            ref={(el) => (videoRefs.current[1] = el)}
            className={activeIndex === 1 ? 'active' : ''}
            src="/videos/video-interview.mp4"
            // poster="/videos/video-interview-thumb.jpg"
            muted
            playsInline
            loop
          /> */}
        </div>

        <div className="slogan">
          <div className="tit">Gold & Primium</div>
          <p className="txt">
            자연스럽고 오래가는 변화, 섬세한 손길에서 시작됩니다.
          </p>
        </div>
      </div>
    </section>
  );
}
