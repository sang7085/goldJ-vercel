import React from "react";

const LoadingSpinner = ({ message = "로딩 중..." }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        color: "white",
        fontSize: "18px",
        zIndex: 9999,
      }}
    >
      {message}
    </div>
  );
};

export default LoadingSpinner;
