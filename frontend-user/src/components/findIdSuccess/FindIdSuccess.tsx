'use client';

import { useEffect, useState } from 'react';
import './FindIdSuccess.scss';
import Image from 'next/image';

export default function FindIdContent({ setStep }: { setStep: (s: any) => void }) {

  return (
    <div className="find-id-success">
      <div className="box-content">
        <span>아이디</span>
      </div>
    </div>
  );
}
