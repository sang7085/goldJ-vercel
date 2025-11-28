'use client';

import './page.scss';
import Image from 'next/image';

interface SubHeroSectionProps {
  subTitle: string;
  title: string;
  description: React.ReactNode;
  img: string;
  imgWidth?: string;
  imgHeight?: string;
}

export default function SubHeroSection({
  subTitle,
  title,
  description,
  img,
  imgHeight,
  imgWidth,
}: SubHeroSectionProps) {
  return (
    <div className="sub-hero-section">
      <div className="tit-wrap">
        <div className="sub-tit">{subTitle}</div>
        <div className="tit">{title}</div>
        <div className="txt">{description}</div>
      </div>

      <div className="info-wrap">
        <div
          className="img-box"
          style={
            {
              '--img-height': imgHeight,
              '--img-width': imgWidth,
            } as React.CSSProperties
          }
        >
          <Image src={img} alt="" fill />
        </div>
      </div>
    </div>
  );
}
