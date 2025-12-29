'use client';
// hooks
import { useEffect, useRef, useState } from 'react';
import { useDevice } from '@/hooks/useDevice';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useAtom } from 'jotai';
import { parkingModalAtom } from '@/stores/uiAtoms';

// modal
import ParkingModal from '@/components/modal/parkingModal/parkingModal';



export default function LocationPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [, setParkingOpen] = useAtom(parkingModalAtom);

  return (
    <>
      <div className="location-section">
        <div className="location-info">
          <div className="tit-wrap">
            <div className="tit">진료안내</div>
          </div>
          <div className="content">
            <div className="btn-box">
              <div className="box-list">
                <div className="tit">예약 및 상담</div>
                <div className="num">02. 501. 7715</div>
                <a href="tel: 02-501-7717" className="primary-btn"><span>전화 예약하기</span></a>
              </div>
              <div className="hr"></div>
              <div className="box-list">
                <div className="tit">위치</div>
                <p className="txt">선릉역 1번 출구, 대치빌딩 8층</p>
                <Link href={"https://map.naver.com/p/entry/place/1019997289?lng=127.0504171&lat=37.5044651&placePath=%2Fhome&searchType=place"} className="primary-btn" target="_blank" ><span>네이버 지도보기</span></Link>
              </div>
              <div className="hr"></div>
            </div>
            <div className="hr only-mob"></div>
            <div className="info-box">
              <div className="info-tit">진료시간</div>
              <div className="info-time">
                <div className="day info">
                  <p>구분</p>
                  <p>평일</p>
                  <p>토요일</p>
                  <p>점심시간</p>
                </div>
                <div className="time info">
                  <p>시간</p>
                  <p>10:00 ~ 19:30</p>
                  <p>10:30 ~ 16:00</p>
                  <p>13:00 ~ 14:00</p>
                </div>
                <div className="last-time info">
                  <p>예약 마지막 타임</p>
                  <p>오전 11:30 | 오후 18:00</p>
                  <p>오후 14:30</p>
                  <p>평일만 적용</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="location-img-box">
          <Image className="only-pc" src={"/images/sub/img-location.jpg"} alt="" width={1440} height={600} quality={90} />
          <Image className="only-mob" src={"/images/sub/img-location-mob.jpg"} alt="" width={332} height={221} quality={90} />
        </div>
      </div>
      <div className="directions-section">
        <div className="info-box">
          <div className="tit-wrap">
            <div className="tit">오시는 길</div>
          </div>
          <div className="btn-wrap">
            <Link href={"https://map.naver.com/p/search/%EA%B3%A8%EB%93%9C%EC%A0%9C%EC%9D%B4%EC%9D%98%EC%9B%90/place/1019997289?c=14142041.4687163,4509701.7841723,14,0,0,0,dh"} className="btn naver" target="_blank"><span>네이버지도</span></Link>
            <Link href={"https://place.map.kakao.com/60007325"} className="btn kakao" target="_blank"><span>카카오지도</span></Link>
            <button className="btn">문자로 약도 받기</button>
          </div>
          <div className="item-box">
            <div className="item-list">
              <div className="item-tit">자가용 주차안내</div>
              <dl className="item">
                <dt className="tit">병원 내 주차타워</dt>
                <div className="txt-wrap">
                  <div className="txt">시술 시 2시간, 상담 시 1시간 무료주차 가능하며  이후엔 10분당 1,200원의 요금이 발생합니다.</div>
                  <div className="txt">기계식 주차로 입차가능 차량 제한이 있습니다.<button onClick={() => setParkingOpen(true)}>제한 차량 확인하기</button></div>
                </div>
              </dl>
              <dl className="item">
                <dt className="tit">인근 유료 주차장</dt>
                <div className="txt-wrap">
                  <div className="txt">상제리제센터 B동 주차장<button onClick={() => setParkingOpen(true)}>요금확인</button></div>
                  <div className="txt">테헤란로 64길 노상공영 주차장<button onClick={() => setParkingOpen(true)}>요금확인</button></div>
                </div>
              </dl>
            </div>
            <div className="item-list">
              <div className="item-tit">자가용으로 오시는 길</div>
              <div className="info-wrap">
                <div className="info-tit">다음 단계에 따라 운전하시면 주차장 입구를 쉽게 찾으실 수 있습니다.</div>
                <div className="info-box">
                  <div className="list">1. 선릉역 1번 출구 방면으로 직진합니다.</div>
                  <div className="list">2. 금강타워(신한은행) 건물을 끼고 우회전합니다.</div>
                  <div className="list">3. 첫 번째 골목에서 다시 우회전합니다.</div>
                  <div className="list">4. 누네안과병원 건물 주차장 입구(3층)로 진입하시면 됩니다.</div>
                  <div className="list">5. 주차 후 엘리베이터 3,4호기를 이용해 8층으로 올라오시면 됩니다.</div>
                </div>
              </div>
            </div>
            <div className="item-list">
              <div className="item-tit">지하철로 오시는 길</div>
              <dl className="item">
                <dt className="tit">2호선 선릉역</dt>
                <dd className="txt">1번 출구 앞 카페 팀홀튼 건물(대치빌딩 8층)</dd>
                {/* <div className="txt-wrap">
                  <div className="txt">1번 출구 앞 카페 팀홀튼 건물(대치빌딩 8층)</div>
                  <div className="txt">9번 출구 하나은행·유비알에프 방면으로 횡단보도 건넌 뒤 좌회전하면 골드제이의원(대치빌딩 8층)이 오른쪽에 있습니다.</div>
                </div> */}
              </dl>
              <dl className="item">
                <dt className="tit">분당선 선릉역</dt>
                <dd className="txt">9번 출구 하나은행·유비알에프 방면으로 횡단보도 건넌 뒤 좌회전하면 골드제이의원(대치빌딩 8층)이 오른쪽에 있습니다.</dd>
                {/* <div className="txt-wrap">
                  <div className="txt">1번 출구 앞 카페 팀홀튼 건물(대치빌딩 8층)</div>
                  <div className="txt">9번 출구 하나은행·유비알에프 방면으로 횡단보도 건넌 뒤 좌회전하면 골드제이의원(대치빌딩 8층)이 오른쪽에 있습니다.</div>
                </div> */}
              </dl>
            </div>
            <div className="item-list">
              <div className="item-tit">버스로  오시는 길</div>
              <dl className="item">
                <dt className="tit">정류장</dt>
                <div className="txt-wrap">
                  <div className="txt">선릉역 (도보 1분)</div>
                </div>
              </dl>
              <dl className="item">
                <dt className="tit">간선</dt>
                <div className="txt-wrap">
                  <div className="txt">146, 333, 341, 360, 740, 8416, N13, N61, N31 </div>
                </div>
              </dl>
              <dl className="item">
                <dt className="tit">지선</dt>
                <div className="txt-wrap">
                  <div className="txt">1100, 1700, 2000, 2000-1, 7007, 9303, g3202, 8001, 
                  M6450</div>
                </div>
              </dl>
              <dl className="item">
                <dt className="tit">정류장</dt>
                <div className="txt-wrap">
                  <div className="txt">진선여자중고등학교 (도보 5분)</div>
                </div>
              </dl>
              <dl className="item">
                <dt className="tit">간선</dt>
                <div className="txt-wrap">
                  <div className="txt">333, 472</div>
                </div>
              </dl>
              <dl className="item">
                <dt className="tit">지선</dt>
                <div className="txt-wrap">
                  <div className="txt">3426, 4312, 3414, 8641, 강남07</div>
                </div>
              </dl>
            </div>
          </div>
        </div>
        <div className="map-box">
          <div className="img-wrap">
            <div className={`img-box ${activeTab === 0 ? "active" : ""}`}>
              <Image src={"/images/sub/img-directions01.png"} alt="" width={710} height={496} />
            </div>
            <div className={`img-box ${activeTab === 1 ? "active" : ""}`}>
              <Image src={"/images/sub/img-directions02.png"} alt="" width={710} height={496} />
            </div>
          </div>
          <div className="tab-btn-wrap">
            <button className={`tab-btn ${activeTab === 0 ? "active" : ""}`} onClick={() => setActiveTab(0)}>병원내 주차타워 오시는 길</button>
            <button className={`tab-btn ${activeTab === 1 ? "active" : ""}`} onClick={() => setActiveTab(1)}>인근 유료 주차장 오시는 길</button>
          </div>
        </div>
      </div>
    
      {/* parking modal */}
      <ParkingModal />
    </>
  );
}
