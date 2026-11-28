import { NavLink, useNavigate } from "react-router-dom";
import "./Layout.css";

export default function Sidebar({ isOpen = false, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("doctorId");
    localStorage.removeItem("designation");
    localStorage.removeItem("branch");
    onClose?.();
    window.location.href = "/";
  };

  const section = (title) => (
    <li className="sidebar-section" key={title}>
      <span>{title}</span>
    </li>
  );

  const navLink = (to, icon, label, exact = false) => (
    <li key={to}>
      <NavLink
        to={to}
        className={({ isActive }) => `sidebar-nav-link ${isActive ? "active" : ""}`}
        end={exact}
      >
        <i className={icon}></i>
        <span>{label}</span>
      </NavLink>
    </li>
  );

  return (
    <aside className={`sidebar ${isOpen ? "is-open" : ""}`}>
      <div className="sidebar-brand" onClick={() => navigate("/maindashboard")} style={{ cursor: "pointer" }}>
        <i className="bi bi-eye-fill me-2" style={{ color: "#ffd700" }}></i>
        <span>Retina Flow</span>
      </div>

      <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
        &times;
      </button>

      <ul className="sidebar-nav">
        {section("Dashboard & Appointments")}
        {navLink("/maindashboard", "bi bi-house-door", "Main Dashboard", true)}
        {navLink("/newappoint", "bi bi-calendar-plus", "New Appointment")}
        {navLink("/bookappoint", "bi bi-calendar-check", "Book Appointment")}
        {navLink("/registrationform", "bi bi-file-earmark-person", "Registration Form")}
        {navLink("/showallappoint", "bi bi-list-ul", "All Appointments")}

        {section("Doctors & Users")}
        {navLink("/adddoctor", "bi bi-person-plus", "Add Doctor")}
        {navLink("/displaydoctor", "bi bi-people", "Display Doctors")}
        {navLink("/userform", "bi bi-person-plus-fill", "Add User")}
        {navLink("/showuser", "bi bi-person-badge", "Show Users")}

        {section("Patients & Records")}
        {navLink("/patient", "bi bi-person", "Patient")}
        {navLink("/profilepage", "bi bi-person-circle", "Profile")}

        {section("Billing & Inventory")}
        {navLink("/contact", "bi bi-telephone-outbound", "Contact")}
        {navLink("/bill", "bi bi-receipt", "Bill")}
        {navLink("/addproduct", "bi bi-box", "Add Product")}
        {navLink("/showproduct", "bi bi-box-seam", "Show Products")}
        {navLink("/addcompany", "bi bi-building", "Add Company")}
        {navLink("/showcompany", "bi bi-buildings", "Show Companies")}

        <li style={{ marginTop: "auto", padding: "0.5rem 1.25rem", borderTop: "1px solid var(--rf-border)" }}>
          <button
            className="sidebar-nav-link text-danger"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-left"></i>
            <span>Logout</span>
          </button>
        </li>
      </ul>
    </aside>
  );
}
