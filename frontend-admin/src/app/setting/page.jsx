"use client";

import { useState, useEffect, useRef } from "react";
import { settingAPI, uploadAPI } from "@/lib/api";
import Image from "next/image";
import "./setting.css";

export default function SettingPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    url: "",
    description: "",
    keywords: "",
    representative: "",
    email: "",
    addr: "",
    hp: "",
    sanum: "",
    fax: "",
    copyright: "",
  });

  // 로고 파일 업로드용 상태
  const fileInputRef = useRef(null);
  const [logo, setLogo] = useState(null);
  const [existingLogo, setExistingLogo] = useState(""); 
  const [logoPreview, setLogoPreview] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNumericInput = (e) => {
    const { name, value } = e.target;
    // 숫자만 입력 가능하도록 필터링
    const numericValue = value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({
      ...prev,
      [name]: numericValue,
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setLogo(file);
      const nextUrl = URL.createObjectURL(file);
      setLogoPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextUrl;
      });
    }
  };

  const removeNewLogo = () => {
    setLogo(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setLogoPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return "";
    });
  };

  // 컴포넌트 언마운트 시 미리보기 URL 정리
  useEffect(() => {
    return () => {
      if (logoPreview) URL.revokeObjectURL(logoPreview);
    };
  }, [logoPreview]);

  const fetchSetting = async () => {
    try {
      const result = await settingAPI.getSetting();
      const data = result.data.data;
      // console.log(data);
      if (data) {
        setFormData((prev) => ({
          ...prev,
          ...data,
        }));
        if (data.logo) {
          setExistingLogo(data.logo);
          setLogoPreview(data.logo);
        }
      }
    } catch (error) {
      console.error("설정 조회 실패:", error);
    }
  };

  useEffect(() => {
    fetchSetting();
  }, []);

  const handleSave = async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      // 1) 로고가 있으면 먼저 업로드해서 URL 확보
      let logoUrl = existingLogo;
      if (logo) {
        const response = await uploadAPI.uploadImage(logo);
        const data = response.data || {};
        const nested = data.data || {};
        logoUrl =
          data.imageUrl ||
          data.url ||
          nested.imageUrl ||
          nested.url ||
          logoUrl;
      }

      // 2) 설정 저장 시 logo 필드 함께 전송
      const payload = {
        ...formData,
        logo: logoUrl || undefined,
      };

      const result = await settingAPI.upsertSetting(payload);

      alert(result.data.message || "저장되었습니다.");
      // setSuccess(true);
      // 3초 후 성공 메시지 숨김
      // setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("설정 저장 실패:", error);
      alert(error.response.data.message);
      // setError("설정 저장에 실패했습니다. 다시 시도해주세요.");
      // setTimeout(() => setError(null), 5000);
    } finally {
      setLoading(false);
    }
  };

  const loadSettings = () => {
    try {
      const saved = localStorage.getItem("admin-settings");
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData((prev) => ({ ...prev, ...parsed }));
      }
    } catch (error) {
      console.error("설정 로드 실패:", error);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <div className="cont_box setting-page">
      <h3 className="title">기본 환경 설정</h3>
      <div className="setting-card">
        <div className="setting-card-header">
          <div className="left">
            <p>
              <Image
                src="/page_left.png"
                alt="이전 페이지"
                width={24}
                height={24}
              />
            </p>
            <h4>기본설정</h4>
          </div>
          <div className="right">
            <button
              type="button"
              className="submit_btn"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "저장 중..." : "저장"}
            </button>
          </div>
        </div>

        {success && (
          <div className="setting-alert success">
            설정이 성공적으로 저장되었습니다.
          </div>
        )}
        {error && <div className="setting-alert error">{error}</div>}

        <div className="setting-main">
          <div className="setting-row two-col">
            <div className="label">홈페이지 제목</div>
            <div className="field-group">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
              />
            </div>
            <div className="label">홈페이지 주소</div>
            <div className="field-group">
              <input
                type="text"
                name="url"
                value={formData.url}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="setting-row full">
            <div className="label">홈페이지 설명</div>
            <div className="field-group">
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="setting-row full">
            <div className="label">홈페이지 키워드</div>
            <div className="field-group">
              <input
                type="text"
                name="keywords"
                value={formData.keywords}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* 로고 파일 첨부 */}
          <div className="setting-row full">
            <div className="label">로고</div>

            <div className="field-group logo-field">
              <div className="input_file_box">
                <label htmlFor="logo">파일선택</label>
                <input
                  ref={fileInputRef}
                  id="logo"
                  type="file"
                  name="logo"
                  accept="image/*"
                  onChange={handleLogoChange}
                  style={{ display: "none" }}
                />
                {logoPreview || existingLogo ? (
                  <div className="logo-preview">
                    <Image
                      src={logoPreview || existingLogo}
                      alt="로고 미리보기"
                      width={64}
                      height={64}
                    />
                  </div>
                ) : null}
                <span className="file_name_1">
                  {logo ? (
                    <>
                      {logo.name}
                      <button
                        type="button"
                        onClick={removeNewLogo}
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
                  ) : existingLogo ? (
                    decodeURIComponent(
                      existingLogo.split("/").pop() || existingLogo
                    )
                  ) : (
                    "선택된 파일이 없습니다."
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="setting-row two-col">
            <div className="label">대표자</div>
            <div className="field-group">
              <input
                type="text"
                name="representative"
                onChange={handleInputChange}
                value={formData.representative}
              />
            </div>
            <div className="label">이메일</div>
            <div className="field-group">
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="setting-row full">
            <div className="label">주소</div>
            <div className="field-group">
              <input
                type="text"
                name="addr"
                value={formData.addr}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="setting-row two-col">
            <div className="label">대표전화</div>
            <div className="field-group">
              <input
                type="text"
                name="hp"
                value={formData.hp}
                onChange={handleInputChange}
              />
            </div>
            <div className="label">사업자번호</div>
            <div className="field-group">
              <input
                type="text"
                name="sanum"
                value={formData.sanum}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="setting-row two-col">
            <div className="label">FAX</div>
            <div className="field-group">
              <input
                type="text"
                name="fax"
                value={formData.fax}
                onChange={handleInputChange}
              />
            </div>
            <div className="label">COPYRIGHT</div>
            <div className="field-group">
              <input
                type="text"
                name="copyright"
                value={formData.copyright}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}