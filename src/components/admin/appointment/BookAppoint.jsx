import { useState, useEffect, useContext } from "react";
import { postData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import MainContext from "../../../context/MainContext";

export default function BookAppoint() {
  const { allPatients, allDoctors } = useContext(MainContext);
  const [loading, setLoading] = useState(false);

  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    const body = { patientId: patient, doctorId: doctor, appointmentDate: date, appointmentTime: time };
    try {
      const result = await postData("appointment/v1/book", body);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Appointment booked", showConfirmButton: false, timer: 2000 });
        setPatient(""); setDoctor(""); setDate(""); setTime("");
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Booking failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const resetData = () => { setPatient(""); setDoctor(""); setDate(""); setTime(""); };

  return (
    <div className="registration-page">
      <div className="registration-header">
        <h2>Book Appointment</h2>
        <p className="muted small">Schedule a patient appointment</p>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} noValidate>
            <div className="grid-rf grid-cols-md gap-3 mb-4">
              <div className="mb-3">
                <label className="form-label">Select Patient</label>
                <select className="form-select" value={patient} onChange={(e) => setPatient(e.target.value)} required>
                  <option value="">Select Patient</option>
                  {allPatients?.map((p, i) => <option key={i} value={p.id}>{p.FullName}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Select Doctor</label>
                <select className="form-select" value={doctor} onChange={(e) => setDoctor(e.target.value)} required>
                  <option value="">Select Doctor</option>
                  {allDoctors?.map((d, i) => <option key={i} value={d.id}>{d.FullName}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Appointment Date</label>
                <input required type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Time</label>
                <input required type="time" className="form-control" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            </div>

            <div className="d-flex gap-2 justify-content-end">
              <button type="button" className="btn-rf btn-ghost-rf" onClick={resetData}>Cancel</button>
              <button type="submit" className="btn btn-primary-rf" disabled={loading}>
                {loading ? "Booking..." : "Book Now"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
