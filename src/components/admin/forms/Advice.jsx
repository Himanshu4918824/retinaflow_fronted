import { useState, useEffect } from "react";
import { currentDate, postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function Advice({ stat, onClose, onRefresh, index }) {
  const [details, setDetails] = useState("");
  const [type, setType] = useState("");
  const [id, setId] = useState("");
  const { Advise, P_id, treatment, Aid } = useContext(MainContext);

  useEffect(() => {
    if (stat === "advise") {
      setDetails(Advise[index]?.message || Advise[0]?.message || "");
      setType(Advise[index]?.type || Advise[0]?.type || "");
      setId(Advise[index]?.id || Advise[0]?.id || "");
    } else if (stat === "Investigation") {
      setDetails(treatment[index]?.message || treatment[0]?.message || "");
      setType(treatment[index]?.type || treatment[0]?.type || "");
      setId(treatment[index]?.id || treatment[0]?.id || "");
    }
  }, [stat, Advise, treatment, index]);

  function resetData() {
    setDetails("");
    setType("");
    onClose();
    onRefresh();
  }

  const Edit = async () => {
    const formData = new FormData();
    formData.append("type", type);
    formData.append("message", details);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      let result;
      if (stat === "advise") {
        result = await putData(`patient/v1/update/Advise/${id}`, formDataObj);
      } else if (stat === "Investigation") {
        result = await putData(`patient/v1/update/Treatment/${id}`, formDataObj);
      }
      if (result?.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Advice updated", showConfirmButton: false, timer: 2000 });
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
    formData.append("type", type);
    formData.append("message", details);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      let result;
      if (stat === "advise") {
        result = await postData(`patient/v1/advice/${Aid}`, formDataObj);
      } else if (stat === "Investigation") {
        result = await postData(`patient/v1/treatment/${Aid}`, formDataObj);
      }
      if (result?.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Advice saved", showConfirmButton: false, timer: 2000 });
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
          <h5>{stat === "advise" ? "Advice" : "Investigation"}</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="mb-3">
            <label className="form-label">Type</label>
            <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="-Select-Type-">- Select Type -</option>
              <option value="Investigation (Ocular)">Investigation (Ocular)</option>
              <option value="Investigation (Systemic)">Investigation (Systemic)</option>
              <option value="Medicines">Medicines</option>
              <option value="Glasses">Glasses</option>
              <option value="Contact Lens">Contact Lens</option>
              <option value="Laser">Laser</option>
              <option value="Injection">Injection</option>
              <option value="Surgery">Surgery</option>
              <option value="Referral">Referral</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Details</label>
            <textarea value={details} onChange={(e) => setDetails(e.target.value)} className="form-control" rows="3" placeholder="Type details..." />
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
