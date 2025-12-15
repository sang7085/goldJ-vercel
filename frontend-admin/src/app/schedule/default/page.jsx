"use client";

import { useEffect, useState } from "react";
import { settingAPI } from "@/lib/api";
import "./default.css";
import tableStyle from "@/components/layout/table.module.css";

export default function SettingScheduleDefaultPage() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    // 휴무일 설정 (0: 영업, 1: 휴무)
    isClosedSun: 1,
    isClosedMon: 0,
    isClosedTue: 0,
    isClosedWed: 1,
    isClosedThu: 0,
    isClosedFri: 0,
    isClosedSat: 0,

    // 운영 시간 설정
    openTimeSun: "",
    closeTimeSun: "",
    openTimeMon: "09:00",
    closeTimeMon: "18:00",
    openTimeTue: "09:00",
    closeTimeTue: "18:00",
    openTimeWed: "",
    closeTimeWed: "18:00",
    openTimeThu: "09:00",
    closeTimeThu: "18:00",
    openTimeFri: "09:00",
    closeTimeFri: "18:00",
    openTimeSat: "08:30",
    closeTimeSat: "16:00",

    // 점심시간 설정
    lunchStart: "13:00",
    lunchEnd: "14:00",

    // 슬롯 간격 설정
    slotIntervalMinutes: 60,
  });

  // 요일별 정보
  const daysOfWeek = [
    { key: 'Sun', label: '일요일', field: 'Sun' },
    { key: 'Mon', label: '월요일', field: 'Mon' },
    { key: 'Tue', label: '화요일', field: 'Tue' },
    { key: 'Wed', label: '수요일', field: 'Wed' },
    { key: 'Thu', label: '목요일', field: 'Thu' },
    { key: 'Fri', label: '금요일', field: 'Fri' },
    { key: 'Sat', label: '토요일', field: 'Sat' },
  ];

  // 시간 옵션들
  const timeOptions = [];
  for (let hour = 7; hour < 22; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      timeOptions.push(timeString);
    }
  }

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleDayClosedChange = (day, checked) => {
    const field = `isClosed${day}`;
    setForm((prev) => ({
      ...prev,
      [field]: checked ? 1 : 0,
      // 휴무일로 설정 시 시간 필드 초기화
      [`openTime${day}`]: checked ? "" : prev[`openTime${day}`],
      [`closeTime${day}`]: checked ? "" : prev[`closeTime${day}`],
    }));
  };

  const fetchScheduleDefault = async () => {
    try {
      setLoading(true);
      const res = await settingAPI.getScheduleDefault();
      const data = res.data.data;
      // console.log(data);
      if (data) {
        setForm({
          isClosedSun: data.isClosedSun || 0,
          isClosedMon: data.isClosedMon || 0,
          isClosedTue: data.isClosedTue || 0,
          isClosedWed: data.isClosedWed || 0,
          isClosedThu: data.isClosedThu || 0,
          isClosedFri: data.isClosedFri || 0,
          isClosedSat: data.isClosedSat || 0,

          openTimeSun: data.openTimeSun || "",
          closeTimeSun: data.closeTimeSun || "",
          openTimeMon: data.openTimeMon || "",
          closeTimeMon: data.closeTimeMon || "",
          openTimeTue: data.openTimeTue || "",
          closeTimeTue: data.closeTimeTue || "",
          openTimeWed: data.openTimeWed || "",
          closeTimeWed: data.closeTimeWed || "",
          openTimeThu: data.openTimeThu || "",
          closeTimeThu: data.closeTimeThu || "",
          openTimeFri: data.openTimeFri || "",
          closeTimeFri: data.closeTimeFri || "",
          openTimeSat: data.openTimeSat || "",
          closeTimeSat: data.closeTimeSat || "",

          lunchStart: data.lunchStart || "",
          lunchEnd: data.lunchEnd || "",

          slotIntervalMinutes: data.slotIntervalMinutes || 30,
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScheduleDefault();
  }, []);

  const handleSave = async () => {
    try {
      setLoading(true);
      const result = await settingAPI.upsertScheduleDefault(form);
      console.log(result);
      alert(result?.data?.message);
      fetchScheduleDefault();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cont_box schedule-default-page">
      <h3 className="title">예약 환경 설정</h3>
      <div className="card">
        {/* <div className="util">
          <h4>요일별 설정</h4>
        </div> */}

        <div className="line_boxs">

        <div className="line">
          <table className={tableStyle.table} style={{ marginTop: '0px' }}>
            <thead>
              <tr>
                <th>요일</th>
                <th>휴무일</th>
                <th>운영시간</th>
              </tr>
            </thead>
            <tbody>
              {daysOfWeek.map(({ key, label, field }) => (
                <tr key={key}>
                  <td>{label}</td>
                  <td>
                    <div className="input_checkbox">
                      <input
                        type="checkbox"
                        id={`isClosed${field}`}
                        checked={form[`isClosed${field}`] === 1}
                        onChange={(e) => handleDayClosedChange(field, e.target.checked)}
                      />
                      <label htmlFor={`isClosed${field}`}></label>
                      <span
                        onClick={() => handleDayClosedChange(field, form[`isClosed${field}`] !== 1)}
                        style={{ cursor: 'pointer' }}
                      >
                        휴무일
                      </span>
                    </div>
                  </td>
                  <td>
                    {form[`isClosed${field}`] === 0 ? (
                      <div className="time-input-container">
                        <select
                          name={`openTime${field}`}
                          value={form[`openTime${field}`]}
                          onChange={handleChange}
                        >
                          <option value="">시작</option>
                          {timeOptions.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                        <span>~</span>
                        <select
                          name={`closeTime${field}`}
                          value={form[`closeTime${field}`]}
                          onChange={handleChange}
                        >
                          <option value="">종료</option>
                          {timeOptions.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 점심시간 */}
        <div className="line">
          <div className="settings-section">
            <div className="setting-item">
              <h4>점심시간 설정</h4>
              <div className="time-input-container">
                <select
                  name="lunchStart"
                  value={form.lunchStart}
                  onChange={handleChange}
                >
                  <option value="">시작</option>
                  {timeOptions.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
                <span>~</span>
                <select
                  name="lunchEnd"
                  value={form.lunchEnd}
                  onChange={handleChange}
                >
                  <option value="">종료</option>
                  {timeOptions.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* 예약 슬롯 */}
        <div className="line">
          <div className="settings-section">
            <div className="setting-item">
              <h4>슬롯 간격 설정</h4>
              <div className="input-group">
                <label>예약 슬롯 간격 (분)</label>
                <input
                  type="number"
                  name="slotIntervalMinutes"
                  value={form.slotIntervalMinutes}
                  min={5}
                  max={120}
                  step={5}
                  onChange={handleChange}
                  className="slot-interval-input"
                />
                <span className="unit">분</span>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* 저장 버튼 */}
        <div className="line_page_box">
          <button
            className="btn submit"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? "저장 중..." : "저장"}
          </button>
        </div>
      </div>
    </div>
  );
}
