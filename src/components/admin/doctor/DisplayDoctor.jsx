import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { currentDate, deleteData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";
import { useEffect } from "react";

export default function DisplayDoctor() {
  const { getAllDoctors, allDoctors } = useContext(MainContext);

  useEffect(() => {
    getAllDoctors();
  }, []);

  const navigate = useNavigate();
  const [showDialog, setShowDialog] = useState(false);
  const fileInputRef = useRef(null);

  const [doctorId, setDoctorId] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddrss] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [uploadReport, setUploadReport] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  const openDailog = (doctor) => {
    setShowDialog(true);
    setDoctorId(doctor?.id);
    setName(doctor?.FullName);
    setDepartment(doctor?.Department);
    setDesignation(doctor?.Designation);
    setMobile(doctor?.Phone);
    setEmail(doctor?.email);
    setAddrss(doctor?.Address);
    setState(doctor?.State);
    setCity(doctor?.City);
    setUploadReport(doctor?.uploadReport || "");
  };

  const closeDailog = () => {
    setShowDialog(false);
  };

  const DoctorForm = () => {
    return (
      <div className="modal-overlay-rf" onClick={closeDailog}>
        <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-rf">
            <h5>{doctorId ? "Edit Doctor" : "Add Doctor"}</h5>
            <button className="btn-close-rf" onClick={closeDailog}>
              &times;
            </button>
          </div>
          <div className="modal-body-rf">
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Full Name"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Department</label>
              <input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Department Name"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Designation</label>
              <input
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Designation Name"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Mobile no.</label>
              <input
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Mobile no."
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="form-control"
                placeholder="Enter Email"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Address</label>
              <input
                value={address}
                onChange={(e) => setAddrss(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Address"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">State</label>
              <input
                value={state}
                onChange={(e) => setState(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter State"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">City</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter City"
              />
            </div>
          </div>
          <div className="modal-footer-rf">
            <button
              type="button"
              className="btn-rf btn-ghost-rf"
              onClick={closeDailog}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn-rf btn-primary-rf"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Saving..." : doctorId ? "Update Doctor" : "Add Doctor"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("FullName", name);
      formData.append("Department", department);
      formData.append("Designation", designation);
      formData.append("Phone", mobile);
      formData.append("email", email);
      formData.append("Address", address);
      formData.append("State", state);
      formData.append("City", city);
      if (uploadReport) formData.append("uploadReport", uploadReport);

      if (doctorId) {
        await putData(`doctor/v1/update/${doctorId}`, formData);
        Swal.fire({ position: "top-end", icon: "success", title: "Doctor updated", showConfirmButton: false, timer: 2000 });
      } else {
        await postData("doctor/v1/create", formData);
        Swal.fire({ position: "top-end", icon: "success", title: "Doctor added", showConfirmButton: false, timer: 2000 });
      }
      closeDailog();
      getAllDoctors();
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Save failed", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const renderModal = () => {
    if (!showDialog) return null;
    return <>{DoctorForm()}</>;
  };

  const filterData = allDoctors.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item?.FullName?.toLowerCase().includes(term) ||
      item?.Phone?.toLowerCase().includes(term)
    );
  });

  return (
    <div>
      {renderModal()}

      {/* Page header */}
      <div className="d-flex flex-wrap align-items-center justify-between mb-4 gap-3">
        <div>
          <h2 className="mb-0">Doctors</h2>
          <p className="muted small">Manage doctor records</p>
        </div>

        <div className="input-group d-flex w-auto">
          <i className="bi bi-search text-muted"></i>
          <input
            type="text"
            placeholder="Search doctor name or phone..."
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          className="btn-rf btn-primary-rf"
          onClick={() => {
            setDoctorId("");
            setName(""); setDepartment(""); setDesignation("");
            setMobile(""); setEmail(""); setAddress(""); setState("");
            setCity(""); setUploadReport("");
            setShowDialog(true);
          }}
        >
          <i className="bi bi-person-plus"></i> Add Doctor
        </button>
      </div>

      <div className="table-responsive-rf">
        <table className="table-rf">
          <thead>
            <tr>
              <th style={{ width: 50 }}>SNo.</th>
              <th>Doctor Name</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Mobile no.</th>
              <th>Email</th>
              <th>Address</th>
              <th>State</th>
              <th>City</th>
              <th style={{ width: 120 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {allDoctors.length > 0 ? (
              filterData.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item.FullName}</td>
                  <td>{item.Department}</td>
                  <td>{item.Designation}</td>
                  <td>{item.Phone}</td>
                  <td>{item.email}</td>
                  <td>{item.Address}</td>
                  <td>{item.State}</td>
                  <td>{item.City}</td>
                  <td>
                    <div className="d-flex gap-2 justify-content-center">
                      <button
                        className="btn-rf btn-outline-rf btn-sm"
                        onClick={() => openDailog(item)}
                      >
                        Update
                      </button>
                      <button
                        className="btn-rf btn-danger-rf btn-sm"
                        onClick={() => {
                          if (
                            window.confirm("Delete this doctor?")
                          ) {
                            deleteData(`doctor/v1/delete/${item.id}`).then(() => {
                              getAllDoctors();
                            });
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="text-center py-4">
                  <div className="empty-state-rf" style={{ padding: 1 }}>
                    <i className="bi bi-people"></i>
                    <p className="mb-0">No doctors found</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
