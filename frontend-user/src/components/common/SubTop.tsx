'use client';

import "./SubTop.scss";
import { usePathname, useRouter } from "next/navigation";
import { getSubTopData } from "@/lib/utils/getSubTopData";
import { getSubTopButton, type SubTopItem } from "@/lib/utils/getSubTopButton";
import { useDevice } from '@/hooks/useDevice';
import { useTranslations } from "next-intl";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { set } from "zod";

export default function SubTop() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common");

  const data = getSubTopData(pathname);
  const list: SubTopItem[] = getSubTopButton(pathname);
  const isDevice = useDevice();

  const bgImage = isDevice === "mobile" ? data?.imgMob : data?.img;

  // /ko/ 제거한 경로
  const cleanPath = pathname.replace(/^\/[a-z]{2}\//, "/");

  // list.url 도 / 제거 통일
  const activeItem = list.find((item) => {
    const cleanItemUrl = item.url.startsWith("/") ? item.url : `/${item.url}`;
    return cleanItemUrl === cleanPath;
  });

  // console.log("▶ pathname:", pathname);
  // console.log("▶ cleanPath:", cleanPath);
  // console.log("▶ list:", list);
  // console.log("▶ activeItem:", activeItem);
  const toggleBtn = () => {
    if(!isOpen) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }

  return (
    // <div className="sub-top">
    <div className={`sub-top ${data?.size}`} style={{ backgroundImage: `url(${bgImage})` }}>
      {/* <div className="img-box">
        <Image className="img-pc" src={`${bgImage}`} alt="" width={1920} height={1080} sizes="100vw" />
        <Image className="img-mob" src={`${bgImage}`} alt="" width={767} height={56} sizes="100vw" />
      </div> */}
      <div className={`content ${data?.center ? "center" : ""}`}>
        {/* title */}
        <div className={`tit-wrap ${data?.white ? "white" : ""}`}>
          <div className="tit">{data?.title}</div>
          <div className="sub-tit">{data?.subTitle}</div>

          <div className="txt">
            {data?.desc?.split("\n").map((line: string, i: number) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        <div className="btn-wrap">

          {/* Active Button */}
          <button className={`active-list ${isOpen ? "active" : ""}`} onClick={toggleBtn}>
            {activeItem ? (
              activeItem.depth2Id
                ? t(`Header.menu.${activeItem.menuId}.${activeItem.depth2Id}.${activeItem.id}`)
                : t(`Header.menu.${activeItem.menuId}.${activeItem.id}`)
            ) : ""}
          </button>

          {/* Dropdown */}
          <div className={`list-wrap ${isOpen ? "active" : ""}`}>
            {list.map((item) => {
              const cleanItemUrl = item.url.startsWith("/") ? item.url : `/${item.url}`;
              return (
                <Link
                  key={item.url}
                  href={item.url}
                  className={`btn-item`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.depth2Id
                    ? t(`Header.menu.${item.menuId}.${item.depth2Id}.${item.id}`)
                    : t(`Header.menu.${item.menuId}.${item.id}`)}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
