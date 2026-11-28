import { useNavigate } from "react-router-dom";
import logo from "../../../assets/logo.png";

export default function Dash() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("doctorId");
    localStorage.removeItem("designation");
    navigate("/");
  };

  const statButtons = [
    "Reception [0]",
    "Refraction [0]",
    "Consultation [0]",
    "Investigation [0]",
    "Pharmacy [0]",
    "Optical [0]",
    "Counselling [0]",
  ];

  return (
    <div className="dash-page" style={{ minHeight: "100vh", background: "#f4f6f8" }}>

      <header
        className="dash-header"
        style={{
          background: "#141414",
          color: "#fff",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          className="dash-brand"
          onClick={() => navigate("/maindashboard")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}
        >
          <img src={logo} alt="logo" style={{ width: 40, height: 40 }} />
          <span style={{ fontSize: "20px", fontWeight: "bold", color: "#ffd700" }}>
            Retina Flow
          </span>
        </div>

        <div className="dash-header-actions" style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <i className="bi bi-telephone-fill" style={{ fontSize: "24px", color: "#ffd700", cursor: "pointer" }}></i>
          <i className="bi bi-person-circle" style={{ fontSize: "24px", color: "#ffd700", cursor: "pointer" }}></i>
          <i
            className="bi bi-box-arrow-right"
            style={{ fontSize: "24px", color: "#ffd700", cursor: "pointer" }}
            onClick={handleLogout}
          ></i>
        </div>
      </header>

      <div className="dash-content" style={{ padding: "1.5rem", background: "#f4f6f8", minHeight: "calc(100vh - 64px)" }}>
        <div className="dash-header-content" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h1 style={{ margin: 0, fontSize: "28px", color: "#141414" }}>Patient Dashboard</h1>
          <div
            className="dash-search"
            style={{
              display: "flex",
              alignItems: "center",
              background: "#e2e2e2",
              borderRadius: "20px",
              padding: "6px 16px",
              width: "260px",
            }}
          >
            <i className="bi bi-search" style={{ color: "#666", marginRight: "8px" }}></i>
            <input
              type="text"
              placeholder="Search Here.."
              style={{ border: "none", background: "transparent", outline: "none", color: "#333" }}
            />
          </div>
        </div>

        <div className="dash-stats" style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "1rem" }}>
          {statButtons.map((stat, i) => (
            <button
              key={i}
              style={{
                padding: "6px 14px",
                background: "#8a8a8a",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              {stat}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          <button
            style={{
              padding: "6px 14px",
              background: "#8a8a8a",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            Miscellaneous [0]
          </button>
          <button
            style={{
              padding: "6px 16px",
              background: "#ffc107",
              color: "#141414",
              border: "none",
              borderRadius: "4px",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Registration / Book Appointment
          </button>
          <select
            style={{
              padding: "6px 12px",
              background: "#fff",
              border: "1px solid #ccc",
              borderRadius: "4px",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            <option>-Select-Branch-</option>
          </select>
        </div>

        <div
          className="dash-table-card"
          style={{
            background: "#fff",
            border: "1px solid #dee2e6",
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          <table className="table table-bordered" style={{ fontSize: "13px", width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ background: "#f1f1f1" }}>
              <tr>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Seq</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>MRD ID</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Patient Name</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Status</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Sex/Age</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Appointment Id</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Date</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Time</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Contact</th>
                <th style={{ padding: "8px", border: "1px solid #dee2e6", textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="10" style={{ padding: "20px", textAlign: "center", color: "#666" }}>
                  No Data Available
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ padding: "12px", textAlign: "center", color: "#666", fontSize: "13px" }}>
            No more data to load
          </div>
        </div>
      </div>

    </div>
  );
}