"use client";

import React, { useState, useEffect } from "react";
import { dashboardAPI } from "@/lib/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function TimeOnSite() {
  const [timeStats, setTimeStats] = useState({
    labels: [],
    data: [],
    total_sessions: 0,
  });
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [loading, setLoading] = useState(true);

  // 체류시간 통계 조회
  const fetchTimeStats = async (period = "") => {
    try {
      setLoading(true);
      const data = await dashboardAPI.getTimeOnSite(period);
      setTimeStats(data);
    } catch (error) {
      console.error("Failed to fetch time stats:", error);
      setTimeStats({
        labels: [],
        data: [],
        total_sessions: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimeStats(selectedPeriod);
  }, [selectedPeriod]);

  // 기간 변경 핸들러
  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
  };

  // 차트 데이터 생성
  const generateChartData = () => {
    if (!timeStats || !timeStats.labels || timeStats.labels.length === 0) {
      return {
        labels: ["데이터 없음"],
        datasets: [
          {
            label: "체류 시간",
            data: [0],
            backgroundColor: ["#E0E0E0"],
          },
        ],
      };
    }

    const labels = timeStats.labels;
    const data = timeStats.data;

    // 첫 번째 구간(가장 많은 사용자가 예상되는 구간)을 강조
    const backgroundColor = labels.map((_, index) =>
      index === 0 ? "#569DDD" : "#B6D2EC"
    );

    const chartData = {
      labels,
      datasets: [
        {
          label: "체류 시간",
          data,
          backgroundColor,
        },
      ],
    };

    // 디버깅
    // console.log("Final time chart data:", chartData);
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
          체류시간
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
              (총 {timeStats.total_sessions}세션)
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
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}
