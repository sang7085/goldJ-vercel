"use client";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { useState, useEffect } from "react";
import dayjs from "dayjs";
import { dashboardAPI } from "@/lib/api";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function TrafficSource() {
  // 직접 유입 표시명
  const DIRECT_LABEL = "미식별 유입(직접접속 등)";
  
  const [trafficStats, setTrafficStats] = useState({
    total_visits: 0,
    traffic_sources: [],
  });
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [loading, setLoading] = useState(true);

  // 기간에 따른 날짜 범위 계산 (오늘/주간/월간/전체)
  const getDateRange = (period) => {
    const today = dayjs();
    if (period === "today") {
      const d = today.format("YYYY-MM-DD");
      return { startDate: d, endDate: d };
    }
    if (period === "week") {
      const endDate = today.format("YYYY-MM-DD");
      const startDate = today.subtract(6, "day").format("YYYY-MM-DD");
      return { startDate, endDate };
    }
    if (period === "month") {
      const endDate = today.format("YYYY-MM-DD");
      const startDate = today.subtract(1, "month").format("YYYY-MM-DD");
      return { startDate, endDate };
    }
    // 전체
    return {};
  };

  // 트래픽 소스 통계 조회 (도메인 통계 활용)
  const fetchTrafficStats = async (period = "today") => {
    try {
      setLoading(true);
      const range = getDateRange(period);
      const items = await dashboardAPI.getTrafficSource(range);

      const totalVisits = items.reduce((s, r) => s + (r.count || 0), 0) || 0;
      const traffic_sources = items.map((row) => ({
        source: row.domain === "Direct" ? DIRECT_LABEL : (row.domain || DIRECT_LABEL),
        count: row.count || 0,
        percentage:
          totalVisits === 0
            ? "0"
            : ((row.count || 0) / totalVisits * 100).toFixed(2),
      }));

      setTrafficStats({
        total_visits: totalVisits,
        traffic_sources,
      });
    } catch (error) {
      console.error("Failed to fetch traffic stats:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrafficStats(selectedPeriod);
  }, [selectedPeriod]);

  // 기간 변경 핸들러
  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
  };

  // 퍼센티지 내림차순으로 정렬된 소스 데이터 반환
  const getSortedSources = () => {
    return [...trafficStats.traffic_sources].sort((a, b) => {
      return parseFloat(b.percentage) - parseFloat(a.percentage);
    });
  };

  // 차트 데이터 생성
  const generateChartData = () => {
    if (trafficStats.traffic_sources.length === 0) {
      return {
        labels: ["데이터 없음"],
        datasets: [
          {
            label: "",
            data: [100],
            backgroundColor: ["#E0E0E0"],
            borderWidth: 0,
          },
        ],
      };
    }

    // 소스별 색상 매핑
    const sourceColors = {
      구글: "#4285F4",
      네이버: "#03CF5D",
      다음: "#FFCA1E",
      유튜브: "#C4302B",
      [DIRECT_LABEL]: "#333333",
    };

    // 정렬된 소스 데이터 가져오기
    const sortedSources = getSortedSources();

    const labels = sortedSources.map(
      (source) => source.source || DIRECT_LABEL
    );
    const data = sortedSources.map((source) => parseFloat(source.percentage));
    const backgroundColor = sortedSources.map(
      (source) => sourceColors[source.source || DIRECT_LABEL] || "#333333"
    );

    const chartData = {
      labels,
      datasets: [
        {
          label: "접속 통계",
          data,
          backgroundColor,
          borderWidth: 0,
        },
      ],
    };

    return chartData;
  };

  const data = generateChartData();
  const sortedSources = getSortedSources(); // 정렬된 데이터를 미리 생성

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            // const value = context.parsed;
            // 정렬된 데이터에서 해당 소스 찾기
            const source = sortedSources[context.dataIndex];
            return `${source?.count || 0}명`;
          },
        },
      },
      legend: {
        position: "right",
        display: true,
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          generateLabels: function (chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label, index) => {
                const dataset = data.datasets[0];
                const value = dataset.data[index];
                // 정렬된 데이터에서 해당 소스 찾기
                const source = sortedSources[index];
                return {
                  text: `${label} (${value}%)`,
                  fillStyle: dataset.backgroundColor[index],
                  strokeStyle: dataset.backgroundColor[index],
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
          접속 통계 <em>백분율</em>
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
              (총 {trafficStats.total_visits}명)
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
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}
