"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { boardAPI } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { CATEGORY_LABELS } from "@/lib/constants/boardConstants";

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
  const [content, setContent] = useState("");
  const [formData, setFormData] = useState(() => ({
    code: code,
    cate: getFirstCategory(code), // 초기값을 첫 번째 카테고리로 설정
    title: "",
    content: "",
    writer: "",
    thumbnail: null,
    landingImage: null,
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
          attachments: [],
          isAdmin: true,
        }));

        setContent(data.content || "");

        const attachments = parseAttachments(data.attachments);
        // 랜딩 이미지는 attachments의 첫 번째 이미지로 간주
        const landingImageUrl = attachments.length > 0 ? attachments[0] : null;

        setExistingFiles({
          thumbnail: data.thumbnail,
          landingImage: landingImageUrl,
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

      const submitData = new FormData();
      submitData.append("code", formData.code);
      submitData.append("cate", formData.cate);
      submitData.append("title", formData.title);
      submitData.append("writer", formData.writer);
      // LANDING일 때는 content를 빈 문자열로 전송
      const contentToSend = formData.code === "LANDING" ? "empty content" : content;
      submitData.append("content", contentToSend);
      submitData.append("isActive", formData.isActive === "1" ? "1" : "0");

      if (formData.etc1) submitData.append("etc1", formData.etc1);
      if (formData.etc2) submitData.append("etc2", formData.etc2);
      if (formData.etc3) submitData.append("etc3", formData.etc3);
      if (formData.etc4) submitData.append("etc4", formData.etc4);
      if (formData.etc5) submitData.append("etc5", formData.etc5);
      if (formData.etc6) submitData.append("etc6", formData.etc6);
      if (formData.etc7) submitData.append("etc7", formData.etc7);
      if (formData.etc8) submitData.append("etc8", formData.etc8);
      if (formData.etc9) submitData.append("etc9", formData.etc9);
      if (formData.etc10) submitData.append("etc10", formData.etc10);

      // 파일 추가
      if (formData.thumbnail) {
        submitData.append("thumbnail", formData.thumbnail);
      }
      // 랜딩 이미지는 attachments로 전송 (이미 attachments 배열에 포함되어 있음)
      // 다중 파일은 같은 키 'attachments'로 여러 번 append
      (formData.attachments || []).forEach((file) => {
        submitData.append("attachments", file);
      });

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
    content,
    setContent,
    formData,
    setFormData,
    existingFiles,
    loading,
    handleInputChange,
    handleThumbnailChange,
    handleLandingImageChange,
    handleAttachmentChange,
    removeNewThumbnail,
    removeNewLandingImage,
    removeNewAttachment,
    handleSubmit,
    goToList,
  };
};


