

import { useEffect, useState } from "react";
import logo from "../../../assets/logo.png";
import "./Menubar.css";
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";

export default function Header({show})
 {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate('')
  useEffect(() => {
    // Check login status on mount
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const doctorId = localStorage.getItem("doctorId");
      const designation = localStorage.getItem("designation");

      setIsLoggedIn(!!(token && doctorId && designation));
    };

    // Initial check
    checkAuth();

    // Listen for storage changes (e.g. logout/login from another tab)
    window.addEventListener("storage", checkAuth);

    // Cleanup listener
    return () => window.removeEventListener("storage", checkAuth);
  }, []);



  const handelLogOut = () => {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('doctorId');
      localStorage.removeItem('designation');
      localStorage.removeItem('branch');
      setIsLoggedIn(false);
      navigate('/');
    } catch (e) {
      console.error(e)
    }
  }


  return (
    <div>
      {/* Header Top Bar */}
      <div style={{ background: '#141414ff', color: "black", width: "100%", height: "70px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px", }}  >

        <div style={{ display: "flex", alignItems: "center" }}>
          <img alt="logo2" src={logo} style={{ width: 90, height: 90 ,background:'transparent'}} />
          <div onClick={()=>navigate('/mainDashboard')} style={{ fontSize: "clamp(16px, 3vw, 24px)", fontWeight: "bold", marginLeft: 10 , cursor:"pointer", color:'goldenrod' }}>
            Retina Flow
          </div>

        </div>


        <div className="d-none d-lg-flex align-items-center">
          <a href="/contact" className="btn text-dark me-2">
            <i className="bi bi-telephone-fill" style={{ fontSize: 24,color:'goldenrod' }}></i>
          </a>
          {isLoggedIn && (
            <>
              <Link to="/profilepage" className="btn text-dark">
                <i className="bi bi-person-circle" style={{ fontSize: 24, color:'goldenrod' }}></i>
              </Link>
              <button className="btn d-lg-block d-none" onClick={handelLogOut} type="button">
                <i className="bi bi-box-arrow-left" style={{ fontSize: 30, color:'goldenrod' }}></i>
              </button>
            </>
          )
          }
        </div>


        {/* Bootstrap Hamburger Icon for small screens */}
        <button
          className="btn d-lg-none noPrint"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileMenu"
          aria-controls="mobileMenu"
        >
          <i className="bi bi-list" style={{ fontSize: 30, color: "goldenrod" }}></i>
        </button>
      </div>


    </div>
  );
}