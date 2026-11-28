import { useState, useEffect } from "react";
import { currentDate, postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function History({ onClose, onRefresh, index }) {
  const [systemic, setSystemic] = useState("");
  const [treatment, setTreatment] = useState("");
  const [family, setFamily] = useState("");
  const [diet, setDiet] = useState("");
  const [id, setId] = useState("");

  const { histroy, P_id, Aid } = useContext(MainContext);
  useEffect(() => {
    setSystemic(histroy[index]?.Systemic_illness || histroy[0]?.Systemic_illness || "");
    setTreatment(histroy[index]?.Treatment_Histroy || histroy[0]?.Treatment_Histroy || "");
    setFamily(histroy[index]?.Family_Histroy || histroy[0]?.Family_Histroy || "");
    setDiet(histroy[index]?.Dite_Histroy || histroy[0]?.Dite_Histroy || "");
    setId(histroy[index]?.id || histroy[0]?.id || "");
  }, [histroy, index]);

  const Edit = async () => {
    const formData = new FormData();
    formData.append("Systemic_illness", systemic);
    formData.append("Treatment_Histroy", treatment);
    formData.append("Family_Histroy", family);
    formData.append("Dite_Histroy", diet);
    formData.append("D_id", "sasa");
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await putData(`patient/v1/update/Histroy/${id}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "History updated", showConfirmButton: false, timer: 2000 });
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
    formData.append("Systemic_illness", systemic);
    formData.append("Treatment_Histroy", treatment);
    formData.append("Family_Histroy", family);
    formData.append("Dite_Histroy", diet);
    formData.append("D_id", "sasa");
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await postData(`patient/v1/pre-clinical/histroy/${Aid}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "History saved", showConfirmButton: false, timer: 2000 });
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
    setDiet(""); setSystemic(""); setTreatment(""); setFamily("");
    onClose();
    onRefresh();
  }

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Patient History</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="mb-3">
            <label className="form-label">Systemic Illness History</label>
            <textarea value={systemic} onChange={(e) => setSystemic(e.target.value)} className="form-control" rows="3" placeholder="Type systemic illness history..." />
          </div>
          <div className="mb-3">
            <label className="form-label">Treatment History</label>
            <textarea value={treatment} onChange={(e) => setTreatment(e.target.value)} className="form-control" rows="3" placeholder="Type treatment history..." />
          </div>
          <div className="mb-3">
            <label className="form-label">Family History</label>
            <textarea value={family} onChange={(e) => setFamily(e.target.value)} className="form-control" rows="3" placeholder="Type family history..." />
          </div>
          <div className="mb-3">
            <label className="form-label">Diet History</label>
            <textarea value={diet} onChange={(e) => setDiet(e.target.value)} className="form-control" rows="3" placeholder="Type diet history..." />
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
