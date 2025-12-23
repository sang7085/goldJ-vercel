import Image from "next/image";
import { CATEGORY_LABELS, MEDIA_TYPE } from "@/lib/constants/boardConstants";

export default function NewsFields({ formData, handleInputChange }) {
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
            {Object.entries(CATEGORY_LABELS.NEWS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* {formData.cate === "media" && (
        <>
          <div className="write_box">
            <div className="write_title">
              <span>
                <Image
                  src="/notice.png"
                  alt="언론사"
                  width={24}
                  height={24}
                />
              </span>
              <p className="f_500">언론사</p>
            </div>
            <div className="write_text">
              <select
                name="etc1"
                id="etc1"
                value={formData.etc1}
                onChange={handleInputChange}
              >
                <option value="">전체</option>
                {Object.entries(MEDIA_TYPE).map(([key, label]) => (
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
                <Image src="/link.png" alt="URL" width={24} height={24} />
              </span>
              <p className="f_500">URL</p>
            </div>
            <div className="write_text">
              <input
                type="text"
                name="etc2"
                placeholder="외부링크 URL을 입력하세요."
                value={formData.etc2}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </>
      )} */}
    </>
  );
}


