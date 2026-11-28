import { useState, useEffect } from "react";
import { currentDate, postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function Diagnosis({ onClose, onRefresh, index }) {
  const [leftEye, setLeftEye] = useState("");
  const [rightEye, setRightEye] = useState("");
  const [systemic, setSystemic] = useState("");
  const [other, setOther] = useState("");
  const [id, setId] = useState("");

  const { diagnosisList, P_id, Aid } = useContext(MainContext);
  useEffect(() => {
    setLeftEye(diagnosisList[index]?.L_eye || diagnosisList[0]?.L_eye || "");
    setRightEye(diagnosisList[index]?.R_eye || diagnosisList[0]?.R_eye || "");
    setSystemic(diagnosisList[index]?.Systemic || diagnosisList[0]?.Systemic || "");
    setOther(diagnosisList[index]?.Others || diagnosisList[0]?.Others || "");
    setId(diagnosisList[index]?.id || diagnosisList[0]?.id || "");
  }, [diagnosisList, index]);

  const Edit = async () => {
    const formData = new FormData();
    formData.append("L_eye", leftEye);
    formData.append("R_eye", rightEye);
    formData.append("Systemic", systemic);
    formData.append("Others", other);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await putData(`patient/v1/update/Diagnosis/${id}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Diagnosis updated", showConfirmButton: false, timer: 2000 });
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Update failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      Swal.fire({ position: "top-end", icon: "error", title: "Server error", showConfirmButton: false, timer: 2000 });
    } finally {
      resetData();
      onClose();
      onRefresh();
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("L_eye", leftEye);
    formData.append("R_eye", rightEye);
    formData.append("Systemic", systemic);
    formData.append("Others", other);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await postData(`patient/v1/diagnosis/${Aid}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Diagnosis saved", showConfirmButton: false, timer: 2000 });
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Save failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      Swal.fire({ position: "top-end", icon: "error", title: "Server error", showConfirmButton: false, timer: 2000 });
    } finally {
      resetData();
      onClose();
      onRefresh();
    }
  };

  function resetData() {
    setLeftEye(""); setRightEye(""); setSystemic(""); setOther("");
    onClose();
    onRefresh();
  }

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Diagnosis</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="grid-rf gap-3 mb-3">
            <div className="mb-3">
              <label className="form-label">Right Eye</label>
              <input type="text" className="form-control" value={rightEye ?? ""} onChange={(e) => setRightEye(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Left Eye</label>
              <input type="text" className="form-control" value={leftEye ?? ""} onChange={(e) => setLeftEye(e.target.value)} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Systemic</label>
            <textarea className="form-control" value={systemic} onChange={(e) => setSystemic(e.target.value)} rows="3" placeholder="Add systemic..." />
          </div>
          <div className="mb-3">
            <label className="form-label">Other</label>
            <textarea className="form-control" value={other} onChange={(e) => setOther(e.target.value)} rows="3" placeholder="Add other..." />
          </div>
        </div>
        <div className="modal-footer-rf">
          <button type="button" className="btn-rf btn-ghost-rf" onClick={onClose}>Cancel</button>
          <button type="button" className="btn-rf btn-outline-rf" onClick={Edit}>Edit</button>
          <button type="button" className="btn-rf btn-primary-rf" onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
}
