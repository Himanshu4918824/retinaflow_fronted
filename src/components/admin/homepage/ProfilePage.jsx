import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainContext from "../../../context/MainContext";

export default function DoctorProfile() {
  const navigate = useNavigate();
  const { getDoctorsDetail, DoctorDetail } = useContext(MainContext);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const id = localStorage.getItem("doctorId");
    getDoctorsDetail(id);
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

  const sessionHistory = [
    { patientName: "John Doe", dateTime: "Oct 28, 2023 - 10:00 AM", sessionType: "Follow-up", status: "Completed" },
    { patientName: "Jane Smith", dateTime: "Oct 25, 2023 - 02:30 PM", sessionType: "Initial Consultation", status: "Canceled" },
    { patientName: "Michael Johnson", dateTime: "Oct 22, 2023 - 11:00 AM", sessionType: "Routine Check-up", status: "Completed" },
  ];

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="flex flex-col">
          <h2 className="mb-1">Doctor Profile</h2>
          <p className="muted small">Manage your account details</p>
        </div>
        <button className="btn-rf btn-outline-rf" onClick={handelLogOut}>
          <i className="bi bi-box-arrow-left"></i> Log Out
        </button>
      </div>

      <div className="card-rf mb-4">
        <div className="card-body-rf d-flex flex-wrap align-items-center justify-between gap-3">
          <div className="flex flex-col">
            <h3 className="mb-1">{DoctorDetail?.FullName || "Doctor"}</h3>
            <p className="muted small">{DoctorDetail?.Designation || ""}</p>
          </div>
          <div className="text-end">
            <span className={`badge-rf bg-light-rf`}>ID: {DoctorDetail?.id || ""}</span>
          </div>
        </div>
      </div>

      <div className="grid-rf grid-cols-md gap-4">
        <div className="card-rf">
          <div className="card-header-rf">Personal Information</div>
          <div className="card-body-rf">
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <p className="muted">{DoctorDetail?.FullName || ""}</p>
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <p className="muted">{DoctorDetail?.email || ""}</p>
            </div>
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <p className="muted">{DoctorDetail?.Phone || ""}</p>
            </div>
            <div className="mb-3">
              <label className="form-label">Address</label>
              <p className="muted">{DoctorDetail?.Address || ""}</p>
            </div>
          </div>
        </div>

        <div className="card-rf">
          <div className="card-header-rf">Session History</div>
          <div className="card-body-rf">
            <div className="table-responsive-rf">
              <table className="table-rf">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Date & Time</th>
                    <th>Session Type</th>
                    <th style={{ width: 120 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sessionHistory.map((item, index) => (
                    <tr key={index}>
                      <td>{item.patientName}</td>
                      <td>{item.dateTime}</td>
                      <td>{item.sessionType}</td>
                      <td>
                        <span className={`badge-rf ${item.status === "Completed" ? "bg-success-rf text-white" : item.status === "Canceled" ? "bg-danger-rf text-white" : "bg-warning-rf text-white"}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
