"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { boardAPI } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { CATEGORY_LABELS } from "@/lib/constants/boardConstants";
import dayjs from "dayjs";

// 백엔드에서 오는 attachments는 상황에 따라
// - null
// - JSON 문자열 ("[...]")
// - 이미 파싱된 배열([])
// 일 수 있으므로 안전하게 파싱
const parseAttachments = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    if (!value.trim()) return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("첨부파일 파싱 실패:", e, value);
      return [];
    }
  }
  return [];
};

// 각 code에 맞는 첫 번째 카테고리 반환
const getFirstCategory = (code) => {
  const categoryMap = CATEGORY_LABELS[code];
  if (!categoryMap) return "";
  const firstKey = Object.keys(categoryMap)[0];
  return firstKey || "";
};

export const useBoardForm = () => {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const seq = searchParams.get("seq");
  const code = searchParams.get("code") || "";

  // code가 없을 때 메인으로 이동
  useEffect(() => {
    if (!code) {
      router.push("/");
    }
  }, [code, router]);

  const listUrl = `/board?code=${code}`;

  const fileInputRef = useRef(null);
  const landingImageFileInputRef = useRef(null);
  const bnfBeforeFileInputRef = useRef(null);
  const bnfAfterFileInputRef = useRef(null);
  const [content, setContent] = useState("");
  const [formData, setFormData] = useState(() => ({
    code: code,
    cate: getFirstCategory(code), // 초기값을 첫 번째 카테고리로 설정
    title: "",
    content: "",
    writer: "",
    thumbnail: null,
    landingImage: null,
    bnfBefore: null, // BNF Before 이미지
    bnfAfter: null, // BNF After 이미지
    attachments: [],
    etc1: null,
    etc2: null,
    etc3: null,
    etc4: null,
    etc5: null,
    etc6: null,
    etc7: null,
    etc8: null,
    etc9: null,
    etc10: null,
    isActive: "1",
    isAdmin: true,
  }));

  // 세션 유저 이름으로 writer 기본값 세팅 (신규 등록일 때만)
  useEffect(() => {
    if (!seq && user?.name) {
      setFormData((prev) => ({
        ...prev,
        writer: prev.writer || user.name,
      }));
    }
  }, [seq, user]);

  // 수정 시 기존 이미지 경로 보관용
  const [existingFiles, setExistingFiles] = useState({
    thumbnail: null, // URL string
    landingImage: null, // URL string (attachments에서 추출)
    bnfBefore: null, // BNF Before 이미지 URL
    bnfAfter: null, // BNF After 이미지 URL
    attachments: [], // URL strings array
  });
  const [loading, setLoading] = useState(false);

  // 수정 모드일 때 데이터 불러오기
  useEffect(() => {
    if (!seq) return;

    setLoading(true);
    const fetchBoard = async () => {
      try {
        const response = await boardAPI.getBoard(seq);
        const data = response.data.data;

        setFormData((prev) => ({
          ...prev,
          code: data.code,
          cate: data.cate || "",
          title: data.title,
          writer: data.writer || "",
          etc1: data.etc1 || "",
          etc2: data.etc2 || "",
          etc3: data.etc3 || "",
          etc4: data.etc4 || "",
          etc5: data.etc5 || "",
          etc6: data.etc6 || "",
          etc7: data.etc7 || "",
          etc8: data.etc8 || "",
          etc9: data.etc9 || "",
          etc10: data.etc10 || "",
          isActive: data.isActive ? "1" : "0",
          thumbnail: null,
          landingImage: null,
          bnfBefore: null,
          bnfAfter: null,
          attachments: [],
          isAdmin: true,
        }));

        // 에디터 content의 상대 경로를 절대 경로로 변환 (에디터 표시용)
        let editorContent = data.content || "";
        if (editorContent) {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
          const baseUrl = apiUrl.replace(/\/api$/, "");
          // 상대 경로(/uploads/...)를 절대 경로로 변환
          editorContent = editorContent.replace(
            /src="(\/uploads\/[^"]+)"/g,
            `src="${baseUrl}$1"`
          );
        }
        setContent(editorContent);

        const attachments = parseAttachments(data.attachments);
        // 랜딩 이미지는 attachments의 첫 번째 이미지로 간주
        const landingImageUrl = attachments.length > 0 ? attachments[0] : null;
        // BNF의 경우: Before는 thumbnail, After는 attachments의 첫 번째
        const bnfBeforeUrl = code === 'BNF' ? data.thumbnail : null;
        const bnfAfterUrl = code === 'BNF' && attachments.length > 0 ? attachments[0] : null;

        setExistingFiles({
          thumbnail: data.thumbnail,
          landingImage: landingImageUrl,
          bnfBefore: bnfBeforeUrl,
          bnfAfter: bnfAfterUrl,
          attachments: attachments,
        });
      } catch (error) {
        console.error("게시물 로딩 실패:", error);
        alert("게시물 정보를 불러오는데 실패했습니다.");
        router.push(listUrl);
      } finally {
        setLoading(false);
      }
    };

    fetchBoard();
  }, [seq, router, listUrl]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (checked ? "1" : "0") : value,
    }));
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, thumbnail: file }));
    }
  };

  const handleLandingImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        landingImage: file,
        // 랜딩 이미지를 attachments에도 추가 (첫 번째로)
        attachments: [file, ...(prev.attachments || [])],
      }));
    }
  };

  // 첨부파일 - 다중 선택
  const handleAttachmentChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setFormData((prev) => ({
        ...prev,
        attachments: [...(prev.attachments || []), ...files], // 기존 새 파일 목록에 추가
      }));
    }
  };

  const removeNewThumbnail = () => {
    setFormData((prev) => ({ ...prev, thumbnail: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeNewLandingImage = () => {
    setFormData((prev) => {
      // landingImage를 null로 설정하고 attachments에서도 제거
      const newAttachments = prev.attachments || [];
      const filteredAttachments = newAttachments.filter((file) => {
        // File 객체인 경우 landingImage와 비교하여 제거
        if (prev.landingImage && file === prev.landingImage) {
          return false;
        }
        return true;
      });
      return {
        ...prev,
        landingImage: null,
        attachments: filteredAttachments,
      };
    });
    if (landingImageFileInputRef.current) {
      landingImageFileInputRef.current.value = "";
    }
  };

  // BNF Before 이미지 변경 핸들러
  const handleBnfBeforeChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, bnfBefore: file }));
    }
  };

  // BNF After 이미지 변경 핸들러
  const handleBnfAfterChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, bnfAfter: file }));
    }
  };

  // BNF Before 이미지 제거
  const removeBnfBefore = () => {
    setFormData((prev) => ({ ...prev, bnfBefore: null }));
    if (bnfBeforeFileInputRef.current) {
      bnfBeforeFileInputRef.current.value = "";
    }
  };

  // BNF After 이미지 제거
  const removeBnfAfter = () => {
    setFormData((prev) => ({ ...prev, bnfAfter: null }));
    if (bnfAfterFileInputRef.current) {
      bnfAfterFileInputRef.current.value = "";
    }
  };

  const removeNewAttachment = (index) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async () => {
    try {
      if (!formData.title.trim()) {
        alert("제목을 입력해주세요.");
        return;
      }

      // if (!content.trim()) {
      //   alert("내용을 입력해주세요.");
      //   return;
      // }

      // 에디터 content의 절대 경로를 상대 경로로 변환 (DB 저장용)
      let contentToSave = content;
      if (contentToSave) {
        // 절대 URL을 상대 경로로 변환
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
        const baseUrl = apiUrl.replace(/\/api$/, "");
        // 정규식으로 절대 URL을 상대 경로로 변환
        // 예: http://localhost:4000/uploads/editor/... -> /uploads/editor/...
        const escapedBaseUrl = baseUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        contentToSave = contentToSave.replace(
          new RegExp(`${escapedBaseUrl}(/uploads/[^"']+)`, 'g'),
          '$1'
        );
      }

      const submitData = new FormData();
      submitData.append("code", formData.code);
      submitData.append("cate", formData.cate);
      submitData.append("title", formData.title);
      submitData.append("writer", formData.writer);
      submitData.append("content", contentToSave && contentToSave.trim() ? contentToSave : " ");
      submitData.append("isActive", formData.isActive === "1" ? "1" : "0");

      // etc1은 PROMO의 경우 항상 전송 (체크박스이므로 0 또는 1)
      if (code === 'PROMO') {
        submitData.append("etc1", formData.etc1 || "0");
      } else if (formData.etc1) {
        submitData.append("etc1", formData.etc1);
      }
      if (formData.etc2) submitData.append("etc2", formData.etc2);
      if (formData.etc3) submitData.append("etc3", formData.etc3);
      if (formData.etc4) submitData.append("etc4", formData.etc4);
      if (formData.etc5) submitData.append("etc5", formData.etc5);
      if (formData.etc6) submitData.append("etc6", formData.etc6);
      if (formData.etc7) submitData.append("etc7", formData.etc7);
      if (formData.etc8) submitData.append("etc8", formData.etc8);
      if (formData.etc9) submitData.append("etc9", formData.etc9);
      // etc10(작성일)은 항상 전송 (값이 없으면 기본값으로 오늘 날짜 전송)
      const etc10Value = formData.etc10 || dayjs().format('YYYY-MM-DD');
      submitData.append("etc10", etc10Value);

      // 파일 추가
      if (code === 'BNF') {
        // BNF의 경우: Before는 thumbnail, After는 attachments의 첫 번째
        if (formData.bnfBefore) {
          submitData.append("thumbnail", formData.bnfBefore);
        }
        if (formData.bnfAfter) {
          submitData.append("attachments", formData.bnfAfter);
        }
        // BNF의 경우 다른 attachments도 추가
        (formData.attachments || []).forEach((file) => {
          submitData.append("attachments", file);
        });
      } else {
        // 다른 코드의 경우 기존 로직 사용
        if (formData.thumbnail) {
          submitData.append("thumbnail", formData.thumbnail);
        }
        // 랜딩 이미지는 attachments로 전송 (이미 attachments 배열에 포함되어 있음)
        // 다중 파일은 같은 키 'attachments'로 여러 번 append
        (formData.attachments || []).forEach((file) => {
          submitData.append("attachments", file);
        });
      }

      // API 호출
      let response;
      if (seq) {
        response = await boardAPI.updateBoard(seq, submitData);
      } else {
        response = await boardAPI.createBoard(submitData);
      }

      if (response.status === 201 || response.status === 200) {
        alert(response.data.message);
        router.push(listUrl);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || error.message);
    }
  };

  const goToList = () => {
    router.push(listUrl);
  };

  return {
    code,
    seq,
    listUrl,
    fileInputRef,
    landingImageFileInputRef,
    bnfBeforeFileInputRef,
    bnfAfterFileInputRef,
    content,
    setContent,
    formData,
    setFormData,
    existingFiles,
    loading,
    handleInputChange,
    handleThumbnailChange,
    handleLandingImageChange,
    handleBnfBeforeChange,
    handleBnfAfterChange,
    handleAttachmentChange,
    removeNewThumbnail,
    removeNewLandingImage,
    removeBnfBefore,
    removeBnfAfter,
    removeNewAttachment,
    handleSubmit,
    goToList,
  };
};


