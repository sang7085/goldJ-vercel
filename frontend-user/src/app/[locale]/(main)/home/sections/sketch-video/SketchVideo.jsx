"use client";
import Image from "next/image";
import "./sketchVideoSec.scss"

export default function SketchVideoSection() {
  return (
    <section className="sketch-video-sec">
      <div className="sticky-wrap">
        <div className="video-wrap">
          <Image className="pc-on" src="/videos/sketch-video.jpg" alt="" fill />
          <Image className="mob-on" src="/videos/sketch-video-mob.jpg" alt="" fill />
        </div>
        <div className="slogan">
          <div className="tit">Gold & Primium</div>
          <p className="txt">자연스럽고 오래가는 변화, 섬세한 손길에서 시작됩니다.</p>
        </div>
      </div>
    </section>
  );
}
