"use client";
import styles from "@/components/layout/detail.module.css";
import Link from "next/link";
import Image from "next/image";
import SubmitButton from "@/components/form/SubmitButton";
import CancelButton from "@/components/form/CancelButton";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect, Suspense } from "react";
import { popupAPI } from "@/lib/api";

function PopupFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const seq = searchParams.get("seq");

  const fileInputRef = useRef(null);
  const fileMoInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    imgPc: null,
    imgMo: null,
    isActive: "1",
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
    url: "",
    sort: 1,
  });
  // 수정 시 기존 이미지 경로 보관용
  const [existingImages, setExistingImages] = useState({
    imgPc: null,
    imgMo: null,
  });

  // 수정 모드일 때 데이터 불러오기
  useEffect(() => {
    if (seq) {
      setLoading(true);
      const fetchPopup = async () => {
        try {
          const response = await popupAPI.getPopup(seq);
          const data = response.data.data;
          // console.log(data);

          setFormData({
            title: data.title || "",
            imgPc: null, // 파일 객체는 초기화
            imgMo: null,
            isActive: data && data.isActive === 1 ? "1" : "0",
            startDate: data.startDate ? data.startDate.split("T")[0] : "",
            endDate: data.endDate ? data.endDate.split("T")[0] : "",
            url: data.url || "",
            sort: data.sort || 1,
          });
          
          setExistingImages({
            imgPc: data.imgPc,
            imgMo: data.imgMo,
          });
        } catch (error) {
          console.error("팝업 데이터 로딩 실패:", error);
          alert("팝업 정보를 불러오는데 실패했습니다.");
          router.push("/popup");
        } finally {
          setLoading(false);
        }
      };
      fetchPopup();
    }
  }, [seq, router]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (checked ? "1" : "0") : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const inputName = e.target.name;
    if (file) {
      setFormData((prev) => ({
        ...prev,
        [inputName]: file,
      }));
    }
  };

  const handleFileSelect = (e, ref) => {
    e.preventDefault();
    e.stopPropagation();
    if (ref && ref.current) {
      ref.current.click();
    }
  };

  const removeFile = (fileType) => {
    setFormData((prev) => ({
      ...prev,
      [fileType]: null,
    }));

    if (fileType === "imgPc" && fileInputRef.current) {
      fileInputRef.current.value = "";
    } else if (fileType === "imgMo" && fileMoInputRef.current) {
      fileMoInputRef.current.value = "";
    }
  };

  const handleSubmit = async () => {
    try {
      if (!formData.title.trim()) {
        alert("제목을 입력해주세요.");
        return;
      }
      if (!formData.startDate) {
        alert("시작일을 입력해주세요.");
        return;
      }
      if (!formData.endDate) {
        alert("종료일을 입력해주세요.");
        return;
      }

      const submitData = new FormData();
      submitData.append("title", formData.title);
      submitData.append("content", ""); 
      submitData.append("startDate", formData.startDate);
      submitData.append("endDate", formData.endDate);
      submitData.append("isActive", formData.isActive === "1" ? "1" : "0");
      submitData.append("url", formData.url || "");
      submitData.append("sort", (parseInt(formData.sort) || 1).toString());

      // 새 파일이 있으면 추가
      if (formData.imgPc) {
        submitData.append("imgPc", formData.imgPc);
      }
      if (formData.imgMo) {
        submitData.append("imgMo", formData.imgMo);
      }

      // API 호출 (seq 유무에 따라 생성/수정 분기)
      let response;
      if (seq) {
        response = await popupAPI.updatePopup(seq, submitData);
      } else {
        response = await popupAPI.createPopup(submitData);
      }

      if (response.status === 200 || response.status === 201) {
        alert(response.data.message);
        router.push("/popup");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("오류 발생:", error);
      alert(error.response?.data?.message || error.message);
    }
  };

  if (loading) return <div>로딩 중...</div>;

  return (
    <div className="cont_box">
      <h3 className="title">팝업 설정</h3>
      <div className={styles.card}>
        <div className={styles.card_item}>
          <div className={styles.title_box}>
            <Link href="/popup" className={styles.prev_btn}>
              <p>
                <Image src="/page_left.png" alt="" width={24} height={24} />
              </p>
              <h4 className={styles.card_title}>{seq ? "수정" : "등록"}</h4>
            </Link>
            <div className={styles.util_box}>
              <div className={styles.write_btn_box}>
                <CancelButton
                  text="취소"
                  className="cancel"
                  onClick={() => router.back()}
                />
                <SubmitButton
                  text={seq ? "수정" : "등록"}
                  className="submit"
                  icon="/replay_btn.png"
                  onClick={handleSubmit}
                />
              </div>
            </div>
          </div>
          <div className="detail_main_box">
            {/* 제목 */}
            <div className="write_box">
              <div className="write_text" style={{ width: "100%" }}>
                <input
                  type="text"
                  placeholder="제목을 입력하세요."
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* 사용여부 */}
            <div className="write_box">
              <div className="write_title">
                <span><Image src="/eyes.png" alt="사용여부" width={24} height={24} /></span>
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

            {/* 사용기간 */}
            <div className="write_box">
              <div className="write_title">
                <span><Image src="/calendar.png" alt="사용기간" width={24} height={24} /></span>
                <p className="f_500">사용기간</p>
              </div>
              <div className="write_text">
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    style={{ maxWidth: "150px" }}
                  />
                  <span style={{ color: "#6d6b77" }}>~</span>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    style={{ maxWidth: "150px" }}
                  />
                </div>
              </div>
            </div>

            {/* PC 이미지 */}
            <div className="write_box">
              <div className="write_title">
                <span><Image src="/file.svg" alt="파일" width={24} height={24} /></span>
                <p className="f_500">팝업(PC)</p>
              </div>
              <div className="write_text">
                <div className="input_file_box">
                  <label htmlFor="imgPc" onClick={(e) => handleFileSelect(e, fileInputRef)}>
                    파일선택
                  </label>
                  <input
                    ref={fileInputRef}
                    id="imgPc"
                    type="file"
                    name="imgPc"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <span className="selected-file-display">
                    {formData.imgPc ? (
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span>{formData.imgPc.name}</span>
                        <button type="button" onClick={() => removeFile("imgPc")} style={{ color: "#ff4444", border: "none", background: "none", cursor: "pointer" }}>삭제</button>
                      </div>
                    ) : existingImages.imgPc ? (
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{color: "#666"}}>{existingImages.imgPc.split('/').pop()}</span>
                      </div>
                    ) : (
                      "선택된 파일이 없습니다."
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* 모바일 이미지 */}
            <div className="write_box">
              <div className="write_title">
                <span><Image src="/file.svg" alt="파일" width={24} height={24} /></span>
                <p className="f_500">팝업(MO)</p>
              </div>
              <div className="write_text">
                <div className="input_file_box">
                  <label htmlFor="imgMo" onClick={(e) => handleFileSelect(e, fileMoInputRef)}>
                    파일선택
                  </label>
                  <input
                    ref={fileMoInputRef}
                    id="imgMo"
                    type="file"
                    name="imgMo"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <span className="selected-file-display">
                    {formData.imgMo ? (
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span>{formData.imgMo.name}</span>
                        <button type="button" onClick={() => removeFile("imgMo")} style={{ color: "#ff4444", border: "none", background: "none", cursor: "pointer" }}>삭제</button>
                      </div>
                    ) : existingImages.imgMo ? (
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{color: "#666"}}>{existingImages.imgMo.split('/').pop()}</span>
                      </div>
                    ) : (
                      "선택된 파일이 없습니다."
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* URL */}
            <div className="write_box">
              <div className="write_title">
                <span><Image src="/link.png" alt="URL" width={24} height={24} /></span>
                <p className="f_500">URL</p>
              </div>
              <div className="write_text">
                <input
                  type="text"
                  placeholder="URL을 입력하세요."
                  name="url"
                  value={formData.url}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* 순서 */}
            <div className="write_box">
              <div className="write_title">
                <span><Image src="/popup.png" alt="순서" width={24} height={24} /></span>
                <p className="f_500">순서(내림차순)</p>
              </div>
              <div className="write_text">
                <input
                  type="number"
                  placeholder="순서를 입력하세요."
                  name="sort"
                  value={formData.sort}
                  onChange={handleInputChange}
                  min="1"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default function PopupFormPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PopupFormContent />
    </Suspense>
  );
}
