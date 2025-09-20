// components/Loader.js
export function Loader() {
  return (
    <div
      style={{
        position: "fixed",       // 🔹 overlay on the whole screen
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0, 0, 0, 0.61)", // 🔹 semi-transparent background
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,            // 🔹 make sure it stays above everything
      }}
    >
      <div className="spinner" />
      <style>
        {`
          .spinner {
            width: 48px;
            height: 48px;
            border: 4px solid #ccc;
            border-top: 4px solid #333;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
