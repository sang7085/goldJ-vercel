'use client';

import './page.scss';
import Image from 'next/image';
import { useState } from 'react';

import {
  Accordion,
  AccordionItem as AccordionItemRoot,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

export type AccordionItemData = {
  num: string;
  title: string;
  txt: React.ReactNode;
};

export interface AccordionSectionData {
  title?: string;
  titleKo?: string;
  subTitEn?: string;
  subTitKo?: string;
  image?: string;
  images?: string[];
  tabs?: string[];
  items?: AccordionItemData[];
  tabList?: { items: AccordionItemData[] }[];
}

export interface SubAccordionSectionProps {
  data: AccordionSectionData;
}

export default function SubAccordionSection({ data }: SubAccordionSectionProps) {
  const {
    title,
    titleKo,
    image,
    images = [],
    tabs = [],
    items = [],
    tabList = [],
    subTitEn,
    subTitKo,
  } = data;

  const [activeTab, setActiveTab] = useState(0);

  // 탭 여부
  const hasTabs = tabList.length > 1 && tabs.length > 1;

  // 현재 아코디언 그룹
  const currentItems =
    hasTabs ? tabList[activeTab]?.items ?? [] : items;

  return (
    <>
      <div className="left-box box-area">

        {subTitEn && <div className="sub-tit en">{subTitEn}</div>}
        {subTitKo && <div className="sub-tit">{subTitKo}</div>}
        {title && <div className="tit">{title}</div>}
        {titleKo && <div className="tit ko">{titleKo}</div>}

        {hasTabs && (
          <div className={`tab-btn-wrap ${tabs.length < 3 ? 'center' : ''}`}>
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`tab-list ${activeTab === index ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        <div className="tab-list-wrap">
          <div className="tab-list">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-1"
              className="accordion-wrap"
            >
              {currentItems.map((item, i) => (
                <AccordionItemRoot
                  key={i}
                  value={`item-${i + 1}`}
                  className="acco-list"
                >
                  <AccordionTrigger className="acco-tit">
                    <span className="num">{item.num}</span>
                    <span>{item.title}</span>
                  </AccordionTrigger>
                  <AccordionContent className="acco-info">
                    {item.txt}
                  </AccordionContent>
                </AccordionItemRoot>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      <div className={`right-box box-area ${hasTabs ? 'tab-margin' : ''}`}>
        {hasTabs && images.length > 0 ? (
          images.map((img, i) => (
            <div
              key={i}
              className={`img-box ${activeTab === i ? 'active' : ''}`}
            >
              <Image src={img} alt="" width={710} height={675} quality={90} />
            </div>
          ))
        ) : (
          <div className="img-box active">
            {image && <Image src={image} alt="" width={710} height={675} quality={90} />}
          </div>
        )}
      </div>
    </>
  );
}
