'use client';

import Image from 'next/image';
import { ReactNode } from 'react';

import {
  Accordion,
  AccordionItem as AccordionItemRoot,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

export type AccordionItemData = {
  num: string;
  title: string;
  text: ReactNode;
};

export interface AccordionSectionData {
  title: string;
  image: string;
  items: AccordionItemData[];
}

export interface SubAccordionSectionProps {
  data: AccordionSectionData;
}

export default function SubAccordionSection({ data }: SubAccordionSectionProps) {
  const { title, image, items } = data;

  return (
    <>
      <div className="left-box box-area">
        <div className="tit">{title}</div>

        <Accordion type="single" collapsible defaultValue="item-1" className="accordion-wrap">
          {items.map((item, i) => (
            <AccordionItemRoot key={i} value={`item-${i + 1}`} className="acco-list">
              <AccordionTrigger className="acco-tit">
                <span className="num">{item.num}</span>
                {item.title}
              </AccordionTrigger>

              <AccordionContent className="acco-info">
                {item.text}
              </AccordionContent>
            </AccordionItemRoot>
          ))}
        </Accordion>
      </div>

      <div className="right-box box-area">
        <div className="img-box">
          <Image src={image} alt="" width={710} height={675} />
        </div>
      </div>
    </>
  );
}
