"use client";

import { useState } from "react";
import style from "../submission.module.css";
import dayjs from "dayjs";
import { submissionAPI } from "@/lib/api";

export default function SubmissionRow({
  item,
  rowNumber,
  code,
  selectedItems,
  handleSelectItem,
}) {
  const [memo, setMemo] = useState(item.memo || "");
  const [savedMemo, setSavedMemo] = useState(item.memo || "");
  const [status, setStatus] = useState(item.status || "");
  const [isSaving, setIsSaving] = useState(false);
  const [showStatusToast, setShowStatusToast] = useState(false);
  const [showMemoToast, setShowMemoToast] = useState(false);

  const getCateLabel = (cate) => {
    switch (cate) {
      case "smile":
        return "스마일";
      case "vision":
        return "시력교정";
      case "cataract":
        return "노안·백내장";
      case "examination":
        return "안종합검진";
    }
  };

  const isMemoDirty = savedMemo !== memo.trim();

  const handleMemoChange = (e) => {
    setMemo(e.target.value);
  };

  // 상태 옵션 분기
  const getStatusOptionsByCode = (code) => {
    switch (code) {
      case "RESERVE":
        return [
          { value: "", label: "예약대기" },
          { value: "완료", label: "예약완료" },
          { value: "취소", label: "예약취소" },
        ];
      case "COUNSEL":
        return [
          { value: "", label: "접수" },
          { value: "완료", label: "상담완료" },
        ];
      case "ADVERT":
        return [
          { value: "", label: "접수" },
          { value: "완료", label: "답변완료" },
        ];
      default:
        return [
          { value: "", label: "접수" },
          { value: "완료", label: "상담완료" },
          { value: "부재", label: "부재" },
          { value: "불량", label: "불량" },
          { value: "정상", label: "정상" },
          { value: "중복", label: "중복" },
          { value: "취소", label: "취소" },
        ];
    }
  };

  const statusOptions = getStatusOptionsByCode(code);

  const handleMemoSave = async () => {
    if (!isMemoDirty) return;

    try {
      setIsSaving(true);
      await submissionAPI.updateSubmission(item.seq, {
        memo: memo.trim(),
        status: status || "",
      });
      setSavedMemo(memo.trim());
      setShowMemoToast(true);
      setTimeout(() => {
        setShowMemoToast(false);
      }, 1800);
    } catch (error) {
      console.error(error);
      alert("저장 중 오류가 발생했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);

    try {
      await submissionAPI.updateSubmission(item.seq, {
        memo: memo.trim(),
        status: newStatus,
      });
      setSavedMemo(memo.trim());
      setShowStatusToast(true);
      setTimeout(() => {
        setShowStatusToast(false);
      }, 1800);
    } catch (error) {
      console.error(error);
      alert("저장 중 오류가 발생했습니다.");
    }
  };

  return (
    <tr key={item.seq}>
      <td>{rowNumber}</td>
      <td>
        <div className="input_checkbox">
          <input
            type="checkbox"
            id={`item-${item.seq}`}
            name="seq"
            value={item.seq}
            checked={selectedItems.includes(item.seq)}
            onChange={() => handleSelectItem(item.seq)}
          />
          <label htmlFor={`item-${item.seq}`}></label>
        </div>
      </td>

      {/* 온라인 예약 */}
      {code === "RESERVE" && (
        <>  
          <td>{item.name}</td>
          <td>{item.hp}</td>
          <td>{item.reserveDate}</td>
          <td>{item.reserveTime}</td>
          <td>{item.etc2 === 'true' ? '초진' : '재진'}</td>
          <td>{item.etc1}</td>
          <td>{getCateLabel(item.cate)}</td>
        </>
      )}

      {/* 온라인 상담 */}
      {code === "COUNSEL" && (
        <>  
          <td>{item.name}</td>
          <td>{item.hp}</td>
          <td>{item.title}</td>
          <td>{getCateLabel(item.cate)}</td>
        </>
      )}

      {/* 제휴 */}
      {code === "ADVERT" && (
        <>
          <td>{item.title}</td>
          <td>{item.name}</td>
          <td>{item.hp}</td>
          <td>{item.email}</td>
        </>
      )}

      {/* 빠른상담신청 */}
      {code === "QUICK" && (
        <>
          <td>{item.name}</td>
          <td>{item.hp}</td>
        </>
      )}

      {/* 랜딩페이지 */}
      {code === "LANDING" && (
        <>
          <td>{item.name}</td>
          <td>{item.hp}</td>
          <td>{item.title}</td>
          <td>
            {(item.etc2 || item.etc1) && (
              <div 
                className={style.urlCell}
                title={item.etc2 || item.etc1}
                onClick={() => {
                  const url = item.etc2 || item.etc1;
                  if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
                    window.open(url, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                {item.etc2 || item.etc1}
              </div>
            )}
          </td>
          <td>
            {item.etc2 && item.etc1 
              ? new URL(item.etc2 || item.etc1).searchParams.get('utm_content') || ''
              : ''}
          </td>
        </>
      )}

      {/* {code !== "QUICK" && (
        <td>
          <div className={style.content_box}>
            <textarea
              className={style.content_textarea}
              value={item.content || ""}
              readOnly
            />
          </div>
        </td>
      )} */}
      
      <td>{dayjs(item.createdAt).format("YYYY-MM-DD")}</td>
      <td>
        {/* {(() => {
          const baseClass = style.status_select;
          const statusClass =
            status.includes("완료")
              ? `${baseClass} ${style.status_select_done}`
              : status.includes("취소")
              ? `${baseClass} ${style.status_select_cancel}`
              : status.includes("접수") || status === "" || status === null
              ? `${baseClass} ${style.status_select_wait}`
              : `${baseClass} ${style.status_select_wait}`;

          return (
            <select
              name="status"
              id="status"
              className={statusClass}
              value={status || ""}
              onChange={handleStatusChange}
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          );
        })()} */}
        <select
          name="status"
          id="status"
          className={style.status_select}
          value={status || ""}
          onChange={handleStatusChange}
        >
          {statusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </td>
      <td>
        <div className={style.memo_box}>
          <textarea
            className={style.memo_textarea}
            value={memo}
            onChange={handleMemoChange}
            disabled={isSaving}
          />
          <button
            type="button"
            className={style.memo_save_btn}
            onClick={handleMemoSave}
            disabled={!isMemoDirty || isSaving}
          >
            {isSaving ? "저장중..." : "저장"}
          </button>
        </div>
      </td>
      {showStatusToast && (
        <td>
          <div className={style.status_toast}>상태가 변경되었습니다.</div>
        </td>
      )}
      {showMemoToast && (
        <td>
          <div className={style.status_toast}>메모가 저장되었습니다.</div>
        </td>
      )}
    </tr>
  );
}


