
import {
  FaUser,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaCog,
  FaCheckCircle,
} from "react-icons/fa";



function Sidebar({ step, setStep }) {
  const menu = [
    { id: 1, title: "Personal Info", icon: <FaUser /> },
    { id: 2, title: "Address", icon: <FaMapMarkerAlt /> },
    { id: 3, title: "Education", icon: <FaGraduationCap /> },
    { id: 4, title: "Preferences", icon: <FaCog /> },
    { id: 5, title: "Review", icon: <FaCheckCircle /> },
  ];

  return (
    <div className="sidebar">
      <h2>Registration</h2>

      {menu.map((item) => (
        <div
          key={item.id}
          className={`sidebar-item ${
            step === item.id ? "active" : ""
          }`}
          onClick={() => setStep(item.id)}
        >
          <span>{item.icon}</span>
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;