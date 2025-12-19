'use client';

import { useEffect } from 'react';

export default function ConsoleLogo() {
  useEffect(() => {
    // 옵션 1: 이미지 로고
    // console.log(
    //   '%c ',
    //   `
    //     font-size: 1px;
    //     padding: 80px 200px;
    //     background-image: url('/WACUS.png');
    //     background-size: contain;
    //     background-repeat: no-repeat;
    //     background-position: center;
    //   `
    // );

    // 옵션 2: 컬러풀한 텍스트 로고
    // console.log(
    //   '%c WACUS %c KOREA',
    //   'font-size: 40px; font-weight: bold; color: #4285F4; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);',
    //   'font-size: 40px; font-weight: bold; color: #03CF5D; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);'
    // );

    // 옵션 3: ASCII 아트 (컬러)
    console.log(
      '%c' +
        '██     ██  █████  ██████  ██    ██ ███████\n' +
        '██     ██ ██   ██ ██      ██    ██ ██     \n' +
        '██  █  ██ ███████ ██      ██    ██ ███████\n' +
        '██ ███ ██ ██   ██ ██      ██    ██      ██\n' +
        ' ███ ███  ██   ██ ██████   ██████  ███████',
      'color: #7300FF; font-weight: bold; font-size: 12px; line-height: 1.5;'
    );

    // 클릭 가능한 링크 (스타일 없이)
    console.log('%c🌐 Website:', 'font-size: 14px; color: #666;');
    console.log('   → https://wacuskorea.com'); // 자동으로 클릭 가능한 링크!

    // console.log(
    //   '%c👋 개발자 도구를 열어주셔서 감사합니다!',
    //   'font-size: 12px; color: #999; font-style: italic;'
    // );
  }, []);

  return null;
}

