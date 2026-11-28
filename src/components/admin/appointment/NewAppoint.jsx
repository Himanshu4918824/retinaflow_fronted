import { useState } from "react";
import RegistrationFrom from "../appointment/RegistrationFrom";
import BookAppoint from "../appointment/BookAppoint";

export default function NewAppoint() {
  const [modalPage, setModalPage] = useState("registration");

  const showPage = (props) => {
    if (props === "registration") {
      return <div><RegistrationFrom /></div>;
    }
    else if (props === "bookappoint") {
      return <div><BookAppoint /></div>;
    }
    return null;
  };

  return (
    <div className="appointments-page">
      <div className="appointments-header">
        <h2>Appointments</h2>
        <p className="muted">Manage patient registration and bookings</p>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          className={`btn-rf btn-outline-rf ${modalPage === "registration" ? "bg-primary-rf text-white border-primary-rf" : ""}`}
          onClick={() => setModalPage("registration")}
        >
          <i className="bi bi-file-earmark-person"></i> Registration
        </button>
        <button
          className={`btn-rf btn-outline-rf ${modalPage === "bookappoint" ? "bg-primary-rf text-white border-primary-rf" : ""}`}
          onClick={() => setModalPage("bookappoint")}
        >
          <i className="bi bi-calendar-check"></i> Book Appointment
        </button>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          {showPage(modalPage)}
        </div>
      </div>
    </div>
  );
}
