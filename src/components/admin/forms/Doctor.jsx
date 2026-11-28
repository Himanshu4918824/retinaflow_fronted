import { useState } from "react";
import { currentDate } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";

export default function Doctor({ onClose, onRefresh }) {
  const [name, setName] = useState("");
  const [consultationOne, setConsultationOne] = useState("");
  const [consultationTwo, setConsultationTwo] = useState("");
  const [consultationThree, setConsultationThree] = useState("");
  const [consultationFour, setConsultationFour] = useState("");
  const [consultationFive, setConsultationFive] = useState("");

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("consultationone", consultationOne);
    formData.append("consultationtwo", consultationTwo);
    formData.append("consultationthree", consultationThree);
    formData.append("consultationfour", consultationFour);
    formData.append("consultationfive", consultationFive);
    formData.append("created_at", currentDate());
    formData.append("updated_at", currentDate());
    try {
      const result = await postData("", formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Doctor consultation saved", showConfirmButton: false, timer: 2000 });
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
    setConsultationFive(""); setConsultationFour(""); setConsultationThree("");
    setConsultationTwo(""); setConsultationOne(""); setName("");
    onClose();
    onRefresh();
  }

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Doctor Consultation</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="grid-rf grid-cols-md gap-3 mb-3">
            <div className="mb-3">
              <label className="form-label">Primary Doctor</label>
              <select className="form-select" value={name} onChange={(e) => setName(e.target.value)}>
                <option value="Select-Doctor">Select Doctor</option>
                <option value="Dr.Ankit Patikar">Dr. Ankit Patikar</option>
                <option value="Dr.Himanshu Sharna">Dr. Himanshu Sharna</option>
                <option value="Dr.Kartik Gangil">Dr. Kartik Gangil</option>
              </select>
            </div>
          </div>
          <div className="grid-rf grid-cols-lg gap-3 mb-3">
            <div className="mb-3">
              <label className="form-label">Cross Consultation 1</label>
              <input type="text" className="form-control" value={consultationOne} onChange={(e) => setConsultationOne(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Cross Consultation 2</label>
              <input type="text" className="form-control" value={consultationTwo} onChange={(e) => setConsultationTwo(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Cross Consultation 3</label>
              <input type="text" className="form-control" value={consultationThree} onChange={(e) => setConsultationThree(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Cross Consultation 4</label>
              <input type="text" className="form-control" value={consultationFour} onChange={(e) => setConsultationFour(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Cross Consultation 5</label>
              <input type="text" className="form-control" value={consultationFive} onChange={(e) => setConsultationFive(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="modal-footer-rf">
          <button type="button" className="btn-rf btn-ghost-rf" onClick={onClose}>Cancel</button>
          <button type="button" className="btn-rf btn-primary-rf" onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
}
