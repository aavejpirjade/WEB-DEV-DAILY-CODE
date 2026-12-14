function Badge({ text }) {
  return (
    <span
      style={{
        backgroundColor: "#007bff",
        color: "black",
        padding: "8px 15px",
        borderRadius: "20px",
        margin: "10px",
        display: "inline-block",
        border: "2px solid skyblue",
      }}
    >
      {text}
    </span>
  );
}

export default Badge;