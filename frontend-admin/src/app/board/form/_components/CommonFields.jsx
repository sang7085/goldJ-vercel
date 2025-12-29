import Image from "next/image";
import dayjs from "dayjs";

export default function CommonFields({
  code,
  formData,
  handleInputChange,
  handleThumbnailChange,
  removeNewThumbnail,
  fileInputRef,
  existingThumbnail,
}) {
  return (
    <>
      {/* 제목 */}
      <div className="write_box">
        <div className="write_text" style={{ width: "100%" }}>
          <input
            type="text"
            placeholder="제목을 입력하세요."
            name="title"
            id="title"
            value={formData.title}
            onChange={handleInputChange}
          />
        </div>
      </div>

      {/* 사용여부 */}
      <div className="write_box">
        <div className="write_title">
          <span>
            <Image src="/eyes.png" alt="사용여부" width={24} height={24} />
          </span>
          <p className="f_500">사용여부</p>
        </div>
        <div className="write_text">
          <div className="checkbox_style">
            <input
              type="checkbox"
              name="isActive"
              id="isActive"
              checked={formData.isActive === "1"}
              onChange={handleInputChange}
            />
            <label htmlFor="isActive">
              {formData.isActive === "1" ? "사용" : "미사용"}
            </label>
          </div>
        </div>
      </div>

      {/* 메인페이지 노출 (PROMO만) */}
      {code === 'PROMO' && (
        <div className="write_box">
          <div className="write_title">
            <span>
              <Image src="/eyes.png" alt="메인페이지 노출" width={24} height={24} />
            </span>
            <p className="f_500">메인 노출</p>
          </div>
          <div className="write_text">
            <div className="checkbox_style">
              <input
                type="checkbox"
                name="etc1"
                id="etc1"
                checked={formData.etc1 === "1"}
                onChange={handleInputChange}
              />
              <label htmlFor="etc1">
                {formData.etc1 === "1" ? "노출" : "미노출"}
              </label>
            </div>
          </div>
        </div>
      )}
      
      {/* 썸네일 */}
      {(code === 'PROMO') && (
        <div className="write_box">
          <div className="write_title">
            <span>
              <Image src="/file.svg" alt="파일" width={24} height={24} />
            </span>
            <p className="f_500">썸네일</p>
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
      )}
        <div className="write_box">
          <div className="write_title">
            <span>
              <Image
                src="/team.png"
                alt="작성자"
                width={24}
                height={24}
              />
            </span>
            <p className="f_500">작성자</p>
          </div>
          <div className="write_text">
            <input
              className="text"
              type="text"
              name="writer"
              id="writer"
              value={formData.writer}
              onChange={handleInputChange}
            />
          </div>
        </div>
        <div className="write_box">
          <div className="write_title">
            <span>
              <Image
                src="/time.png"
                alt="작성일"
                width={24}
                height={24}
              />
            </span>
            <p className="f_500">작성일</p>
          </div>
          <div className="write_text">
            <input
              className="date"
              type="date"
              name="etc10"
              id="etc10"
              value={formData.etc10 || dayjs().format('YYYY-MM-DD')}
              onChange={handleInputChange}
            />
          </div>
        </div>
    </>
  );
}


