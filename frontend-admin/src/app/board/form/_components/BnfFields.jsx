import Image from "next/image";
import { CATEGORY_LABELS } from "@/lib/constants/boardConstants";

export default function BnfFields({ 
  formData,
  handleInputChange,
  handleThumbnailChange,
  removeNewThumbnail,
  fileInputRef,
  existingThumbnail,
}) {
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
            {Object.entries(CATEGORY_LABELS.BNF).map(([key, label]) => (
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
              <Image src="/file.svg" alt="파일" width={24} height={24} />
            </span>
            <p className="f_500">Before</p>
          </div>
          <div className="write_text">
            <div className="input_file_box">
              <label htmlFor="thumbnail">파일선택</label>
              <input
                ref={fileInputRef}
                id="thumbnail"
                type="file"
                name="thumbnail"
                accept="image/*"
                onChange={handleThumbnailChange}
                style={{ display: "none" }}
              />
              <span className="file_name_1">
                {formData.thumbnail
                  ? // 새로 선택한 파일: 파일 이름 + 삭제 버튼
                    (
                      <>
                        {formData.thumbnail.name}
                        <button
                          type="button"
                          onClick={removeNewThumbnail}
                          style={{
                            marginLeft: "8px",
                            background: "none",
                            border: "none",
                            color: "#ff4444",
                            cursor: "pointer",
                            fontSize: "12px",
                          }}
                        >
                          삭제
                        </button>
                      </>
                    )
                  : // 기존 썸네일이 있을 때: 파일명만 노출
                  existingThumbnail
                  ? decodeURIComponent(
                      existingThumbnail.split("/").pop() || existingThumbnail
                    )
                  : "선택된 파일이 없습니다."}
              </span>
            </div>
          </div>
        </div>

        <div className="write_box">
          <div className="write_title">
            <span>
              <Image src="/file.svg" alt="파일" width={24} height={24} />
            </span>
            <p className="f_500">After</p>
          </div>
          <div className="write_text">
            <div className="input_file_box">
              <label htmlFor="thumbnail">파일선택</label>
              <input
                ref={fileInputRef}
                id="thumbnail"
                type="file"
                name="thumbnail"
                accept="image/*"
                onChange={handleThumbnailChange}
                style={{ display: "none" }}
              />
              <span className="file_name_1">
                {formData.thumbnail
                  ? // 새로 선택한 파일: 파일 이름 + 삭제 버튼
                    (
                      <>
                        {formData.thumbnail.name}
                        <button
                          type="button"
                          onClick={removeNewThumbnail}
                          style={{
                            marginLeft: "8px",
                            background: "none",
                            border: "none",
                            color: "#ff4444",
                            cursor: "pointer",
                            fontSize: "12px",
                          }}
                        >
                          삭제
                        </button>
                      </>
                    )
                  : // 기존 썸네일이 있을 때: 파일명만 노출
                  existingThumbnail
                  ? decodeURIComponent(
                      existingThumbnail.split("/").pop() || existingThumbnail
                    )
                  : "선택된 파일이 없습니다."}
              </span>
            </div>
          </div>
        </div>
    </>
  );
}


