"use client";

import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import { dashboardAPI } from "@/lib/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Visitors() {
  const [visitStats, setVisitStats] = useState({
    labels: [],
    data: [],
    total_visitors: 0,
    period: "hourly",
  });
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [loading, setLoading] = useState(true);

  // 기간에 따른 날짜 범위 계산
  const getDateRange = (period) => {
    const today = dayjs();
    if (period === "hourly") {
      const d = today.format("YYYY-MM-DD");
      return { startDate: d, endDate: d };
    }
    if (period === "weekly") {
      const endDate = today.format("YYYY-MM-DD");
      const startDate = today.subtract(6, "day").format("YYYY-MM-DD");
      return { startDate, endDate };
    }
    return {};
  };

  // 방문자 통계 조회 (시간대별 방문)
  const fetchVisitStats = async (period = "hourly") => {
    try {
      setLoading(true);
      const range = getDateRange(period);

      const items = await dashboardAPI.getVisitors(range);

      if (items.length > 0) {
        const labels = items.map((row) => `${row.time}시`);
        const data = items.map((row) => row.count || 0);
        const total_visitors = data.reduce((s, v) => s + v, 0);

        setVisitStats({
          labels,
          data,
          total_visitors,
          period,
        });
      } else {
        setVisitStats({
          labels: Array.from({ length: 24 }, (_, i) => `${i}시`),
          data: Array(24).fill(0),
          total_visitors: 0,
          period,
        });
      }
    } catch (error) {
      // 에러 시 기본값 설정
      console.error("방문자 통계 조회 오류:", error);
      setVisitStats({
        labels: Array.from({ length: 24 }, (_, i) => `${i}시`),
        data: Array(24).fill(0),
        total_visitors: 0,
        period,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisitStats(selectedPeriod);
  }, [selectedPeriod]);

  // 기간 변경 핸들러
  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
  };

  // 차트 데이터 생성
  const generateChartData = () => {
    if (!visitStats || !visitStats.labels || visitStats.labels.length === 0) {
      return {
        labels: ["데이터 없음"],
        datasets: [
          {
            label: "방문자 수",
            data: [0],
            borderColor: "#569DDD",
            backgroundColor: "#569DDD",
            tension: 0.1,
          },
        ],
      };
    }

    const labels = visitStats.labels;
    const data = visitStats.data;

    const chartData = {
      labels,
      datasets: [
        {
          label: "방문자 수",
          data,
          borderColor: "#569DDD",
          backgroundColor: "#569DDD",
          tension: 0.1,
        },
      ],
    };

    return chartData;
  };

  const data = generateChartData();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.parsed.y}명`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => `${Number(value).toLocaleString()}명`,
        },
      },
    },
  };

  return (
    <div className="card-item box_shodow">
      <div className="card-item-header">
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            color: "#222",
          }}
        >
          방문자 수
          {loading ? (
            <span
              style={{ fontSize: "14px", color: "#666", marginLeft: "10px" }}
            >
              로딩중...
            </span>
          ) : (
            <span
              style={{ fontSize: "14px", color: "#666", marginLeft: "10px" }}
            >
              (총 {visitStats.total_visitors.toLocaleString()}명)
            </span>
          )}
        </h2>
        {/* 
        <div className="garah_btn_box">
          ...
        </div>
        */}
      </div>
      <div className="card-item-content" style={{ minHeight: "300px" }}>
        <Line options={options} data={data} />
      </div>
    </div>
  );
}
