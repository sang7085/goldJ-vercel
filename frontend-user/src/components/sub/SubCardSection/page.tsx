'use client';

import './page.scss';
import Image from 'next/image';

interface SubCardSectionProps {
  title: string;
  txt: React.ReactNode;
  img: string;
}

export default function SubCardSection({
  title,
  txt,
  img,
}: SubCardSectionProps) {
  return (
    <div className="card-list">
      <div className="img-box">
        <Image src={img} alt="" width={440} height={280}/>
      </div>
      <div className="info-wrap">
        <div className="tit">{title}</div>
        <p className="txt">{txt}</p>
      </div>
    </div>
  );
}
