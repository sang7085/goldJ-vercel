import Visitors from "@/components/dashboard/Visitors";
import TrafficSource from "@/components/dashboard/TrafficSource";
import PageView from "@/components/dashboard/PageView";
import TimeOnSite from "@/components/dashboard/TimeOnSite";
import Reserve from "@/components/dashboard/Reserve";
export default function Home() {
  return (
    <div className="cont_box">
      <h2 className="adm_sec_title title"></h2>
      {/* 방문자 현황 */}
      <div className="cont_layout_2">
        <Visitors />
        <TrafficSource />
      </div>
      <div className="cont_layout_2">
        <PageView />
        <TimeOnSite />
      </div>
      {/* <h2 className="adm_sec_title title">예약 현황</h2> */}
      <div className="cont_layout_1">
        <Reserve />
      </div>
    </div>
  );
}
