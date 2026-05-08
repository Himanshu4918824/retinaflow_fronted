import { useState } from "react";
import { postData, currentDate } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import Header from "../homepage/Header";

export default function OrganizationForm() {

  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", name);
    formData.append("organization_name", orgName);
    formData.append("email", email);
    formData.append("password", password);
    formData.append('confirmpassword',confirmPassword)
    formData.append("address", address);
    formData.append("created_at", currentDate());
    formData.append("updated_at", currentDate());

    const result = await postData("", formData);

    if (result.status) {
      Swal.fire({
        icon: "success",
        title: "Signup Successful",
        timer: 2000,
        showConfirmButton: false,
      });

      setName("");
      setOrgName("");
      setEmail("");
      setPassword("");
      setAddress("");
    } else {
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
      });
    }
  };

  return (
    <div>
      <Header />

      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh",background:'#fff' }} >
        <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "400px" }}>
          <h3 className="text-center mb-4">Organization Signup</h3>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Owner Name" value={name} onChange={(e) => setName(e.target.value)}/>
            </div>

            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Hospital Name" value={orgName} onChange={(e) => setOrgName(e.target.value)}/>
            </div>

            <div className="mb-3">
              <input type="email" className="form-control" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            </div>

            <div className="mb-3">
              <input type="password" className="form-control" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="mb-3">
              <input type="password" className="form-control" placeholder="Re-enter Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>

            <div className="mb-3">
              <textarea className="form-control" placeholder="Hospital Address" value={address} onChange={(e) => setAddress(e.target.value)}/>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Sign Up
            </button>

            <p className="text-center mt-3">
              Already have an account?
              <a href="#" className="ms-1 text-decoration-none">
                Login
              </a>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}