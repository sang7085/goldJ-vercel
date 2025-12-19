import Image from "next/image";
import { useRef } from "react";
import styles from "./LandingFields.module.css";

export default function LandingFields({ 
  formData, 
  handleInputChange,
  handleThumbnailChange,
  removeNewThumbnail,
  fileInputRef,
  existingThumbnail,
  landingImageFileInputRef,
  handleLandingImageChange,
  removeNewLandingImage,
  existingLandingImage,
}) {
  // 썸네일과 랜딩 이미지가 다른 ref를 사용해야 하므로 별도 ref 생성
  const thumbnailFileInputRef = fileInputRef || useRef(null);
  const landingImageFileInputRefInternal = landingImageFileInputRef || useRef(null);
  return (
    <>
      {/* 1번 줄: 폼 사용여부 | utm_source */}
      <div className={styles.landingFieldsRow}>
        <div>
          <div className="write_box">
            <div className="write_title">
              <span>
                <Image src="/table.png" alt="폼 사용여부" width={24} height={24} />
              </span>
              <p className="f_500">폼 사용여부</p>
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
                  {formData.etc1 === "1" ? "사용" : "미사용"}
                </label>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="write_box">
            <div className="write_title _2">
              <span>
                <Image src="/circle.svg" alt="" width={24} height={24} />
              </span>
              <p className="f_500">utm_source (유입 채널)</p>
            </div>
            <div className="write_text">
              <input
                type="text"
                name="etc3"
                placeholder=""
                value={formData.etc3}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2번 줄: 분류 | utm_medium */}
      <div className={styles.landingFieldsRow}>
        <div>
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
              <p className="f_500">분류</p>
            </div>
            <div className="write_text">
              <input type="text" name="cate" placeholder="" 
              value={formData.cate} onChange={handleInputChange} />
            </div>
          </div>
        </div>
        <div>
          <div className="write_box">
            <div className="write_title _2">
              <span>
                <Image src="/circle.svg" alt="" width={24} height={24} />
              </span>
              <p className="f_500">utm_medium (유입 매체)</p>
            </div>
            <div className="write_text">
              <input
                type="text"
                name="etc4"
                placeholder=""
                value={formData.etc4 || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3번 줄: 썸네일 | utm_campaign */}
      <div className={styles.landingFieldsRow}>
        <div>
          <div className="write_box">
            <div className="write_title">
              <span>
                <Image src="/file.svg" alt="파일" width={24} height={24} />
              </span>
              <p className="f_500">썸네일</p>
            </div>
            <div className="write_text">
              <div className="input_file_box">
                <label htmlFor="thumbnail" style={{ cursor: "pointer" }}>파일선택</label>
                <input
                  ref={thumbnailFileInputRef}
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
        </div>
        <div>
          <div className="write_box">
            <div className="write_title _wide">
              <span>
                <Image src="/circle.svg" alt="" width={24} height={24} />
              </span>
              <p className="f_500">utm_campaign (서비스명, 상품명)</p>
            </div>
            <div className="write_text">
              <input
                type="text"
                name="etc5"
                placeholder=""
                value={formData.etc5 || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4번 줄: 랜딩 이미지 | utm_content */}
      <div className={styles.landingFieldsRow}>
        <div>
          <div className="write_box">
            <div className="write_title">
              <span>
                <Image src="/file.svg" alt="파일" width={24} height={24} />
              </span>
              <p className="f_500">랜딩 이미지</p>
            </div>
            <div className="write_text">
              <div className="input_file_box">
                <label htmlFor="landingImage" style={{ cursor: "pointer" }}>파일선택</label>
                <input
                  ref={landingImageFileInputRefInternal}
                  id="landingImage"
                  type="file"
                  name="landingImage"
                  accept="image/*"
                  onChange={handleLandingImageChange}
                  style={{ display: "none" }}
                />
                <span className="file_name_1">
                  {formData.landingImage
                    ? // 새로 선택한 파일: 파일 이름 + 삭제 버튼
                      (
                        <>
                          {formData.landingImage.name}
                          <button
                            type="button"
                            onClick={removeNewLandingImage}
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
                    : // 기존 랜딩 이미지가 있을 때: 파일명만 노출
                    existingLandingImage
                    ? decodeURIComponent(
                        existingLandingImage.split("/").pop() || existingLandingImage
                      )
                    : "선택된 파일이 없습니다."}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="write_box">
            <div className="write_title _2">
              <span>
                <Image src="/circle.svg" alt="" width={24} height={24} />
              </span>
              <p className="f_500">utm_content (소재)</p>
            </div>
            <div className="write_text">
              <input
                type="text"
                name="etc6"
                placeholder=""
                value={formData.etc6 || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5번 줄: 여백설정 | utm_term */}
      <div className={styles.landingFieldsRow}>
        <div>
          <div className="write_box">
            <div className="write_title _2">
              <span>
                <Image
                  src="/circle.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </span>
              <p className="f_500">여백설정<br/>(기본값: 0)은 좌우 여백 없이 꽉찬 화면으로 노출됩니다.</p>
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
        </div>
        <div>
          <div className="write_box">
            <div className="write_title _2">
              <span>
                <Image src="/circle.svg" alt="" width={24} height={24} />
              </span>
              <p className="f_500">utm_term (타겟 검색어)</p>
            </div>
            <div className="write_text">
              <input
                type="text"
                name="etc7"
                placeholder=""
                value={formData.etc7 || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
