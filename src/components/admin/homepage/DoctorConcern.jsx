import { useState } from "react";
import Complaint from '../forms/Complaint';
import History from '../forms/History';
import Allegries from '../forms/Complaint';
import Diagnosis from '../forms/Diagnosis';
import Doctor from '../forms/Doctor';
import Treatment from '../forms/Advice';
import Advice from "../forms/Advice";
import Report from '../forms/Report';
import Medicine from '../forms/Medicine';
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function DoctorConcern({ onRefresh, selectedPrintFields }) {
  const [showDialog, setShowDialog] = useState(false);
  const [selectedID, setSelectedID] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [modalPage, setModalPage] = useState("");
  const { diagnosisList, histroy, complaint, PatientReports, allergies, deleteComplaint, deleteHistroy, deleteDiagnosis } = useContext(MainContext);
  const [printSection, setPrintSection] = useState(null);
  const isPrintable = (sectionId) => selectedPrintFields ? selectedPrintFields[sectionId] : printSection === sectionId;
  const serverURL = import.meta.env.VITE_Server_files_url || "http://localhost:8001";

  const openDialog = (e, id = null, index = null) => {
    setShowDialog(true);
    setSelectedID(id);
    setSelectedIndex(index);
    setModalPage(e);
  };

  const closeDialog = () => setShowDialog(false);

  const showPage = (props) => {
    if (props === "Complaints") {
      return <div><Complaint stat='complaint' onClose={closeDialog} index={selectedIndex} onRefresh={onRefresh} /></div>;
    }
    else if (props === "History") {
      return <div><History onClose={closeDialog} onRefresh={onRefresh} index={selectedIndex} /></div>;
    }
    else if (props === "Allegries") {
      return <div><Allegries stat='allergies' onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Doctor") {
      return <div><Doctor onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Diagnosis") {
      return <div><Diagnosis onClose={closeDialog} onRefresh={onRefresh} index={selectedIndex} /></div>;
    }
    else if (props === "Treatment") {
      return <div><Treatment stat="treatment" onClose={closeDialog} onRefresh={onRefresh} index={selectedIndex} /></div>;
    }
    else if (props === "Advice") {
      return <div><Advice stat="advise" onClose={closeDialog} onRefresh={onRefresh} index={selectedIndex} /></div>;
    }
    else if (props === "Report") {
      return <div><Report onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Medicine") {
      return <div><Medicine onClose={closeDialog} onRefresh={onRefresh} index={selectedIndex} /></div>;
    }
    return null;
  };

  const safeValue = (val) => {
    if (val === undefined || val === null || val === "undefined" || val === "null") return "";
    return val;
  };

  const renderModal = () => {
    if (!showDialog) return null;
    return (
      <div className="modal-overlay-rf" onClick={closeDialog}>
        <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-rf">
            <h5>{modalPage}</h5>
            <button className="btn-close-rf" onClick={closeDialog}>
              &times;
            </button>
          </div>
          <div className="modal-body-rf">
            {showPage(modalPage)}
          </div>
        </div>
      </div>
    );
  };

  const handlePrint = (sectionId) => {
    setPrintSection(sectionId);
    setTimeout(() => { window.print(); }, 200);
    setTimeout(() => { setPrintSection(null); }, 500);
  };

  const sectionHeader = (title, printId) => (
    <div className="d-flex justify-content-between align-items-center mb-2 px-3">
      <h6 className="fw-medium mb-0">{title}</h6>
      <div className="d-flex align-items-center gap-2">
        <button type="button" className="btn-rf btn-ghost-rf btn-icon" onClick={() => handlePrint(printId)} aria-label="Print">
          <i className="bi bi-printer"></i>
        </button>
        <button type="button" className="btn-rf btn-outline-rf btn-icon" onClick={() => {
          const map = { "Complaints": "Complaints", "History": "History", "Diagnosis": "Diagnosis", "Treatment": "Treatment", "Advice": "Advice", "Report": "Report", "Medicine": "Medicine" };
          openDialog(map[printId] || printId);
        }} aria-label="Edit">
          <i className="bi bi-pencil"></i>
        </button>
      </div>
    </div>
  );

  const dataTable = (title, data, columns, printId, rowRenderer, emptyMessage = "No record available") => (
    <div className="card-rf mb-4">
      {sectionHeader(title, printId)}
      <div className="card-body-rf p-0">
        <div className="table-responsive-rf">
          <table className="table-rf">
            <thead>
              <tr>
                {columns.map((col, i) => <th key={i} style={{ width: col.width }}>{col.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((item, i) => rowRenderer(item, i))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="text-center py-3">
                    <div className="empty-state-rf" style={{ padding: 1 }}>
                      <p className="mb-0 muted">{emptyMessage}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="patient-record-page">
      {renderModal()}

      {dataTable(
        "Complaints",
        complaint,
        [
          { label: "Start Date", width: "120px" },
          { label: "Complain", width: "200px" },
          { label: "Appointment Id", width: "120px" },
          { label: "Edit/Delete", width: "60px" },
        ],
        "complaints",
        (item, i) => (
          <tr key={i}>
            <td>{new Date(item.Date).toLocaleDateString()}</td>
            <td>{item.Complaint}</td>
            <td>{item.AptId}</td>
            <td className="text-center">
              <i className="bi bi-pencil" onClick={() => openDialog("Complaints", item.id, i)} style={{ fontSize: 18, marginRight: 10, cursor: "pointer" }}></i>
              <i className="bi bi-trash3-fill" onClick={() => { deleteComplaint(item.id).then(() => onRefresh()); }} style={{ fontSize: 18, cursor: "pointer" }}></i>
            </td>
          </tr>
        )
      )}

      {dataTable(
        "History",
        histroy,
        [
          { label: "Date", width: "120px" },
          { label: "Systemic Illness", width: "150px" },
          { label: "Treatment History", width: "150px" },
          { label: "Diet History", width: "150px" },
          { label: "Family History", width: "150px" },
          { label: "Edit/Delete", width: "60px" },
        ],
        "history",
        (item, i) => (
          <tr key={i}>
            <td>{new Date(item.created_at).toLocaleDateString()}</td>
            <td>{safeValue(item.Systemic_illness)}</td>
            <td>{safeValue(item.Treatment_Histroy)}</td>
            <td>{safeValue(item.Dite_Histroy)}</td>
            <td>{safeValue(item.Family_Histroy)}</td>
            <td className="text-center">
              <i className="bi bi-pencil" onClick={() => openDialog("History", item.id, i)} style={{ fontSize: 18, marginRight: 10, cursor: "pointer" }}></i>
              <i className="bi bi-trash3-fill" onClick={() => { deleteHistroy(item.id).then(() => onRefresh()); }} style={{ fontSize: 18, cursor: "pointer" }}></i>
            </td>
          </tr>
        )
      )}

      {dataTable(
        "Diagnosis",
        diagnosisList,
        [
          { label: "Date", width: "120px" },
          { label: "Diagnosis", width: "200px" },
          { label: "Edit/Delete", width: "60px" },
        ],
        "diagnosis",
        (item, i) => (
          <tr key={i}>
            <td>{new Date(item.created_at).toLocaleDateString()}</td>
            <td>{safeValue(item.Diagnosis)}</td>
            <td className="text-center">
              <i className="bi bi-pencil" onClick={() => openDialog("Diagnosis", item.id, i)} style={{ fontSize: 18, marginRight: 10, cursor: "pointer" }}></i>
              <i className="bi bi-trash3-fill" onClick={() => { deleteDiagnosis(item.id).then(() => onRefresh()); }} style={{ fontSize: 18, cursor: "pointer" }}></i>
            </td>
          </tr>
        )
      )}
    </div>
  );
}
