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

export default function PageView() {
  const [pageViewStats, setPageViewStats] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [loading, setLoading] = useState(true);

  // 페이지 뷰 통계 조회
  const fetchPageViewStats = async (period = "") => {
    try {
      setLoading(true);
      const items = await dashboardAPI.getPageViews(period);
      setPageViewStats(items);
    } catch (error) {
      console.error("Failed to fetch page view stats:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPageViewStats(selectedPeriod);
  }, [selectedPeriod]);

  // 기간 변경 핸들러
  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
  };

  // 차트 데이터 생성
  const generateChartData = () => {
    if (!pageViewStats || pageViewStats.length === 0) {
      // console.log("No page view stats available");
      return {
        labels: ["데이터 없음"],
        datasets: [
          {
            label: "페이지 뷰",
            data: [0],
            backgroundColor: ["#E0E0E0"],
          },
        ],
      };
    }

    const labels = pageViewStats.map((stat) => {
      const page = stat.page || "/";
      return page;
    });
    const data = pageViewStats.map((stat) => stat.views || 0);

    // 디버깅
    // console.log("Chart labels:", labels);
    // console.log("Chart data:", data);

    // 각 페이지별 다른 색상 적용
    const colors = [
      "#4285F4",
      "#03CF5D",
      "#FFCA1E",
      "#C4302B",
      "#9C27B0",
      "#FF9800",
      "#795548",
    ];

    const chartData = {
      labels,
      datasets: labels.map((label, index) => ({
        label: label,
        data: data.map((value, i) => (i === index ? value : 0)),
        backgroundColor: colors[index] || "#333333",
      })),
    };

    // 디버깅
    // console.log("Final chart data:", chartData);
    return chartData;
  };

  const data = generateChartData();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y",
    plugins: {
      legend: {
        display: true,
        position: "right",
        labels: {
          usePointStyle: true,
          generateLabels: function (chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label, index) => {
                const dataset = data.datasets[index];
                const value = dataset.data[index];
                return {
                  text: label,
                  fillStyle: dataset.backgroundColor,
                  strokeStyle: dataset.backgroundColor,
                  lineWidth: 0,
                  pointStyle: "circle",
                  hidden: false,
                  index: index,
                };
              });
            }
            return [];
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.parsed.x}회`,
        },
      },
    },
    scales: {
      y: {
        display: false,
      },
      x: {
        ticks: {
          callback: (value) => `${Number(value).toLocaleString()}회`,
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
          페이지 뷰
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
              (총 {pageViewStats.reduce((sum, stat) => sum + stat.views, 0)}회)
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
