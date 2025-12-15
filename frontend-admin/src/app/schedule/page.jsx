"use client";

import { useEffect, useState } from "react";
import { settingAPI } from "@/lib/api";
import dayjs from "dayjs";
import { DayPicker } from "react-day-picker";
import { ko } from "date-fns/locale";
import "./schedule.css";

export default function SettingSchedulePage() {
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD")
  );
  const [loading, setLoading] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(
    new Date()
  );
  const [calendarMeta, setCalendarMeta] = useState({
    disabledWeekdays: [],   
    disabledDates: [],
    scheduledDates: [], // 시간 설정된 날짜
  });

  const [form, setForm] = useState({
    isClosed: 0,
    openTime: "",
    closeTime: "",
    // lunchStart: "",
    // lunchEnd: "",
    // slotIntervalMinutes: 60,
  });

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
      [name]:
        type === "number"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const handleIsClosedChange = (e) => {
    const value = e.target.checked ? 1 : 0;
    setForm((prev) => ({
      ...prev,
      isClosed: value,
    }));
  };

  const handleLabelClick = () => {
    const currentValue = form.isClosed === 1 ? 0 : 1;
    setForm((prev) => ({
      ...prev,
      isClosed: currentValue,
    }));
  };

  const handleDateSelect = (date) => {
    if (!date) return;
    const formatted = dayjs(date).format("YYYY-MM-DD");
    setSelectedDate(formatted);
  };

  const fetchSchedule = async () => {
    try {
      setLoading(true);
      const res = await settingAPI.getSchedule({
        date: selectedDate,
      });
      const data = res.data.data;

      if (data) {
        setForm({
          isClosed: data.isClosed,
          openTime: data.openTime,
          closeTime: data.closeTime,
          // lunchStart: data.lunchStart,
          // lunchEnd: data.lunchEnd,
          // slotIntervalMinutes: data.slotIntervalMinutes,
        });
      } else {
        setForm({
          isClosed: 0,
          openTime: "",
          closeTime: "",
          // lunchStart: "",
          // lunchEnd: "",
          // slotIntervalMinutes: 60,
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);


  const fetchCalendarMeta = async () => {
    try {
      const monthStart = dayjs(currentMonth).startOf("month").format("YYYY-MM-DD");
      const monthEnd = dayjs(currentMonth).endOf("month").format("YYYY-MM-DD");

      const res = await settingAPI.getScheduleCalendarMeta({
        from: monthStart,
        to: monthEnd,
      });
      const data =
        res.data.data || {
          disabledWeekdays: [],
          disabledDates: [],
          scheduledDates: [],
        };
      setCalendarMeta(data);
    } catch (error) {
      console.error(error);
    }
  };

  // 선택된 달의 캘린더 메타 정보 조회 (기본 휴무일 + 특정 휴무일)
  useEffect(() => {
    fetchCalendarMeta();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentMonth]);

  const handleSave = async () => {
    try {
      setLoading(true);
      const res = await settingAPI.upsertSchedule({
        date: selectedDate,
        ...form,
      });
      alert(res.data.message || "저장되었습니다.");
      
      // 저장 후 스케줄 정보와 달력 메타 정보 모두 재조회
      await fetchSchedule();
      await fetchCalendarMeta();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "저장에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cont_box schedule-page">
      <h3 className="title">예약 스케줄 설정</h3>
      <div className="card">
        <div className="card_item">
          <div className="schedule-layout">
            <div>
              <div className="line">
                <h4>날짜 선택</h4>
                <div className="schedule-calendar-container">
                  <DayPicker
                    mode="single"
                    selected={selectedDate ? new Date(selectedDate) : undefined}
                    onSelect={handleDateSelect}
                    month={currentMonth}
                    onMonthChange={setCurrentMonth}
                    locale={ko}
                    disabled={(date) =>
                      date < new Date(new Date().setHours(0, 0, 0, 0)) ||
                      calendarMeta.disabledWeekdays.includes(date.getDay())
                    }
                    modifiers={{
                      disabled: (date) =>
                        date < new Date(new Date().setHours(0, 0, 0, 0)) ||
                        calendarMeta.disabledWeekdays.includes(date.getDay()),
                      // 기본 휴무 요일 (SettingScheduleDefault 기반)
                      closedDefault: (date) =>
                        calendarMeta.disabledWeekdays.includes(date.getDay()),
                      // 특정 날짜 휴무 (SettingSchedule 기반 isClosed = 1)
                      closedSpecial: (date) =>
                        calendarMeta.disabledDates?.some((d) => {
                          const target = dayjs(date).format("YYYY-MM-DD");
                          return d === target;
                        }),
                      // 시간 설정된 날짜
                      scheduled: (date) =>
                        calendarMeta.scheduledDates?.some((d) => {
                          const target = dayjs(date).format("YYYY-MM-DD");
                          return d === target;
                        }),
                    }}
                    modifiersClassNames={{
                      disabled: "day-disabled",
                      closedDefault: "day-closed-default",
                      closedSpecial: "day-closed-special",
                      scheduled: "day-scheduled",
                    }}
                    classNames={{
                      root: "schedule-calendar",
                      months: "months",
                      month_caption: "month_caption",
                      month_grid: "month_grid",
                      nav: "nav",
                      button_previous: "button_previous",
                      button_next: "button_next",
                      weekdays: "weekdays",
                      weekday: "weekday",
                      week: "week",
                      day: "day",
                      day_button: "day_button",
                      selected: "selected",
                      today: "today",
                      disabled: "disabled",
                    }}
                    style={{ fontSize: "14px" }}
                  />
                </div>
                
              </div>
            </div>
            <div className="schedule-form-container">
              <div style={{ marginTop: "12px" }}>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="schedule-date-input"
                />
              </div>
              <div className="form-fields">
                <div className="line">
                  <h4>휴무 여부</h4>
                  <div className="input_checkbox">
                    <input
                      type="checkbox"
                      id="isClosed"
                      checked={form.isClosed === 1}
                      onChange={handleIsClosedChange}
                    />
                    <label htmlFor="isClosed"></label>
                    <span
                      onClick={handleLabelClick}
                      style={{ cursor: 'pointer' }}
                    >
                      해당 날짜를 전체 휴무일로 설정
                    </span>
                  </div>
                </div>
              {form.isClosed === 1 ? (
                <></>
              ) : (
                <div className="line">
                  <h4>진료/운영 시간</h4>
                    {/* <p className="schedule-closed-message">
                      해당 날짜는 휴무일로 설정되어 있어 진료/운영 시간을 설정할 수 없습니다.
                    </p> */}
                  
                    <div className="time-input-container">
                      <select name="openTime" id="openTime" value={form.openTime} onChange={handleChange}>
                        <option value="">시작</option>
                        {timeOptions.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                      <span>~</span>
                      <select name="closeTime" id="closeTime" value={form.closeTime} onChange={handleChange}>
                        <option value="">종료</option>
                        {timeOptions.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                </div>
              )}

                {/* <div className="line">
                  <h4>점심시간</h4>
                  <div className="time-input-container">
                    <select name="lunchStart" id="lunchStart" value={form.lunchStart} onChange={handleChange}>
                      <option value="">선택</option>
                      <option value="11:00">11:00</option>
                      <option value="12:00">12:00</option>
                      <option value="13:00">13:00</option>
                    </select>
                    <span>~</span>
                    <select name="lunchEnd" id="lunchEnd" value={form.lunchEnd} onChange={handleChange}>
                      <option value="">선택</option>
                      <option value="12:00">12:00</option>
                      <option value="13:00">13:00</option>
                      <option value="14:00">14:00</option>
                    </select>
                  </div>
                </div> */}

                {/* <div className="line">
                  <h4>슬롯 간격 (분)</h4>
                  <input
                    type="number"
                    name="slotIntervalMinutes"
                    value={form.slotIntervalMinutes}
                    min={5}
                    step={5}
                    onChange={handleChange}
                    className="slot-interval-input"
                  />
                </div> */}
              </div>
            </div>
          </div>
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
    </div>
  );
}