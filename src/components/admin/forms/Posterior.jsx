import { useState, useEffect } from "react";
import { currentDate, postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function Posterior({ onClose, onRefresh, index }) {
  const { P_id, posterior, Aid } = useContext(MainContext);
  const [rightMedia, setRightMedia] = useState("");
  const [rightVitreous, setRightVitreous] = useState("");
  const [rightRetina, setRightRetina] = useState("");
  const [rightOptic, setRightOptic] = useState("");
  const [rightChoroid, setRightChoroid] = useState("");
  const [rightMacula, setRightMacula] = useState("");
  const [rightOther, setRightOther] = useState("");
  const [leftMedia, setLeftMedia] = useState("");
  const [leftVitreous, setLeftVitreous] = useState("");
  const [leftRetina, setLeftRetina] = useState("");
  const [leftOptic, setLeftOptic] = useState("");
  const [leftChoroid, setLeftChoroid] = useState("");
  const [leftMacula, setLeftMacula] = useState("");
  const [leftOther, setLeftOther] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    const v = posterior[index] || posterior[0];
    setId(v?.id || "");
    setRightMedia(v?.R_Media || "");
    setRightVitreous(v?.R_Vitreous || "");
    setRightRetina(v?.R_Retina || "");
    setRightOptic(v?.R_Optic_nerve_head || "");
    setRightChoroid(v?.R_Choroid || "");
    setRightMacula(v?.R_Macula || "");
    setRightOther(v?.R_Others || "");
    setLeftMedia(v?.L_Media || "");
    setLeftVitreous(v?.L_Vitreous || "");
    setLeftRetina(v?.L_Retina || "");
    setLeftOptic(v?.L_Optic_nerve_head || "");
    setLeftChoroid(v?.L_Choroid || "");
    setLeftMacula(v?.L_Macula || "");
    setLeftOther(v?.L_Others || "");
  }, [posterior, index]);

  const Edit = async () => {
    const formData = new FormData();
    formData.append("R_Media", rightMedia);
    formData.append("R_Vitreous", rightVitreous);
    formData.append("R_Retina", rightRetina);
    formData.append("R_Optic_nerve_head", rightOptic);
    formData.append("R_Choroid", rightChoroid);
    formData.append("R_Macula", rightMacula);
    formData.append("R_Others", rightOther);
    formData.append("L_Media", leftMedia);
    formData.append("L_Vitreous", leftVitreous);
    formData.append("L_Retina", leftRetina);
    formData.append("L_Optic_nerve_head", leftOptic);
    formData.append("L_Choroid", leftChoroid);
    formData.append("L_Macula", leftMacula);
    formData.append("L_Others", leftOther);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await putData(`patient/v1/update/Posterior/${id}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Posterior updated", showConfirmButton: false, timer: 2000 });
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
    formData.append("R_Media", rightMedia);
    formData.append("R_Vitreous", rightVitreous);
    formData.append("R_Retina", rightRetina);
    formData.append("R_Optic_nerve_head", rightOptic);
    formData.append("R_Choroid", rightChoroid);
    formData.append("R_Macula", rightMacula);
    formData.append("R_Others", rightOther);
    formData.append("L_Media", leftMedia);
    formData.append("L_Vitreous", leftVitreous);
    formData.append("L_Retina", leftRetina);
    formData.append("L_Optic_nerve_head", leftOptic);
    formData.append("L_Choroid", leftChoroid);
    formData.append("L_Macula", leftMacula);
    formData.append("L_Others", leftOther);
    const formDataObj = {};
    formData.forEach((value, key) => { formDataObj[key] = value; });
    try {
      const result = await postData(`patient/v1/pre-clinical/posterior/${Aid}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Posterior saved", showConfirmButton: false, timer: 2000 });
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
    setRightMedia(""); setRightVitreous(""); setRightRetina(""); setRightOptic("");
    setRightChoroid(""); setRightMacula(""); setRightOther("");
    setLeftMedia(""); setLeftVitreous(""); setLeftRetina(""); setLeftOptic("");
    setLeftChoroid(""); setLeftMacula(""); setLeftOther("");
    onClose();
    onRefresh();
  }

  const field = (label, right, setRight, left, setLeft) => (
    <tr>
      <td><i>{label}</i></td>
      <td><input value={right} onChange={(e) => setRight(e.target.value)} type="text" className="form-control form-control-sm" /></td>
      <td><input value={left} onChange={(e) => setLeft(e.target.value)} type="text" className="form-control form-control-sm" /></td>
    </tr>
  );

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf modal-lg-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Posterior Segment</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="table-responsive-rf">
            <table className="table-rf">
              <thead>
                <tr>
                  <th style={{ width: 180 }}>Visual Acuity</th>
                  <th>Right Eye</th>
                  <th>Left Eye</th>
                </tr>
              </thead>
              <tbody>
                {field("Media", rightMedia, setRightMedia, leftMedia, setLeftMedia)}
                {field("Vitreous", rightVitreous, setRightVitreous, leftVitreous, setLeftVitreous)}
                {field("Retina", rightRetina, setRightRetina, leftRetina, setLeftRetina)}
                {field("Optic Nerve Head", rightOptic, setRightOptic, leftOptic, setLeftOptic)}
                {field("Choroid", rightChoroid, setRightChoroid, leftChoroid, setLeftChoroid)}
                {field("Macula", rightMacula, setRightMacula, leftMacula, setLeftMacula)}
                {field("Other", rightOther, setRightOther, leftOther, setLeftOther)}
              </tbody>
            </table>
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
