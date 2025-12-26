'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import itemStyle from './item.module.css';
import Modal from '@/components/layout/modal';
import Sortable from 'sortablejs';
import { itemAPI } from '@/lib/api';
import Toast from '@/components/common/Toast';
import { useToast } from '@/hooks/useToast';

// 타입별 한글 이름 반환 함수
const getTypeName = (type) => {
  const typeNames = {
    'status': '상태',
    'manager': '담당자',
    'funnel': '유입경로',
    'proc': '시술',
    'call_type': '콜 구분',
    'reserv_result': '예약결과',
    'route_type': '경로 구분'
  };
  
  return typeNames[type] || type;
};

// 탭 
const TAB_ORDER = ['status', 'manager', 'funnel', 'proc', 'call_type', 'reserv_result', 'route_type'];

// 탭 순서 정렬 함수
const sortTypes = (types) => {
  return [...types].sort((a, b) => {
    const indexA = TAB_ORDER.indexOf(a);
    const indexB = TAB_ORDER.indexOf(b);
    
    // 순서에 없는 타입은 맨 뒤로
    if (indexA === -1 && indexB === -1) return 0;
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    
    return indexA - indexB;
  });
};

export default function ItemPage() {
  const [types, setTypes] = useState([]);
  const [options, setOptions] = useState({});
  const [activeTab, setActiveTab] = useState('');
  const [changedTabs, setChangedTabs] = useState({});
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState('');
  const [modalCategoryName, setModalCategoryName] = useState('');
  const [addFormData, setAddFormData] = useState({
    value: '',
    sort: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const sortableInstances = useRef({});
  
  // 토스트
  const { showToast, toastMessage, showToastMessage } = useToast();

  // 데이터 로드
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await itemAPI.getItems();
      const result = response?.data;
      
      if (result.success && result.data) {
        const { types, options } = result.data;
        // 탭 순서 정렬
        const sortedTypes = sortTypes(types || []);
        setTypes(sortedTypes);
        setOptions(options || {});
        
        if (sortedTypes && sortedTypes.length > 0 && !activeTab) {
          const savedTab = sessionStorage.getItem('activeTab');
          setActiveTab(savedTab && sortedTypes.includes(savedTab) ? savedTab : sortedTypes[0]);
        }
      } else {
        throw new Error(result.message || '데이터를 불러오는데 실패했습니다.');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      alert(error.response?.data?.message || error.message || '데이터를 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 드래그 순서 저장
  const saveDragOrder = useCallback(async (category, oldIndex, newIndex) => {
    try {
      const result = await itemAPI.updateSort({
        type: category,
        items: options[category].map(item => ({
          seq: item.seq,
          sort: item.sort || item.order
        }))
      });
      
      if (result.data.success) {
        setChangedTabs(prev => ({ ...prev, [category]: false }));
        // 토스트 알림 표시
        showToastMessage('순서가 변경되었습니다.');
      } else {
        throw new Error(result.data.message || '순서 저장 실패');
      }
    } catch (error) {
      console.error('Error saving drag order:', error);
      alert(error.response?.data?.message || error.message || '순서 저장에 실패했습니다.');
    }
  }, [options]);

  // 드래그 종료 처리
  const handleDragEnd = useCallback((category, oldIndex, newIndex) => {
    setOptions(prev => {
      const updated = { ...prev };
      const items = [...updated[category]];
      const [movedItem] = items.splice(oldIndex, 1);
      items.splice(newIndex, 0, movedItem);
      
      // 순서 번호 재할당
      items.forEach((item, index) => {
        item.order = index + 1;
        item.sort = index + 1;
      });
      
      updated[category] = items;
      return updated;
    });

    setChangedTabs(prev => ({ ...prev, [category]: true }));
    
    // 순서 저장 (자동 저장)
    saveDragOrder(category, oldIndex, newIndex);
  }, [saveDragOrder]);

  // SortableJS 초기화
  useEffect(() => {
    if (activeTab && options[activeTab]) {
      const containerId = `${activeTab}_items`;
      const container = document.getElementById(containerId);
      
      if (container) {
        // 기존 인스턴스가 있으면 제거
        const existingInstance = sortableInstances.current[activeTab];
        if (existingInstance && typeof existingInstance.destroy === 'function') {
          try {
            existingInstance.destroy();
          } catch (error) {
            console.warn('Error destroying sortable instance:', error);
          }
        }

        // 새 SortableJS 인스턴스 생성
        // handle은 실제 DOM 요소를 직접 선택
        const dragHandleElement = container.querySelector('[class*="dragHandle"]');
        const handleSelector = dragHandleElement ? `[class*="dragHandle"]` : null;
        
        try {
          sortableInstances.current[activeTab] = Sortable.create(container, {
            animation: 200,
            ghostClass: 'sortable-ghost',
            chosenClass: 'sortable-chosen',
            dragClass: 'sortable-drag',
            ...(handleSelector && { handle: handleSelector }),
            onEnd: (evt) => {
              if (evt.oldIndex !== evt.newIndex) {
                handleDragEnd(activeTab, evt.oldIndex, evt.newIndex);
              }
            }
          });
        } catch (error) {
          console.error('Error creating sortable instance:', error);
        }
      }
    }

    // cleanup
    return () => {
      Object.keys(sortableInstances.current).forEach(key => {
        const instance = sortableInstances.current[key];
        if (instance && typeof instance.destroy === 'function') {
          try {
            instance.destroy();
          } catch (error) {
            console.warn('Error destroying sortable instance in cleanup:', error);
          }
          sortableInstances.current[key] = null;
        }
      });
    };
  }, [activeTab, options, handleDragEnd]);

  // 탭 전환
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    sessionStorage.setItem('activeTab', tabName);
  };

  // 모달 열기
  const handleOpenAddModal = (category, categoryName) => {
    setModalCategory(category);
    setModalCategoryName(categoryName);
    setAddFormData({ value: '', sort: '' });
    setIsAddModalOpen(true);
  };

  // 모달 닫기
  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setAddFormData({ value: '', sort: '' });
  };

  // 항목 추가
  const handleAddItem = async () => {
    if (!addFormData.value.trim()) {
      alert('항목명을 입력해주세요.');
      return;
    }

    if (!addFormData.sort || parseInt(addFormData.sort) < 1) {
      alert('순서를 1 이상의 숫자로 입력해주세요.');
      return;
    }

    try {
      const result = await itemAPI.addItem({
        type: modalCategory,
        value: addFormData.value,
        sort: parseInt(addFormData.sort)
      });
      
      if (result.data.success) {
        alert('항목이 추가되었습니다.');
        handleCloseModal();
        fetchData();
      } else {
        throw new Error(result.data.message || '항목 추가에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error adding item:', error);
      alert(error.response?.data?.message || error.message || '항목 추가에 실패했습니다.');
    }
  };

  // 항목 저장
  const handleSaveItems = async (category) => {
    if (!confirm('저장하시겠습니까?')) return;

    try {
      const itemsToUpdate = options[category].map(item => ({
        seq: item.seq,
        status: item.status,
        value: item.value,
        sort: item.sort || item.order
      }));

      const result = await itemAPI.updateItems({
        category,
        data: itemsToUpdate
      });
      
      if (result.data.success) {
        setChangedTabs(prev => ({ ...prev, [category]: false }));
        alert('저장되었습니다.');
        fetchData();
      } else {
        throw new Error(result.data.message || '저장에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error saving items:', error);
      alert(error.response?.data?.message || error.message || '저장에 실패했습니다.');
    }
  };

  // 항목 삭제
  const handleDeleteItem = async (category, seq) => {
    if (!confirm('삭제하시겠습니까?')) return;

    try {
      const result = await itemAPI.deleteItem(seq);
      
      if (result.data.success) {
        alert('항목이 삭제되었습니다.');
        fetchData();
      } else {
        throw new Error(result.data.message || '삭제에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error deleting item:', error);
      alert(error.response?.data?.message || error.message || '삭제에 실패했습니다.');
    }
  };

  // 항목명 변경
  const handleItemNameChange = (category, index, newName) => {
    if (newName.trim() === '') {
      alert('항목명을 입력해주세요.');
      return;
    }

    setOptions(prev => {
      const updated = { ...prev };
      updated[category] = [...updated[category]];
      updated[category][index] = { ...updated[category][index], value: newName };
      return updated;
    });

    setChangedTabs(prev => ({ ...prev, [category]: true }));
  };

  // 순서 변경 (입력 필드에서 직접 순서 변경)
  const handleOrderChange = async (category, index, newOrder) => {
    const orderValue = parseInt(newOrder);
    
    if (isNaN(orderValue) || orderValue < 1) {
      // 유효하지 않은 값이면 원래 값으로 복원
      return;
    }

    let updatedItems = null;
    
    setOptions(prev => {
      const updated = { ...prev };
      const items = [...updated[category]];
      const targetItem = items[index];
      const oldOrder = targetItem.sort || targetItem.order || index + 1;
      
      // 순서가 변경되지 않았으면 그대로 반환
      if (orderValue === oldOrder) {
        return prev;
      }

      // 항목을 새 순서 위치로 이동
      items.splice(index, 1); // 기존 위치에서 제거
      
      // 새 위치 계산 (1-based index를 0-based index로 변환)
      const newIndex = Math.min(Math.max(0, orderValue - 1), items.length);
      items.splice(newIndex, 0, targetItem); // 새 위치에 삽입
      
      // 모든 항목의 순서 재할당 (1부터 시작)
      items.forEach((item, idx) => {
        item.sort = idx + 1;
        item.order = idx + 1;
      });
      
      updated[category] = items;
      updatedItems = items; // DB 저장을 위해 저장
      return updated;
    });

    setChangedTabs(prev => ({ ...prev, [category]: true }));
    
    // DB에 순서 저장
    if (updatedItems) {
      try {
        const result = await itemAPI.updateSort({
          type: category,
          items: updatedItems.map(item => ({
            seq: item.seq,
            sort: item.sort || item.order
          }))
        });
        
        if (result.data.success) {
          setChangedTabs(prev => ({ ...prev, [category]: false }));
          // 토스트 알림 표시
          showToastMessage('순서가 변경되었습니다.');
        } else {
          throw new Error(result.data.message || '순서 저장 실패');
        }
      } catch (error) {
        console.error('Error saving order change:', error);
        alert(error.response?.data?.message || error.message || '순서 저장에 실패했습니다.');
        // 실패 시 데이터 다시 로드
        fetchData();
      }
    }
  };

  // 상태 토글
  const handleStatusToggle = (category, index, checked) => {
    setOptions(prev => {
      const updated = { ...prev };
      updated[category] = [...updated[category]];
      updated[category][index] = { 
        ...updated[category][index], 
        status: checked ? 1 : 0 
      };
      return updated;
    });

    setChangedTabs(prev => ({ ...prev, [category]: true }));
  };

  return (
    <div className={itemStyle.pageWrapper}>
      <h3 className={itemStyle.pageTitle}>통합 DB 항목 설정</h3>

      <div className={itemStyle.settingsContainer}>
            {/* 탭 네비게이션 */}
            <div className={itemStyle.tabNavigation}>
              {types.map((type, index) => (
                <button
                  key={type}
                  className={`${itemStyle.tabBtn} ${activeTab === type ? itemStyle.active : ''}`}
                  onClick={() => handleTabChange(type)}
                >
                  <span>{getTypeName(type)}</span>
                </button>
              ))}
            </div>

            {/* 탭 컨텐츠 */}
            <div className={itemStyle.tabContentContainer}>
              {types.map((category) => (
                <div
                  key={category}
                  className={`${itemStyle.tabContent} ${activeTab === category ? itemStyle.active : ''}`}
                  id={`tab-${category}`}
                >
                  <div className={itemStyle.contentHeader}>
                    <h2>{getTypeName(category)} 설정</h2>
                    <div className={itemStyle.headerButtons}>
                      <button
                        type="button"
                        className={itemStyle.btnAdd}
                        onClick={() => handleOpenAddModal(category, getTypeName(category))}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        추가
                      </button>
                      <button
                        type="button"
                        className={`${itemStyle.btnSaveTab} ${changedTabs[category] ? itemStyle.hasChanges : ''}`}
                        onClick={() => handleSaveItems(category)}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M13.5 2.5L6 10L2.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        저장
                      </button>
                    </div>
                  </div>

                  <div className={itemStyle.itemsGrid} id={`${category}_items`}>
                    {options[category]?.map((item, index) => (
                      <div
                        key={item.seq}
                        className={`${itemStyle.itemCard} ${item.status === 0 ? itemStyle.disabled : ''}`}
                        data-category={category}
                        data-index={index}
                        data-seq={item.seq}
                      >
                        <div className={itemStyle.dragHandle}>
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 2V14M10 2V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </div>
                        <div className={itemStyle.itemOrder}>
                          <input
                            type="number"
                            className={itemStyle.orderInput}
                            value={item.sort ?? item.order ?? ''}
                            min="1"
                            onChange={(e) => {
                              // 입력값을 그대로 저장 (빈 문자열 포함, 실제 순서 변경은 onBlur에서)
                              const inputValue = e.target.value;
                              setOptions(prev => {
                                const updated = { ...prev };
                                updated[category] = [...updated[category]];
                                // 빈 문자열이면 임시로 빈 값 저장, 숫자면 숫자로 저장
                                if (inputValue === '') {
                                  updated[category][index] = { 
                                    ...updated[category][index], 
                                    sort: '',
                                    order: ''
                                  };
                                } else {
                                  const orderValue = parseInt(inputValue);
                                  if (!isNaN(orderValue) && orderValue >= 1) {
                                    updated[category][index] = { 
                                      ...updated[category][index], 
                                      sort: orderValue,
                                      order: orderValue
                                    };
                                  }
                                }
                                return updated;
                              });
                            }}
                            onBlur={(e) => {
                              const inputValue = e.target.value.trim();
                              if (inputValue === '') {
                                // 빈 값이면 원래 값으로 복원
                                setOptions(prev => {
                                  const updated = { ...prev };
                                  updated[category] = [...updated[category]];
                                  const originalOrder = updated[category][index].sort || updated[category][index].order || index + 1;
                                  updated[category][index] = { 
                                    ...updated[category][index], 
                                    sort: originalOrder,
                                    order: originalOrder
                                  };
                                  return updated;
                                });
                              } else {
                                // 유효한 값이면 순서 변경 처리
                                handleOrderChange(category, index, inputValue);
                              }
                            }}
                            disabled={item.status === 0}
                          />
                        </div>
                        <div className={itemStyle.itemInfo}>
                          <input
                            type="text"
                            className={itemStyle.itemInput}
                            value={item.value || ''}
                            onChange={(e) => handleItemNameChange(category, index, e.target.value)}
                            onBlur={(e) => handleItemNameChange(category, index, e.target.value)}
                            disabled={item.status === 0}
                          />
                        </div>
                        <div className={itemStyle.itemStatus}>
                          <label className={itemStyle.toggleSwitch}>
                            <input
                              type="checkbox"
                              checked={item.status === 1}
                              onChange={(e) => handleStatusToggle(category, index, e.target.checked)}
                            />
                            <span className={itemStyle.toggleSlider}></span>
                          </label>
                        </div>
                        <div className={itemStyle.itemActions}>
                          <button
                            type="button"
                            className={itemStyle.btnDelete}
                            onClick={() => handleDeleteItem(category, item.seq)}
                          >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M2 4H14M5 4V2C5 1.44772 5.44772 1 6 1H10C10.5523 1 11 1.44772 11 2V4M13 4V14C13 14.5523 12.5523 15 12 15H4C3.44772 15 3 14.5523 3 14V4H13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

      {/* 항목 추가 모달 */}
      <Modal
        title={`${modalCategoryName} 추가`}
        isOpen={isAddModalOpen}
        onClose={handleCloseModal}
        width={500}
        height={400}
      >
        <div className={itemStyle.modalBody}>
          <input type="hidden" id="type" name="type" value={modalCategory} />
          <div className={itemStyle.inputGroup}>
            <label htmlFor="value">항목명:</label>
            <input
              type="text"
              id="value"
              name="value"
              placeholder="항목명을 입력하세요"
              value={addFormData.value}
              onChange={(e) => setAddFormData(prev => ({ ...prev, value: e.target.value }))}
              required
            />
          </div>
          <div className={itemStyle.inputGroup}>
            <label htmlFor="sort">순서:</label>
            <input
              type="number"
              id="sort"
              name="sort"
              placeholder="순서를 입력하세요"
              min="1"
              value={addFormData.sort}
              onChange={(e) => setAddFormData(prev => ({ ...prev, sort: e.target.value }))}
              required
            />
          </div>
          <div className={itemStyle.modalButtons}>
            <button type="button" className={itemStyle.btnCancel} onClick={handleCloseModal}>
              취소
            </button>
            <button type="button" className={itemStyle.btnSave} onClick={handleAddItem}>
              추가
            </button>
          </div>
        </div>
      </Modal>

      {/* 토스트 알림 */}
      <Toast show={showToast} message={toastMessage} />
    </div>
  );
}

