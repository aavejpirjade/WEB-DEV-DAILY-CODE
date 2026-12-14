import { useState } from "react";

function ProfileCard({
  name = "Unknown User",
  role = "Student",
  isVerified = false,
}) {
  const [follow, setFollow] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "20px",
        margin: "15px",
        width: "250px",
        textAlign: "center",
      }}
    >
      <h2>{name}</h2>

      <p>
        <strong>Role:</strong> {role}
      </p>

      <p>
        Status: {isVerified ? "✅ Verified" : "❌ Not Verified"}
      </p>

      <button onClick={() => setFollow(!follow)}>
        {follow ? "Following" : "Follow"}
      </button>
    </div>
  );
}

export default ProfileCard;