'use client';

import { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import { Upload } from 'lucide-react'; // 업로드 아이콘

interface ButtonProps {
  type: 'call' | 'insta' | 'tictok'; // 콜 DB인지 인스타 DB인지 구분
  onSuccess: () => void;  // 업로드 성공 시 리스트 새로고침용 함수
}

export default function Button({ type, onSuccess }: ButtonProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 엑셀 헤더 매핑 (엑셀의 한글 컬럼명 -> DB/Prisma 영문 필드명)
  // PHP의 insert.php와 view.php를 참고하여 매핑했습니다.
  const HEADER_MAP: { [key: string]: string } = {
    'DB유입날짜': 'inflow_dt',
    '1차담당자': 'manager1', // Prisma에서 숫자로 시작하는 필드명 불가 (schema 확인 필요)
    '2차담당자': 'manager2',
    '이름': 'name',
    '연락처': 'hp',
    '유입경로': 'funnel',
    '시술': 'proc',
    '콜구분': 'call_type',
    '상태': 'status2',     // 리스트 화면상 '최종 상태'에 해당
    '예약일': 'reserv_dt',
    '예약결과': 'reserv_result',
    '메모': 'memo',
    // 필요한 컬럼 추가 매핑
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 업로드 확인
    if (!confirm(`${type === 'call' ? '콜' : '인스타'} DB를 업로드 하시겠습니까?`)) {
        if(fileInputRef.current) fileInputRef.current.value = ''; // 초기화
        return;
    }

    setIsUploading(true);

    try {
      const reader = new FileReader();
      
      reader.onload = async (evt) => {
        const bstr = evt.target?.result;
        const workbook = XLSX.read(bstr, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        
        // 1. 엑셀 데이터를 JSON으로 변환 (헤더 포함)
        const rawData = XLSX.utils.sheet_to_json(sheet);

        if (rawData.length === 0) {
          alert('데이터가 없는 파일입니다.');
          setIsUploading(false);
          return;
        }

        // 2. 데이터 매핑 및 정제 (한글 키 -> 영문 키)
        const formattedData = rawData.map((row: any) => {
            const newRow: any = {};
            
            // 매핑된 키값으로 데이터 변환
            Object.keys(HEADER_MAP).forEach((koreanKey) => {
                if (row[koreanKey] !== undefined) {
                    const dbKey = HEADER_MAP[koreanKey];
                    let value = row[koreanKey];

                    // 날짜 처리 (엑셀 날짜 숫자 -> JS Date -> String 변환 로직 필요시 추가)
                    // 여기서는 간단히 텍스트나 기본값으로 넘깁니다.
                    newRow[dbKey] = value; 
                }
            });

            // 타입별 기본값 설정 (PHP 로직 반영)
            // 예: 인스타 업로드면 route_type을 'SNS'로, 콜이면 '병원' 등
            newRow['route_type'] = type === 'insta' ? 'SNS' : '광고'; 
            newRow['status'] = 1; // 기본 활성 상태

            return newRow;
        });

        // 3. 백엔드로 전송
        const response = await fetch('/api/admin/excel-upload', { // 백엔드 경로는 추후 생성
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ data: formattedData }),
        });

        const result = await response.json();

        if (result.success) {
            alert(`성공: ${result.count}건이 업로드 되었습니다.`);
            onSuccess(); // 부모 컴포넌트의 리스트 새로고침 트리거
        } else {
            alert(`실패: ${result.message}`);
        }
      };

      reader.readAsBinaryString(file);

    } catch (error) {
      console.error(error);
      alert('파일 처리 중 오류가 발생했습니다.');
    } finally {
      setIsUploading(false);
      if(fileInputRef.current) fileInputRef.current.value = ''; // 같은 파일 재업로드를 위해 초기화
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
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm font-medium transition-colors"
      >
        <Upload size={16} />
        {isUploading ? '업로드 중...' : `${type === 'call' ? '콜' : '인스타'} DB 업로드`}
      </button>
    </>
  );
}