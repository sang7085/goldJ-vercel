import Image from "next/image";
import { CATEGORY_LABELS } from "@/lib/constants/boardConstants";

export default function YoutubeFields({ formData, handleInputChange }) {
  return (
    <>
      <div className="write_box">
        <div className="write_title">
          <span>
            <Image
              src="/categroy.png"
              alt="카테고리"
              width={24}
              height={24}
            />
          </span>
          <p className="f_500">카테고리</p>
        </div>
        <div className="write_text">
          <select
            name="cate"
            id="cate"
            value={formData.cate}
            onChange={handleInputChange}
          >
            {Object.entries(CATEGORY_LABELS.YOUTUBE).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="write_box">
        <div className="write_title">
          <span>
            <Image
              src="/link.png"
              alt="유튜브 URL"
              width={24}
              height={24}
            />
          </span>
          <p className="f_500" id="youtube_label">
            유튜브 URL
          </p>
        </div>
        <div className="write_text input-with-icon">
          <input
            className="name"
            type="text"
            name="etc1"
            id="url"
            value={formData.etc1}
            onChange={handleInputChange}
          />
          <div className="tooltip-container">
            <svg
              className="info-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path>
            </svg>
            <div className="tooltip-content">
              <p className="tooltip-text">
                YouTube URL의 &#39;watch?v=&#39; 뒤에 있는
                <br />
                <b>고유 코드만</b> 복사하여 붙여넣어주세요.
              </p>
              <Image
                src="/youtubeDescription.png"
                alt="YouTube URL 예시"
                width={300}
                height={200}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="write_box">
        <div className="write_title">
          <span>
            <Image
              src="/right_arrow.svg"
              alt="태그"
              width={24}
              height={24}
            />
          </span>
          <p className="f_500">태그</p>
        </div>
        <div className="write_text">
          <input
            type="text"
            name="etc2"
            placeholder="#노안백내장#안과#안구건조증"
            value={formData.etc2}
            onChange={handleInputChange}
          />
        </div>
      </div>
    </>
  );
}


