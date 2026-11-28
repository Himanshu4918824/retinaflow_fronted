import { useState, useEffect } from "react";
import { postData, currentDate, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function Medicine({ onClose, onRefresh }) {
  const [drug, setDrug] = useState("");
  const [days, setDays] = useState("");
  const [dose, setDose] = useState("");
  const [intake, setIntake] = useState("");
  const [comment, setComment] = useState("");
  const { Medicine, P_id, Aid, getAllTemplates, templates, getAllTemplatesData, templateData } = useContext(MainContext);
  const [id, setId] = useState("");

  useEffect(() => {
    setDrug(Medicine[0]?.medicine || "");
    setDays(Medicine[0]?.Days || "");
    setDose(Medicine[0]?.Dose || "");
    setIntake(Medicine[0]?.Intake || "");
    setComment(Medicine[0]?.message || "");
    setId(Medicine[0]?.id || "");
    getAllTemplates();
  }, [Medicine]);

  useEffect(() => {
    if (templateData?.description) {
      setDrug(templateData.description.medicine || "");
      setDays(templateData.description.Days || "");
      setDose(templateData.description.Dose || "");
      setIntake(templateData.description.Intake || "");
      setComment(templateData.description.message || "");
    }
  }, [templateData]);

  function resetData() {
    setDays(""); setDose(""); setComment(""); setIntake(""); setDrug("");
    onClose();
    onRefresh();
  }

  const Edit = async () => {
    const formData = new FormData();
    formData.append("medicine", drug);
    formData.append("Days", days);
    formData.append("Dose", dose);
    formData.append("Intake", intake);
    formData.append("message", comment);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await putData(`patient/v1/update/Medicine/${id}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Medicine updated", showConfirmButton: false, timer: 2000 });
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
    formData.append("medicine", drug);
    formData.append("Days", days);
    formData.append("Dose", dose);
    formData.append("Intake", intake);
    formData.append("message", comment);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await postData(`patient/v1/pre-clinical/medicine/${Aid}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Medicine saved", showConfirmButton: false, timer: 2000 });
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

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Medicine</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="grid-rf grid-cols-md gap-3 mb-3">
            <div className="mb-3">
              <label className="form-label">Medicine</label>
              <input type="text" className="form-control" value={drug} onChange={(e) => setDrug(e.target.value)} placeholder="Enter medicine" />
            </div>
            <div className="mb-3">
              <label className="form-label">Days</label>
              <input type="text" className="form-control" value={days} onChange={(e) => setDays(e.target.value)} placeholder="Number of days" />
            </div>
            <div className="mb-3">
              <label className="form-label">Dose</label>
              <select className="form-select" value={dose} onChange={(e) => setDose(e.target.value)}>
                <option value="-Select-Dose-">Select Dose</option>
                <option value="Twice a day, 1-0-1">Twice a day, 1-0-1</option>
                <option value="Three Time, 1-1-1">Three Time, 1-1-1</option>
                <option value="One Time, 1-0-0">One Time, 1-0-0</option>
                <option value="Morning Time Once">Morning Time Once</option>
                <option value="Afternoon Time Once">Afternoon Time Once</option>
                <option value="Night Time Once">Night Time Once</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Intake</label>
              <select className="form-select" value={intake} onChange={(e) => setIntake(e.target.value)}>
                <option value="-Select-Dose-">Select Intake</option>
                <option value="Before Lunch">Before Lunch</option>
                <option value="After Lunch">After Lunch</option>
                <option value="Before Dinner">Before Dinner</option>
                <option value="After Dinner">After Dinner</option>
                <option value="Before Breakfast">Before Breakfast</option>
                <option value="After Breakfast">After Breakfast</option>
              </select>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Comment</label>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="form-control" rows="3" placeholder="Type comments..." />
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
