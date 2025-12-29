'use client';

// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import Image from 'next/image';
import Link from 'next/link';

// plugin
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { EffectFade, Pagination, Navigation } from 'swiper/modules';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const tabs = [
  '전체',
  '시그니처 리프팅',
  '시그니처 필러',
  '에이지 리셋 솔루션',
  '피부교정',
  '골드컷',
];

export default function ReviewPage() {
  const isDevice = useDevice();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <div className="before-after-section con-1440">
        <div className="tit-wrap">
          <div className="tit">
            자연스러운 변화를 만드는 골드제이의원의 <br className="only-pc" />
            보정없는 전후사진을 확인하세요.
          </div>
          <div className="img-box">
            <Image src={'/images/sub/img-sub-logo.svg'} alt="" width={120} height={120} quality={90} />
          </div>
        </div>
        <div className="content">
          <div className="tab-btn-wrap">
            {tabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>
          {/* pc는 최대 9개 mobile은 3개 입니다 */}
          <div className="tab-panel">
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다.<br/> 로그인 후 <b className="only-mob"/> 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`tab-list`}>
              <div className="con">
                <div className="review-list">
                <div className="img-box">
                  <div className="before">
                    <Image src={'/images/sub/img-review-before-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  <div className="after">
                    <div className="filter-txt">
                      <p>골드제이의원은 의료법을 준수합니다. 로그인 후 확인할 수 있습니다.</p>
                    </div>
                    <Image src={'/images/sub/img-review-after-demo.jpg'} alt="" width={233} height={233} priority quality={90} />
                  </div>
                  </div>
                  <div className="info-box">
                    <div className="tit">시그니처 리프팅</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pagination-wrap">
            <div className="prev-wrap">
              {/* 더이상 페이지 없을 때 disabled 클래스 */}
              <button className="prev more disabled"></button>
              <button className="prev"></button>
            </div>
            <div className="num-wrap">
              <button className="num active">1</button>
              <button className="num">2</button>
              <button className="num">3</button>
            </div>
            <div className="next-wrap">
              <button className="prev more"></button>
              <button className="prev"></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
