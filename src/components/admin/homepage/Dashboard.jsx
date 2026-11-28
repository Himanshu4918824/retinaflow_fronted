import { useEffect, useState } from "react";
import DoctorConcern from "./DoctorConcern";
import Patient from "./Patient";
import PatientHistory from "./PatientHistory";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";
import { useParams, useNavigate } from "react-router-dom";
import PrintHeader from "./PrintHeader";
import "./MainPrint.css";

export default function DashBoard() {
  const navigate = useNavigate();

  const {
    patientData,
    getPatientData,
    SetP_id,
    SetAid,
    DoctorDetail,
    getDoctorsDetail,
    changeStatus,
    getAptStatus,
  } = useContext(MainContext);
  const { id, Aid } = useParams();
  const [status, setStatus] = useState("");

  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [selectedPrintFields, setSelectedPrintFields] = useState({
    complaints: true,
    history: true,
    diagnosis: true,
    allegries: true,
    report: true,
    medicine: true,
    vision: true,
    refraction: true,
    surgery: true,
    investigation: true,
    advice: true,
    anterior: true,
    posterior: true,
  });

  const openPrintModal = () => setPrintModalOpen(true);
  const closePrintModal = () => setPrintModalOpen(false);

  const togglePrintField = (field) => {
    setSelectedPrintFields((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePrint = () => {
    if (!Object.values(selectedPrintFields).some(Boolean)) return;
    closePrintModal();
    setTimeout(() => {
      window.print();
    }, 200);
  };

  useEffect(() => {
    getPatientData(`patient/v1/patient/${id}/${Aid}`);
    getDoctorsDetail(localStorage.getItem("doctorId"));
    SetP_id(id);
    SetAid(Aid);
    getAptStatus(Aid).then((status) => {
      setStatus(status.status);
    }).catch((e) => {
      console.log(e);
    });
  }, [id, Aid]);

  const refreshDashboard = () => {
    getPatientData(`patient/v1/patient/${id}/${Aid}`);
    getDoctorsDetail(localStorage.getItem("doctorId"));
    getAptStatus(Aid).then((status) => {
      setStatus(status.status);
    }).catch((e) => {
      console.log(e);
    });
  };

  let data = [
    "send", "History", "Primary", "Opto", "Remakrs", "Summary", "Procedure",
    "Proc. Summ.", "Document", "Post-Op", "Prog.Note", "IP Medicine",
    "IOG Graphs", "OC", "OT Check", "Drawing", "Drawing Summ.", "Template",
    "T.C.",
  ];

  const showButton = () => {
    return data.map((item, i) => (
      <button key={i} className="btn-rf btn-outline-rf btn-sm">
        {item}
      </button>
    ));
  };

  const handleStatusChange = async (id, status) => {
    await changeStatus(id, status);
    refreshDashboard();
  };

  return (
    <div className="patient-record-page">
      {/* Page header */}
      <div className="d-flex flex-wrap align-items-center justify-between mb-4 gap-3">
        <div className="flex flex-col">
          <button
            type="button"
            className="btn-rf btn-ghost-rf btn-sm"
            onClick={() => navigate("/maindashboard")}
          >
            <i className="bi bi-arrow-left"></i> Back
          </button>
          <h2 className="mb-1">Patient Record</h2>
          <p className="muted small">
            MRD: {patientData?.P_id || ""} &nbsp;|&nbsp; Appointment: {Aid || ""}
          </p>
        </div>

        <div className="input-group d-flex w-auto">
          <label className="form-label small mb-0 me-2">Status</label>
          <select
            className="form-select"
            value={status}
            onChange={(e) => handleStatusChange(Aid, e.target.value)}
            style={{ width: 170 }}
          >
            <option value="Reception">Reception</option>
            <option value="Refraction">Refraction</option>
            <option value="Consultation">Consultation</option>
            <option value="Investigation">Investigation</option>
            <option value="Pharmacy">Pharmacy</option>
            <option value="Optical">Optical</option>
            <option value="Councelling">Councelling</option>
            <option value="Miscellaneous">Miscellaneous</option>
          </select>
        </div>

        <div className="d-flex align-items-center gap-2">
          <span className={`badge-rf ${statusBadge(status)}`}>{status}</span>
          <button className="btn-rf btn-outline-rf" onClick={openPrintModal}>
            <i className="bi bi-printer"></i> Print
          </button>
        </div>
      </div>

      {printModalOpen && (
        <div className="modal-overlay-rf" onClick={closePrintModal}>
          <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-rf">
              <h5>Select Fields Which You Want To Print</h5>
              <button className="btn-close-rf" onClick={closePrintModal}>
                &times;
              </button>
            </div>
            <div className="modal-body-rf">
              <div className="grid-rf grid-cols-lg gap-2">
                {Object.entries(selectedPrintFields).map(([field, checked]) => (
                  <label
                    key={field}
                    className="form-check d-block cursor-pointer"
                  >
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`${field}Check`}
                      checked={checked}
                      onChange={() => togglePrintField(field)}
                    />
                    <span className="form-check-label">
                      {field.charAt(0).toUpperCase() + field.slice(1)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div className="modal-footer-rf">
              <button
                type="button"
                className="btn-rf btn-ghost-rf"
                onClick={closePrintModal}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-rf btn-success-rf"
                onClick={handlePrint}
                disabled={!Object.values(selectedPrintFields).some(Boolean)}
              >
                Print
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick action buttons */}
      <div className="mb-4 flex flex-wrap gap-2">
        {showButton()}
      </div>

      {/* Components in 3 columns */}
      <div className="grid-rf grid-cols-lg gap-4">
        <div className="card-rf">
          <DoctorConcern
            onRefresh={refreshDashboard}
            selectedPrintFields={selectedPrintFields}
          />
        </div>
        <div className="card-rf">
          <PatientHistory
            onRefresh={refreshDashboard}
            selectedPrintFields={selectedPrintFields}
          />
        </div>
        <div className="card-rf">
          <Patient
            onRefresh={refreshDashboard}
            selectedPrintFields={selectedPrintFields}
          />
        </div>
      </div>
    </div>
  );
}

function statusBadge(status) {
  switch ((status || "").toLowerCase()) {
    case "consultation": return "bg-info-rf text-white";
    case "refraction": return "bg-primary-rf text-white";
    case "investigation": return "bg-warning-rf text-white";
    case "pharmacy": return "bg-success-rf text-white";
    case "reception": return "bg-secondary-rf text-white";
    default: return "bg-light-rf text-secondary";
  }
}
