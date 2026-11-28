import { useState, useRef } from "react";
import { currentDate, postData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function AddDoctor() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [Pwd, setPwd] = useState("");
  const [Gender, setGender] = useState("");
  const [area, setArea] = useState("");
  const [uploadReport, setUploadReport] = useState("");
  const fileInputRef = useRef(null);

  const handleSubmit = async () => {
    setLoading(true);
    const body = {
      FullName: name,
      Department: department,
      Designation: designation,
      Phone: mobile,
      email: email,
      Address: address,
      State: state,
      City: city,
      Password: Pwd,
      branch: area,
      Gender: Gender,
    };
    try {
      const response = await postData("doctor/api/v1/addDoctor", body);
      localStorage.setItem("branch", response.branch);
      if (response.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Doctor added successfully", showConfirmButton: false, timer: 2000 });
        navigate("/displaydoctor");
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Failed to add doctor", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const resetData = () => {
    setName(""); setDepartment(""); setDesignation(""); setMobile(""); setEmail("");
    setAddress(""); setState(""); setCity(""); setUploadReport(""); setGender("");
    setArea(""); setPwd("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="registration-page">
      <div className="registration-header">
        <div className="flex justify-between align-items-center">
          <div>
            <h2>Add Doctor</h2>
            <p className="muted small">Add a new doctor to the system</p>
          </div>
          <button className="btn-rf btn-outline-rf btn-sm" onClick={() => navigate("/displaydoctor")}>
            <i className="bi bi-people"></i> Show Doctor List
          </button>
        </div>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} noValidate>
            <div className="grid-rf grid-cols-md gap-3 mb-4">
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="form-control" placeholder="Enter Full Name" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Department</label>
                <input value={department} onChange={(e) => setDepartment(e.target.value)} type="text" className="form-control" placeholder="Enter Department" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Designation</label>
                <input value={designation} onChange={(e) => setDesignation(e.target.value)} type="text" className="form-control" placeholder="Enter Designation" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Mobile no.</label>
                <input value={mobile} onChange={(e) => setMobile(e.target.value)} type="text" className="form-control" placeholder="Enter Mobile no." required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" placeholder="Enter Email Address" />
              </div>
              <div className="mb-3">
                <label className="form-label">Gender</label>
                <select className="form-select" value={Gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Address</label>
                <input value={address} onChange={(e) => setAddress(e.target.value)} type="text" className="form-control" placeholder="Enter Address" />
              </div>
              <div className="mb-3">
                <label className="form-label">State</label>
                <input value={state} onChange={(e) => setState(e.target.value)} type="text" className="form-control" placeholder="Enter State" />
              </div>
              <div className="mb-3">
                <label className="form-label">City</label>
                <input value={city} onChange={(e) => setCity(e.target.value)} type="text" className="form-control" placeholder="Enter City" />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input value={Pwd} onChange={(e) => setPwd(e.target.value)} type="password" className="form-control" placeholder="Enter Password" />
              </div>
              <div className="mb-3">
                <label className="form-label">Branch / Area</label>
                <input value={area} onChange={(e) => setArea(e.target.value)} type="text" className="form-control" placeholder="Enter Area" />
              </div>
              <div className="mb-3">
                <label className="form-label">Upload Report</label>
                <input ref={fileInputRef} className="form-control" type="file" id="formFile" onChange={(e) => setUploadReport(e.target.files[0])} />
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
