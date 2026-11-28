import { useEffect, useState } from "react";
import logo from "../../../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";

export default function Header({ onToggleSidebar }) {
  const navigate = useNavigate("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const doctorId = localStorage.getItem("doctorId");
      const designation = localStorage.getItem("designation");
      setIsLoggedIn(!!(token && doctorId && designation));
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const handelLogOut = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("doctorId");
      localStorage.removeItem("designation");
      localStorage.removeItem("branch");
      setIsLoggedIn(false);
      navigate("/");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="rf-header">
      <div className="rf-header-inner">
        <div className="rf-header-brand">
          <button
            className="btn-rf btn-ghost-rf btn-icon rf-menu-toggle"
            onClick={onToggleSidebar}
            aria-label="Toggle menu"
          >
            <i className="bi bi-list"></i>
          </button>
          <Link
            to="/maindashboard"
            className="rf-header-logo"
            onClick={() => navigate("/maindashboard")}
            style={{ cursor: "pointer" }}
          >
            {logo && <img alt="logo" src={logo} className="rf-logo-img" />}
            <span className="rf-header-title">Retina Flow</span>
          </Link>
        </div>

        <div className="rf-header-actions">
          <a
            href="/contact"
            className="btn-rf btn-ghost-rf btn-icon"
            aria-label="Contact"
          >
            <i className="bi bi-telephone-fill"></i>
          </a>
          {isLoggedIn && (
            <>
              <Link
                to="/profilepage"
                className="btn-rf btn-ghost-rf btn-icon"
                aria-label="Profile"
              >
                <i className="bi bi-person-circle"></i>
              </Link>
              <button
                className="btn-rf btn-outline-rf"
                onClick={handelLogOut}
                type="button"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
