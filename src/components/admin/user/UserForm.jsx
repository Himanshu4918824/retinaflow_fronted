import { useState } from "react";
import { postData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";

export default function UserForm() {
  const [role, setRole] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [passwoard, setPasswoard] = useState("");
  const [confirmPasswoard, setConfirmPasswoard] = useState("");
  const [staff, setStaff] = useState("");
  const [empStatus, setEmpStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("role", role);
    formData.append("employeeId", employeeId);
    formData.append("name", name);
    formData.append("mobile", mobile);
    formData.append("passwoard", passwoard);
    formData.append("confirmPasswoard", confirmPasswoard);
    formData.append("staff", staff);
    formData.append("empStatus", empStatus);

    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });

    try {
      const result = await postData("/", formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "User created successfully", showConfirmButton: false, timer: 2000 });
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "User creation failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  function resetData() {
    setRole(""); setEmployeeId(""); setName(""); setMobile("");
    setPasswoard(""); setConfirmPasswoard(""); setStaff(""); setEmpStatus("");
  }

  return (
    <div className="registration-page">
      <div className="registration-header">
        <h2>Add User</h2>
        <p className="muted small">Create a new system user</p>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid-rf grid-cols-md gap-3 mb-4">
              <div className="mb-3">
                <label className="form-label">Role</label>
                <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="">Select Role</option>
                  <option value="Super Admin">Super Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="EDF Staff">EDF Staff</option>
                  <option value="App User">App User</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Employee Id</label>
                <input value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} type="text" className="form-control" placeholder="Enter Employee Id" />
              </div>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="form-control" placeholder="Enter Full Name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Mobile no.</label>
                <input value={mobile} onChange={(e) => setMobile(e.target.value)} type="text" className="form-control" placeholder="Enter Mobile no." />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input value={passwoard} onChange={(e) => setPasswoard(e.target.value)} type="password" className="form-control" placeholder="Enter Password" />
              </div>
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input value={confirmPasswoard} onChange={(e) => setConfirmPasswoard(e.target.value)} type="password" className="form-control" placeholder="Confirm Password" />
              </div>
              <div className="mb-3">
                <label className="form-label">Staff</label>
                <select className="form-select" value={staff} onChange={(e) => setStaff(e.target.value)}>
                  <option value="">Select Staff</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Employee Status</label>
                <select className="form-select" value={empStatus} onChange={(e) => setEmpStatus(e.target.value)}>
                  <option value="">Select Status</option>
                  <option value="Enabled">Enabled</option>
                  <option value="Disabled">Disabled</option>
                </select>
              </div>
            </div>

            <div className="d-flex gap-2 justify-content-end">
              <button type="button" className="btn-rf btn-ghost-rf" onClick={resetData}>Cancel</button>
              <button type="submit" className="btn btn-primary-rf" disabled={loading}>
                {loading ? "Saving..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
