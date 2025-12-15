import Image from "next/image";
import { CATEGORY_LABELS } from "@/lib/constants/boardConstants";

export default function ReviewFields({ formData, handleInputChange }) {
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
            {Object.entries(CATEGORY_LABELS.REVIEW).map(([key, label]) => (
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
              src="/person.png"
              alt="이름"
              width={24}
              height={24}
            />
          </span>
          <p className="f_500">이름</p>
        </div>
        <div className="write_text">
          <input
            type="text"
            name="etc1"
            placeholder=""
            value={formData.etc1}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div className="write_box">
        <div className="write_title">
          <span>
            <Image
              src="/age.png"
              alt="나이"
              width={24}
              height={24}
            />
          </span>
          <p className="f_500">나이</p>
        </div>
        <div className="write_text">
          <input
            type="text"
            name="etc2"
            placeholder=""
            value={formData.etc2}
            onChange={handleInputChange}
          />
        </div>
      </div>
    </>
  );
}


