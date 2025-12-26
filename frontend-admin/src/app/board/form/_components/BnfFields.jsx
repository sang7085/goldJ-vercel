import Image from "next/image";
import { CATEGORY_LABELS } from "@/lib/constants/boardConstants";

export default function BnfFields({ 
  formData,
  handleInputChange,
  handleBnfBeforeChange,
  handleBnfAfterChange,
  removeBnfBefore,
  removeBnfAfter,
  bnfBeforeFileInputRef,
  bnfAfterFileInputRef,
  existingBnfBefore,
  existingBnfAfter,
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
              <label htmlFor="bnfBefore">파일선택</label>
              <input
                ref={bnfBeforeFileInputRef}
                id="bnfBefore"
                type="file"
                name="bnfBefore"
                accept="image/*"
                onChange={handleBnfBeforeChange}
                style={{ display: "none" }}
              />
              <span className="file_name_1">
                {formData.bnfBefore
                  ? // 새로 선택한 파일: 파일 이름 + 삭제 버튼
                    (
                      <>
                        {formData.bnfBefore.name}
                        <button
                          type="button"
                          onClick={removeBnfBefore}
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
                  : // 기존 이미지가 있을 때: 파일명만 노출
                  existingBnfBefore
                  ? decodeURIComponent(
                      existingBnfBefore.split("/").pop() || existingBnfBefore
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
              <label htmlFor="bnfAfter">파일선택</label>
              <input
                ref={bnfAfterFileInputRef}
                id="bnfAfter"
                type="file"
                name="bnfAfter"
                accept="image/*"
                onChange={handleBnfAfterChange}
                style={{ display: "none" }}
              />
              <span className="file_name_1">
                {formData.bnfAfter
                  ? // 새로 선택한 파일: 파일 이름 + 삭제 버튼
                    (
                      <>
                        {formData.bnfAfter.name}
                        <button
                          type="button"
                          onClick={removeBnfAfter}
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
                  : // 기존 이미지가 있을 때: 파일명만 노출
                  existingBnfAfter
                  ? decodeURIComponent(
                      existingBnfAfter.split("/").pop() || existingBnfAfter
                    )
                  : "선택된 파일이 없습니다."}
              </span>
            </div>
          </div>
        </div>
    </>
  );
}


