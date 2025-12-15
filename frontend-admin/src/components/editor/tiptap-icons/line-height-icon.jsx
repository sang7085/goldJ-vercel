import * as React from "react";

export const LineHeightIcon = React.memo(({ className, ...props }) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* 굵은 대문자 T - BoldIcon과 비슷한 스타일 */}
      <path
        d="M6 4C5.44772 4 5 4.44772 5 5C5 5.55228 5.44772 6 6 6H11V19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19V6H18C18.5523 6 19 5.55228 19 5C19 4.44772 18.5523 4 18 4H6Z"
        fill="currentColor"
      />
      {/* 우측 세로 줄간격 화살표 */}
      <path
        d="M19 6L17 8H18.25V16H17L19 18L21 16H19.75V8H21L19 6Z"
        fill="currentColor"
      />
    </svg>
  );
});

LineHeightIcon.displayName = "LineHeightIcon";


