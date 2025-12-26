'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/layout/modal';
import styles from './AddModal.module.css';
import { icrmAPI } from '@/lib/api';
import { useToast } from '@/hooks/useToast';
import Toast from '@/components/common/Toast';

export default function InstaModal({ isOpen, onClose, onSuccess, itemSeq }) {
  const isEditMode = !!itemSeq;
  
  const [formData, setFormData] = useState({
    inflow_dt: '',
    id: '',
    ad_id: '',
    ad_name: '',
    adset_id: '',
    adset_name: '',
    campaign_id: '',
    campaign_name: '',
    form_id: '',
    form_name: '',
    is_organic: '',
    platform: '',
    call_agree: '',
    name: '',
    hp: '',
    addr: '',
    status: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast, toastMessage, showToastMessage } = useToast();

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

            // boolean 필드 처리
            const formatBoolean = (value) => {
              if (value === true || value === 1 || value === '1') return '1';
              if (value === false || value === 0 || value === '0') return '0';
              return '';
            };

            setFormData({
              inflow_dt: formatDate(item.inflow_dt) || '',
              id: item.id || '',
              ad_id: item.ad_id || '',
              ad_name: item.ad_name || '',
              adset_id: item.adset_id || '',
              adset_name: item.adset_name || '',
              campaign_id: item.campaign_id || '',
              campaign_name: item.campaign_name || '',
              form_id: item.form_id || '',
              form_name: item.form_name || '',
              is_organic: formatBoolean(item.is_organic),
              platform: item.platform || '',
              call_agree: formatBoolean(item.call_agree),
              name: item.name || '',
              hp: item.hp || '',
              addr: item.addr || '',
              status: item.status || '',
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
      const submitData = { ...formData, code: 'INSTA' };
      Object.keys(submitData).forEach((key) => {
        if (submitData[key] === '') {
          submitData[key] = null;
        }
      });

      if (isEditMode) {
        const response = await icrmAPI.updateItem(itemSeq, submitData);
        if (response.data.success) {
          showToastMessage('인스타 DB가 수정되었습니다.');
          onSuccess?.();
          setTimeout(() => {
            handleClose();
          }, 500);
        } else {
          throw new Error(response.data.message || '인스타 DB 수정에 실패했습니다.');
        }
      } else {
        const response = await icrmAPI.createItem(submitData);
        if (response.data.success) {
          showToastMessage('인스타 DB가 추가되었습니다.');
          onSuccess?.();
          setTimeout(() => {
            handleClose();
          }, 500);
        } else {
          throw new Error(response.data.message || '인스타 DB 추가에 실패했습니다.');
        }
      }
    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'adding'} insta DB:`, error);
      alert(error.response?.data?.message || error.message || `인스타 DB ${isEditMode ? '수정' : '추가'}에 실패했습니다.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    const today = new Date().toISOString().slice(0, 10);
    setFormData({
      inflow_dt: today,
      id: '',
      ad_id: '',
      ad_name: '',
      adset_id: '',
      adset_name: '',
      campaign_id: '',
      campaign_name: '',
      form_id: '',
      form_name: '',
      is_organic: '',
      platform: '',
      call_agree: '',
      name: '',
      hp: '',
      addr: '',
      status: '',
    });
    onClose();
  };

  if (isLoading) {
    return (
      <Modal
        title={isEditMode ? "인스타 DB 수정" : "인스타 DB 추가"}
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
        title={isEditMode ? "인스타 DB 수정" : "인스타 DB 추가"}
        isOpen={isOpen}
        onClose={handleClose}
        width={800}
        height={700}
      >
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label>DB 유입날짜</label>
              <input
                type="date"
                name="inflow_dt"
                value={formData.inflow_dt}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>id</label>
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>ad_id</label>
              <input
                type="text"
                name="ad_id"
                value={formData.ad_id}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>ad_name</label>
              <input
                type="text"
                name="ad_name"
                value={formData.ad_name}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>adset_id</label>
              <input
                type="text"
                name="adset_id"
                value={formData.adset_id}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>adset_name</label>
              <input
                type="text"
                name="adset_name"
                value={formData.adset_name}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>campaign_id</label>
              <input
                type="text"
                name="campaign_id"
                value={formData.campaign_id}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>campaign_name</label>
              <input
                type="text"
                name="campaign_name"
                value={formData.campaign_name}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>form_id</label>
              <input
                type="text"
                name="form_id"
                value={formData.form_id}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>form_name</label>
              <input
                type="text"
                name="form_name"
                value={formData.form_name}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>is_organic</label>
              <select
                name="is_organic"
                value={formData.is_organic}
                onChange={handleChange}
              >
                <option value="">선택</option>
                <option value="1">TRUE</option>
                <option value="0">FALSE</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>platform</label>
              <input
                type="text"
                name="platform"
                value={formData.platform}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>통화 동의</label>
              <select
                name="call_agree"
                value={formData.call_agree}
                onChange={handleChange}
              >
                <option value="">선택</option>
                <option value="1">예</option>
                <option value="0">아니오</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>이름</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>연락처</label>
              <input
                type="text"
                name="hp"
                value={formData.hp}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>도시</label>
              <input
                type="text"
                name="addr"
                value={formData.addr}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>lead_status</label>
              <input
                type="text"
                name="status"
                value={formData.status}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={styles.modalFooter}>
            <button type="button" onClick={handleClose} className={styles.btnCancel}>
              취소
            </button>
            <button type="submit" disabled={isSubmitting} className={styles.btnSubmit}>
              {isSubmitting ? '저장 중...' : (isEditMode ? '수정' : '저장')}
            </button>
          </div>
        </form>
      </Modal>

      <Toast show={showToast} message={toastMessage} />
    </>
  );
}

