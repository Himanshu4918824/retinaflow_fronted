import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { postData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [DocId, setDocId] = useState(localStorage.getItem("doctorId"));
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (DocId && token) {
      navigate("/dash");
    }
  }, [DocId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = { email, password };
      const result = await postData("doctor/api/v1/login", data);
      const token = `Bearer ${result.data.token}`;
      localStorage.setItem("token", token);
      localStorage.setItem("doctorId", result.data.id);
      localStorage.setItem("designation", result.data.designation);

      if (result.id !== "") {
        navigate("/dash");
      } else {
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Credentials Incorrect",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "Credentials Incorrect",
        showConfirmButton: false,
        timer: 2000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page-body">
        <div className="auth-card card-rf">
          <div className="auth-brand text-center mb-3">
            <span className="fw-bold fs-4 text-primary-rf">Retina Flow</span>
          </div>
          <h2 className="text-center mb-3">Login</h2>
          <p className="text-center muted small mb-4">
            Sign in to your account
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary-rf w-full mb-3"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="text-center small muted mt-2">
            Don't have an account?{" "}
            <a href="/signup" className="text-primary-rf fw-medium">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
