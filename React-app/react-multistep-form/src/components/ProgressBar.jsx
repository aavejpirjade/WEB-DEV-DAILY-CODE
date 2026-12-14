function ProgressBar({ step }) {
  const progress = (step / 5) * 100;

  return (
    <div style={{ marginBottom: "25px" }}>
      <div
        style={{
          width: "100%",
          height: "10px",
          background: "#ddd",
          borderRadius: "20px",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "#2563eb",
            borderRadius: "20px",
            transition: "0.3s",
          }}
        ></div>
      </div>

      <p style={{ marginTop: "10px", textAlign: "center" }}>
        Step {step} of 5
      </p>
    </div>
  );
}

export default ProgressBar;