import { useEffect, useState, useContext } from "react";
import Patient from "./Patient";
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
    const doctorId = localStorage.getItem("doctorId");
    if (doctorId) {
      getDoctorsDetail(doctorId);
    }
    SetP_id(id);
    SetAid(Aid);
    getAptStatus(Aid)
      .then((res) => {
        if (res?.status) setStatus(res.status);
      })
      .catch((e) => {
        console.log(e);
      });
  }, [id, Aid]);

  const refreshDashboard = () => {
    getPatientData(`patient/v1/patient/${id}/${Aid}`);
    const doctorId = localStorage.getItem("doctorId");
    if (doctorId) {
      getDoctorsDetail(doctorId);
    }
    getAptStatus(Aid)
      .then((res) => {
        if (res?.status) setStatus(res.status);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  const handleStatusChange = async (appointmentId, nextStatus) => {
    setStatus(nextStatus);
    await changeStatus(appointmentId, nextStatus);
    refreshDashboard();
  };

  return (
    <div className="dashboard-encounter-root">
      <div className="print-only">
        <PrintHeader
          Name={patientData?.FullName || ""}
          Age={patientData?.Age || ""}
          DOB={patientData?.Dob || ""}
          MRDNo={patientData?.id || id || ""}
          AppointmentNo={Aid || ""}
          Date={
            patientData?.Latest_Apt_Date
              ? new Date(patientData.Latest_Apt_Date).toLocaleDateString()
              : new Date().toLocaleDateString()
          }
          DrName={DoctorDetail?.FullName || ""}
        />
      </div>

      <Patient
        onRefresh={refreshDashboard}
        selectedPrintFields={selectedPrintFields}
        status={status}
        onStatusChange={(nextStatus) => handleStatusChange(Aid, nextStatus)}
        onOpenPrint={openPrintModal}
        onBack={() => navigate("/maindashboard")}
        patientIdParam={id}
        appointmentIdParam={Aid}
      />

      {printModalOpen && (
        <div className="modal-overlay-rf" onClick={closePrintModal}>
          <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-rf">
              <h5>Select Sections to Print</h5>
              <button
                type="button"
                className="btn-close-rf"
                onClick={closePrintModal}
                aria-label="Close print options"
              >
                &times;
              </button>
            </div>
            <div className="modal-body-rf">
              <div className="grid-rf grid-cols-lg gap-2">
                {Object.entries(selectedPrintFields).map(([field, checked]) => (
                  <label key={field} className="form-check cursor-pointer">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`${field}Check`}
                      checked={checked}
                      onChange={() => togglePrintField(field)}
                    />
                    <span className="form-check-label">
                      {field === "allegries"
                        ? "Allergies"
                        : field.charAt(0).toUpperCase() + field.slice(1)}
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
                className="btn-rf btn-primary-rf"
                onClick={handlePrint}
                disabled={!Object.values(selectedPrintFields).some(Boolean)}
              >
                <i className="bi bi-printer"></i> Print Selected
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
