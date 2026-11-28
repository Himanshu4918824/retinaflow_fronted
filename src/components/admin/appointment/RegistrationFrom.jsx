import { useState } from "react";
import { currentDate, postData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";

export default function RegistrationFrom() {
  const [name, setName] = useState("");
  const [MobileNumber, setMobileNumber] = useState("");
  const [Emgr_mobile_no, setEmgr_mobile_no] = useState(MobileNumber);
  const [gender, setGender] = useState("");
  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [reffered, setReffered] = useState("");
  const [insurance, setInsurance] = useState("");
  const [Branch, setBranch] = useState(localStorage.getItem("branch") || "");
  const [Blood_group, setBloodGroup] = useState("NULL");
  const [loading, setLoading] = useState(false);

  const resetData = () => {
    setName("");
    setMobileNumber("");
    setGender("");
    setDate("");
    setAddress("");
    setState("");
    setCity("");
    setReffered("");
    setInsurance("");
    setBloodGroup("NULL");
  };

  const handleSubmit = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("FullName", name);
    formData.append("Phone", MobileNumber);
    formData.append("Gender", gender);
    formData.append("DOB", new Date(date).toISOString());
    formData.append("Address", address);
    formData.append("State", state);
    formData.append("City", city);
    formData.append("Reffered_by", reffered);
    formData.append("Insurance", insurance);
    formData.append("Blood_group", Blood_group);
    formData.append("Branch", Branch);
    formData.append("Emgr_mobile_no", Emgr_mobile_no);

    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });

    try {
      const result = await postData("patient/v1/patient/NewPatient", formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Patient registered successfully", showConfirmButton: false, timer: 2000 });
        resetData();
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Registration failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration-page">
      <div className="registration-header">
        <h2>Patient Registration</h2>
        <p className="muted small">Register a new patient</p>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} noValidate>
            <div className="grid-rf grid-cols-md gap-3 mb-4">
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input required type="text" className="form-control" placeholder="Enter full name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Mobile Number</label>
                <input required type="tel" className="form-control" placeholder="Enter mobile" value={MobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Gender</label>
                <select className="form-select" value={gender} onChange={(e) => setGender(e.target.value)} required>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Date of Birth</label>
                <input required type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea required className="form-control" placeholder="Enter address" rows={2} value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">State</label>
                <input required type="text" className="form-control" placeholder="State" value={state} onChange={(e) => setState(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">City</label>
                <input required type="text" className="form-control" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Blood Group</label>
                <select className="form-select" value={Blood_group} onChange={(e) => setBloodGroup(e.target.value)}>
                  <option value="NULL">NULL</option>
                  <option value="O_NEG">O-</option>
                  <option value="O_POS">O+</option>
                  <option value="A_POS">A+</option>
                  <option value="A_NEG">A-</option>
                  <option value="B_POS">B+</option>
                  <option value="B_NEG">B-</option>
                  <option value="AB_POS">AB+</option>
                  <option value="AB_NEG">AB-</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Referred By</label>
                <input type="text" className="form-control" placeholder="Referred by" value={reffered} onChange={(e) => setReffered(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Insurance</label>
                <textarea className="form-control" placeholder="Insurance details" rows={2} value={insurance} onChange={(e) => setInsurance(e.target.value)} />
              </div>
            </div>

            <div className="d-flex gap-2 justify-content-end">
              <button type="button" className="btn-rf btn-ghost-rf" onClick={resetData}>Cancel</button>
              <button type="submit" className="btn btn-primary-rf" disabled={loading}>
                {loading ? "Registering..." : "Register Now"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
