'use client';

import type { ReactNode } from 'react';
import './page.scss';
import Image from 'next/image';

interface SubCardSectionProps {
  title: string;
  txt: ReactNode;
  img?: string;
  video?: string;
  poster?: string;
}

export default function SubCardSection({
  title,
  txt,
  video,
  poster,
  img,
}: SubCardSectionProps) {
  return (
    <div className="card-list">
      {video ? (
        <div className="video-box">
          <video
            src={video}
            poster={poster}
            muted
            loop
            playsInline
            autoPlay
          />
        </div>
      ) : img ? (
        <div className="img-box">
          <Image src={img} alt="" width={440} height={280} quality={90} />
        </div>
      ) : null}
      <div className="info-wrap">
        <div className="tit">{title}</div>
        <p className="txt">{txt}</p>
      </div>
    </div>
  );
}
