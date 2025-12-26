'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/layout/modal';
import styles from './AddModal.module.css';
import { itemAPI, icrmAPI } from '@/lib/api';
import { useToast } from '@/hooks/useToast';
import Toast from '@/components/common/Toast';

export default function CallModal({ isOpen, onClose, onSuccess, itemSeq }) {
  const isEditMode = !!itemSeq;
  
  const [formData, setFormData] = useState({
    inflow_dt: '',
    recall_dt: '',
    manager1: '',
    recall_dt2: '',
    manager2: '',
    call_type: '',
    route_type: '',
    funnel: '',
    proc: '',
    proc_interest: '',
    name: '',
    hp: '',
    ad_cd: '',
    sex: '',
    addr: '',
    memo2: '',
    status2: '',
    reserv_dt: '',
    reserv_ti: '',
    reserv_result: '',
    etc: '',
  });

  const [options, setOptions] = useState({
    manager: [],
    call_type: [],
    route_type: [],
    funnel: [],
    proc: [],
    status: [],
    reserv_result: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast, toastMessage, showToastMessage } = useToast();

  // 옵션 데이터 로드
  useEffect(() => {
    if (isOpen) {
      const fetchOptions = async () => {
        try {
          const response = await itemAPI.getItems();
          const result = response?.data;
          if (result.success && result.data) {
            const { options: optionsData } = result.data;
            setOptions({
              manager: optionsData.manager || [],
              call_type: optionsData.call_type || [],
              route_type: optionsData.route_type || [],
              funnel: optionsData.funnel || [],
              proc: optionsData.proc || [],
              status: optionsData.status || [],
              reserv_result: optionsData.reserv_result || [],
            });
          }
        } catch (error) {
          console.error('Error fetching options:', error);
        }
      };
      fetchOptions();
    }
  }, [isOpen]);

  // 수정 모드일 때 데이터 로드
  useEffect(() => {
    if (isOpen && isEditMode && itemSeq) {
      const fetchItem = async () => {
        setIsLoading(true);
        try {
          const response = await icrmAPI.getItem(itemSeq);
          const item = response?.data?.data;
          
          if (item) {
            // 날짜 필드 처리 (YYYY-MM-DD 형식으로 변환)
            const formatDate = (dateStr) => {
              if (!dateStr) return '';
              if (dateStr.length >= 10) {
                return dateStr.substring(0, 10);
              }
              return dateStr;
            };

            setFormData({
              inflow_dt: formatDate(item.inflow_dt) || '',
              recall_dt: formatDate(item.recall_dt) || '',
              manager1: item.manager1 || '',
              recall_dt2: formatDate(item.recall_dt2) || '',
              manager2: item.manager2 || '',
              call_type: item.call_type || '',
              route_type: item.route_type || '',
              funnel: item.funnel || '',
              proc: item.proc || '',
              proc_interest: item.proc_interest || '',
              name: item.name || '',
              hp: item.hp || '',
              ad_cd: item.ad_cd || '',
              sex: item.sex || '',
              addr: item.addr || '',
              memo2: item.memo2 || '',
              status2: item.status2 || '',
              reserv_dt: formatDate(item.reserv_dt) || '',
              reserv_ti: item.reserv_ti || '',
              reserv_result: item.reserv_result || '',
              etc: item.etc || '',
            });
          }
        } catch (error) {
          console.error('Error fetching item:', error);
          alert('데이터를 불러오는데 실패했습니다.');
          onClose();
        } finally {
          setIsLoading(false);
        }
      };
      fetchItem();
    } else if (isOpen && !isEditMode) {
      // 추가 모드일 때 오늘 날짜로 설정
      const today = new Date().toISOString().slice(0, 10);
      setFormData(prev => ({ ...prev, inflow_dt: today }));
    }
  }, [isOpen, isEditMode, itemSeq, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 빈 문자열을 null로 변환
      const submitData = { ...formData, code: 'CALL' };
      Object.keys(submitData).forEach((key) => {
        if (submitData[key] === '') {
          submitData[key] = null;
        }
      });

      if (isEditMode) {
        const response = await icrmAPI.updateItem(itemSeq, submitData);
        if (response.data.success) {
          showToastMessage('콜 DB가 수정되었습니다.');
          onSuccess?.();
          setTimeout(() => {
            handleClose();
          }, 500);
        } else {
          throw new Error(response.data.message || '콜 DB 수정에 실패했습니다.');
        }
      } else {
        const response = await icrmAPI.createItem(submitData);
        if (response.data.success) {
          showToastMessage('콜 DB가 추가되었습니다.');
          onSuccess?.();
          setTimeout(() => {
            handleClose();
          }, 500);
        } else {
          throw new Error(response.data.message || '콜 DB 추가에 실패했습니다.');
        }
      }
    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'adding'} call DB:`, error);
      alert(error.response?.data?.message || error.message || `콜 DB ${isEditMode ? '수정' : '추가'}에 실패했습니다.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    const today = new Date().toISOString().slice(0, 10);
    setFormData({
      inflow_dt: today,
      recall_dt: '',
      manager1: '',
      recall_dt2: '',
      manager2: '',
      call_type: '',
      route_type: '',
      funnel: '',
      proc: '',
      proc_interest: '',
      name: '',
      hp: '',
      ad_cd: '',
      sex: '',
      addr: '',
      memo2: '',
      status2: '',
      reserv_dt: '',
      reserv_ti: '',
      reserv_result: '',
      etc: '',
    });
    onClose();
  };

  if (isLoading) {
    return (
      <Modal
        title={isEditMode ? "콜 DB 수정" : "콜 DB 추가"}
        isOpen={isOpen}
        onClose={handleClose}
        width={800}
        height={700}
      >
        <div style={{ padding: '40px', textAlign: 'center' }}>
          로딩 중...
        </div>
      </Modal>
    );
  }

  return (
    <>
      <Modal
        title={isEditMode ? "콜 DB 수정" : "콜 DB 추가"}
        isOpen={isOpen}
        onClose={handleClose}
        width={800}
        height={700}
      >
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label htmlFor="inflow_dt">DB유입날짜</label>
              <input
                type="date"
                id="inflow_dt"
                name="inflow_dt"
                value={formData.inflow_dt}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.memoGridContainer}>
              <div className={styles.formGroup}>
                <label htmlFor="recall_dt">1차) 리콜일자 및 담당자</label>
                <input
                  type="date"
                  id="recall_dt"
                  name="recall_dt"
                  value={formData.recall_dt}
                  onChange={handleChange}
                />
                <select
                  name="manager1"
                  id="manager1"
                  value={formData.manager1}
                  onChange={handleChange}
                >
                  <option value="">선택</option>
                  {options.manager.map((opt) => (
                    <option key={opt.value || opt} value={opt.value || opt}>
                      {opt.value || opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="recall_dt2">최종) 리콜일자 및 담당자</label>
                <input
                  type="date"
                  id="recall_dt2"
                  name="recall_dt2"
                  value={formData.recall_dt2}
                  onChange={handleChange}
                />
                <select
                  name="manager2"
                  id="manager2"
                  value={formData.manager2}
                  onChange={handleChange}
                >
                  <option value="">선택</option>
                  {options.manager.map((opt) => (
                    <option key={opt.value || opt} value={opt.value || opt}>
                      {opt.value || opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="call_type">콜 구분</label>
              <select
                id="call_type"
                name="call_type"
                value={formData.call_type}
                onChange={handleChange}
              >
                <option value="">선택</option>
                {options.call_type.map((opt) => (
                  <option key={opt.value || opt} value={opt.value || opt}>
                    {opt.value || opt}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="route_type">경로 구분</label>
              <select
                id="route_type"
                name="route_type"
                value={formData.route_type}
                onChange={handleChange}
              >
                <option value="">선택</option>
                {options.route_type.map((opt) => (
                  <option key={opt.value || opt} value={opt.value || opt}>
                    {opt.value || opt}
                  </option>
                ))}
              </select>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label htmlFor="funnel">유입경로</label>
              <select
                name="funnel"
                id="funnel"
                value={formData.funnel}
                onChange={handleChange}
              >
                <option value="">선택</option>
                {options.funnel.map((opt) => (
                  <option key={opt.value || opt} value={opt.value || opt}>
                    {opt.value || opt}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="proc">시술</label>
              <select
                name="proc"
                id="proc"
                value={formData.proc}
                onChange={handleChange}
              >
                <option value="">시술 선택</option>
                {options.proc.map((opt) => (
                  <option key={opt.value || opt} value={opt.value || opt}>
                    {opt.value || opt}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="proc_interest">관심시술</label>
              <input
                id="proc_interest"
                name="proc_interest"
                value={formData.proc_interest}
                onChange={handleChange}
                placeholder="관심시술 입력"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="name">이름</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="이름 입력"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="hp">연락처</label>
              <input
                type="tel"
                id="hp"
                name="hp"
                value={formData.hp}
                onChange={handleChange}
                placeholder="연락처 입력"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ad_cd">광고소재</label>
              <input
                type="text"
                id="ad_cd"
                name="ad_cd"
                value={formData.ad_cd}
                onChange={handleChange}
                placeholder="광고소재 입력"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="sex">성별</label>
              <select
                id="sex"
                name="sex"
                value={formData.sex}
                onChange={handleChange}
              >
                <option value="">선택</option>
                <option value="남">남</option>
                <option value="여">여</option>
              </select>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label htmlFor="addr">거주지</label>
              <input
                type="text"
                id="addr"
                name="addr"
                value={formData.addr}
                onChange={handleChange}
                placeholder="거주지 입력"
              />
            </div>

            <div className={styles.memoGridContainer}>
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label htmlFor="memo2">최종) 상담내용 및 상태</label>
                <textarea
                  id="memo2"
                  name="memo2"
                  value={formData.memo2}
                  onChange={handleChange}
                  placeholder="최종 콜상담내용 입력"
                  rows={3}
                />
                <select
                  name="status2"
                  id="status2"
                  value={formData.status2}
                  onChange={handleChange}
                >
                  <option value="">선택</option>
                  {options.status.map((opt) => (
                    <option key={opt.value || opt} value={opt.value || opt}>
                      {opt.value || opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="reserv_dt">예약일</label>
              <input
                type="date"
                id="reserv_dt"
                name="reserv_dt"
                value={formData.reserv_dt}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="reserv_ti">예약시간</label>
              <input
                type="text"
                id="reserv_ti"
                name="reserv_ti"
                value={formData.reserv_ti}
                onChange={handleChange}
              />
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label htmlFor="reserv_result">예약결과</label>
              <select
                id="reserv_result"
                name="reserv_result"
                value={formData.reserv_result}
                onChange={handleChange}
              >
                <option value="">선택</option>
                {options.reserv_result.map((opt) => (
                  <option key={opt.value || opt} value={opt.value || opt}>
                    {opt.value || opt}
                  </option>
                ))}
              </select>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label htmlFor="etc">기타</label>
              <input
                type="text"
                id="etc"
                name="etc"
                value={formData.etc}
                onChange={handleChange}
                placeholder="기타 내용 입력"
              />
            </div>
          </div>

          <div className={styles.modalFooter}>
            <button type="button" onClick={handleClose} className={styles.btnCancel}>
              취소
            </button>
            <button type="submit" disabled={isSubmitting} className={styles.btnSubmit}>
              {isSubmitting ? '저장 중...' : (isEditMode ? '수정' : '추가')}
            </button>
          </div>
        </form>
      </Modal>

      <Toast show={showToast} message={toastMessage} />
    </>
  );
}

