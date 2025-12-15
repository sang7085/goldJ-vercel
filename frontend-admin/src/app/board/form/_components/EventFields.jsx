import Image from "next/image";

export default function EventFields({ formData, handleInputChange }) {
  return (
    <>
      <div className="write_box">
        <div className="write_title">
          <span>
            <Image
              src="/calendar.png"
              alt="사용기간"
              width={24}
              height={24}
            />
          </span>
          <p className="f_500">이벤트 기간</p>
        </div>
        <div className="write_text">
          <div
            style={{ display: "flex", gap: "10px", alignItems: "center" }}
          >
            <input
              type="date"
              name="etc1"
              value={formData.etc1}
              onChange={handleInputChange}
              style={{ maxWidth: "150px" }}
            />
            <span style={{ color: "#6d6b77" }}>~</span>
            <input
              type="date"
              name="etc2"
              value={formData.etc2}
              onChange={handleInputChange}
              style={{ maxWidth: "150px" }}
            />
          </div>
        </div>
      </div>
    </>
  );
}


