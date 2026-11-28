import { useState } from "react";
import { postData, currentDate } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";

export default function Signup() {
  const [name, setName] = useState("");
  const [registed, setRegisted] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setConformPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("registed", registed);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("conformPassword", conformPassword);
    formData.append("created_at", currentDate());
    formData.append("updated_at", currentDate());

    try {
      var result = await postData("", formData);

      if (result.status) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Account created successfully",
          showConfirmButton: false,
          timer: 2000,
        });
      } else {
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Your work has not been saved",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "Something went wrong",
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
          <h2 className="text-center mb-3">Create Account</h2>
          <p className="text-center muted small mb-4">
            Join us today
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Registered As</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your role"
                value={registed}
                onChange={(e) => setRegisted(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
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

            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Re-enter password"
                value={conformPassword}
                onChange={(e) => setConformPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary-rf w-full mb-3"
              disabled={loading}
            >
              {loading ? "Creating..." : "Sign Up"}
            </button>
          </form>

          <p className="text-center small muted">
            Already have an account?{" "}
            <a href="/" className="text-primary-rf fw-medium">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
