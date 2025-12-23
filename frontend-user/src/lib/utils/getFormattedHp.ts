/**
 * 전화번호 포맷팅 유틸 함수
 * 입력 시 하이픈을 자동으로 추가합니다
 * 
 * @param value - 포맷팅할 전화번호 문자열
 * @returns 하이픈이 추가된 전화번호 문자열
 * 
 * @example
 * getFormattedHp('01012345678') // '010-1234-5678'
 * getFormattedHp('0101234') // '010-1234'
 * getFormattedHp('010') // '010'
 */
export function getFormattedHp(value: string): string {
  // 숫자가 아닌 문자 제거
  let input = value.replace(/[^0-9]/g, '');

  // 최대 11자리까지만 허용
  if (input.length > 11) {
    input = input.substring(0, 11);
  }

  // 하이픈 자동 추가
  if (input.length > 3 && input.length <= 7) {
    input = input.substring(0, 3) + '-' + input.substring(3);
  } else if (input.length > 7) {
    input = input.substring(0, 3) + '-' + input.substring(3, 7) + '-' + input.substring(7);
  }

  return input;
}

