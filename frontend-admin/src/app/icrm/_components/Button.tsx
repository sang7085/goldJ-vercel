'use client';

import { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import { Upload } from 'lucide-react';
import styles from '../icrm.module.css';
import { icrmAPI } from '@/lib/api'; 

// 시트 타입 정의
type UploadType = 'call' | 'insta' | 'tiktok';

interface ButtonProps {
  type: UploadType;
  onSuccess: () => void;
}

// 타입별 매핑 
// [시트 헤더명]: [DB 컬럼명]
const MAPPING_CONFIG: Record<UploadType, { [key: string]: string }> = {
  call: {
    'A': 'inflow_dt', 
    'B': 'manager1', 
    'C': 'manager2', 
    'D': 'call_type',
    'E': 'route_type', 
    'F': 'funnel', 
    'G': 'work_dt', 
    'H': 'proc',
    'I': 'proc_interest', 
    'J': 'name', 
    'K': 'hp', 
    'L': 'ad_cd',
    'M': 'sex', 
    'N': 'addr', 
    'O': 'memo', 
    'P': 'status',
    'Q': 'recall_dt', 'R': 'recall_cnt', 'S': 'reserv_dt',
    'T': 'reserv_ti', 'U': 'reserv_result', 'V': 'etc',
  },
  insta: {
    'A': 'id', 'B': 'inflow_dt', 'C': 'ad_id', 'D': 'ad_name',
    'E': 'adset_id', 'F': 'adset_name', 'G': 'campaign_id', 'H': 'campaign_name',
    'I': 'form_id', 'J': 'form_name', 'K': 'is_organic', 'L': 'platform',
    'M': 'call_agree', 'N': 'name', 'O': 'hp', 'P': 'addr', 'Q': 'status',
  },
  tiktok: {
    'A': 'id', 'B': 'inflow_dt', 'C': 'ad_id', 'D': 'ad_name',
    'E': 'adgroup_id', 'F': 'adgroup_name', 'G': 'campaign_id', 'H': 'campaign_name',
    'I': 'form_id', 'J': 'form_name', 'K': 'source', 'L': 'source_action',
    'M': 'ad_type', 'N': 'ad_account', 'O': 'business_account',
    'P': 'name', 'Q': 'hp', 'R': 'addr', 'S': 'call_agree',
  }
};

// 타입별 예상 열 범위 (마지막 열)
const TYPE_EXPECTED_LAST_COLUMN: Record<UploadType, string> = {
  call: 'V',   // A~V
  insta: 'Q',  // A~Q
  tiktok: 'S', // A~S
};

// 열 문자를 숫자로 변환 (A=1, B=2, ..., Z=26)
const columnToNumber = (col: string): number => {
  let result = 0;
  for (let i = 0; i < col.length; i++) {
    result = result * 26 + (col.charCodeAt(i) - 'A'.charCodeAt(0) + 1);
  }
  return result;
};

// 숫자를 열 문자로 변환 (1=A, 2=B, ..., 26=Z)
const numberToColumn = (num: number): string => {
  let result = '';
  while (num > 0) {
    num--;
    result = String.fromCharCode(65 + (num % 26)) + result;
    num = Math.floor(num / 26);
  }
  return result;
};

// 날짜 변환이 필요한 DB 필드명 목록
const DATE_FIELDS = ['inflow_dt', 'work_dt', 'recall_dt', 'reserv_dt'];

// 엑셀 날짜(Serial Number) -> YYYY-MM-DD 변환 함수
const excelDateToYMD = (serial: number): string => {
    // 엑셀 날짜 시작일 보정 (1900년 1월 1일 기준, 버그 수정값 포함)
    const utc_days  = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400; 
    const date_info = new Date(utc_value * 1000);
    
    // YYYY-MM-DD 형식으로 반환
    const year = date_info.getFullYear();
    const month = String(date_info.getMonth() + 1).padStart(2, '0');
    const day = String(date_info.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
};

export default function Button({ type, onSuccess }: ButtonProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm(`${type.toUpperCase()} DB를 업로드 하시겠습니까?`)) {
        if(fileInputRef.current) fileInputRef.current.value = '';
        return;
    }

    setIsUploading(true);
    
    // 상태 업데이트가 반영되도록 약간의 지연 추가
    await new Promise(resolve => setTimeout(resolve, 100));

    try {
      const reader = new FileReader();
      
      reader.onload = async (evt) => {
        try {
          const bstr = evt.target?.result;
          const workbook = XLSX.read(bstr, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];
          
          // 헤더 행을 읽어서 A열 첫 번째 행 값 확인
          const headerData = XLSX.utils.sheet_to_json(sheet, { header: 1, range: 0 })[0] as any[];
          
          // header: 'A'로 읽어서 모든 열을 가져옴
          const rawData = XLSX.utils.sheet_to_json(sheet, { header: 'A' });

          if (rawData.length === 0) {
            alert('데이터가 없는 파일입니다.');
            setIsUploading(false);
            if(fileInputRef.current) fileInputRef.current.value = '';
            return;
          }

          // A열 첫 번째 행(헤더) 값 확인
          const firstCellValue = headerData[0]; // A열은 인덱스 0
          
          // 띄어쓰기와 개행 제거 후 문자열로 변환
          const normalizeString = (str: any): string => {
            if (str === null || str === undefined) return '';
            return String(str).replace(/\s+/g, '').replace(/\n/g, '').replace(/\r/g, '');
          };
          
          const normalizedFirstCell = normalizeString(firstCellValue);
          
          // 타입별 예상 A열 첫 번째 행 값
          const expectedFirstCellValues: Record<UploadType, string> = {
            insta: 'id',
            tiktok: 'lead_id',
            call: 'DB유입날짜',
          };
          
          const expectedValue = normalizeString(expectedFirstCellValues[type]);
          
          // 타입 검증: A열 첫 번째 행 값이 선택한 타입과 일치하는지 확인
          if (normalizedFirstCell !== expectedValue) {
            const typeNames: Record<UploadType, string> = {
              call: '콜',
              insta: '인스타',
              tiktok: '틱톡',
            };
            const actualValue = firstCellValue || '(비어있음)';
            alert(`올바른 양식의 파일을 업로드해주세요.\n\n선택한 타입: ${typeNames[type]} DB`);
            setIsUploading(false);
            if(fileInputRef.current) fileInputRef.current.value = '';
            return;
          }

          const dataRows = rawData.slice(1); // 헤더 제거
          const currentMap = MAPPING_CONFIG[type];

          const codeMap: Record<UploadType, string> = {
            call: 'CALL',
            insta: 'INSTA',
            tiktok: 'TIKTOK',
          };

          const formattedData = dataRows.map((row: any) => {
              const newRow: any = { code: codeMap[type] };
              
              Object.keys(currentMap).forEach((colKey) => {
                  if (row[colKey] !== undefined) {
                      const dbKey = currentMap[colKey];
                      let value = row[colKey];

                      // 날짜 필드이고 값이 숫자라면 변환
                      if (DATE_FIELDS.includes(dbKey) && typeof value === 'number') {
                          value = excelDateToYMD(value);
                      }

                      newRow[dbKey] = value;
                  }
              });

              // // 기본값 설정
              // if (!newRow['route_type']) {
              //     newRow['route_type'] = type === 'insta' || type === 'tiktok' ? 'SNS' : '광고';
              // }
              // if (!newRow['status']) {
              //     newRow['status'] = 1; 
              // }

              return newRow;
          });

          const response = await icrmAPI.uploadExcel({
            type: type,
            data: formattedData
          });

          if (response.data.success) {
            const message = response.data.duplicateCount > 0
              ? `${response.data.count}건 업로드 완료. 중복 행 ${response.data.duplicateCount}건 제외됨.`
              : `${response.data.count}건 업로드 완료.`;
            alert(message);
            onSuccess();
          } else {
            alert(`실패: ${response.data.message}`);
          }
        } catch (innerError) {
          console.error('Error in reader.onload:', innerError);
          alert('파일 처리 중 오류가 발생했습니다.');
        } finally {
          setIsUploading(false);
          if(fileInputRef.current) fileInputRef.current.value = '';
        }
      };

      reader.readAsBinaryString(file);

    } catch (error) {
      console.error(error);
      alert('파일 처리 중 오류가 발생했습니다.');
    } finally {
      setIsUploading(false);
      if(fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept=".xlsx, .xls, .csv" 
        hidden 
      />
      <button 
        onClick={handleClick}
        disabled={isUploading}
        className={styles.uploadButton}
      >
        <Upload size={16} />
        {isUploading ? '업로드 중...' : `${type.toUpperCase()} DB 업로드`}
      </button>
      
      {/* 업로드 중 팝업 */}
      {isUploading && (
        <div className={styles.uploadModal}>
          <div className={styles.uploadModalContent}>
            <div className={styles.uploadSpinner}></div>
            <p>업로드 중...</p>
          </div>
        </div>
      )}
    </>
  );
}