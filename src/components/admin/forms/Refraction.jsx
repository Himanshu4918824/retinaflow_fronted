import { useState, useEffect } from "react";
import { currentDate, postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function Refraction({ onClose, onRefresh, index }) {
  const { refractionData, P_id, Aid } = useContext(MainContext);
  const [refraction, setRefraction] = useState("");
  const [rightEyeSPH, setRightEyeSPH] = useState("");
  const [rightEyeCYL, setRightEyeCYL] = useState("");
  const [rightEyeAXIS, setRightEyeAXIS] = useState("");
  const [rightEyeVA, setRightEyeVA] = useState("");
  const [leftEyeSPH, setLeftEyeSPH] = useState("");
  const [leftEyeCYL, setLeftEyeCYL] = useState("");
  const [leftEyeAXIS, setLeftEyeAXIS] = useState("");
  const [leftEyeVA, setLeftEyeVA] = useState("");
  const [nearRightEyeSPH, setNearRightEyeSPH] = useState("");
  const [nearRightEyeCYL, setNearRightEyeCYL] = useState("");
  const [nearRightEyeAXIS, setNearRightEyeAXIS] = useState("");
  const [nearRightEyeVA, setNearRightEyeVA] = useState("");
  const [nearLeftEyeSPH, setNearLeftEyeSPH] = useState("");
  const [nearLeftEyeCYL, setNearLeftEyeCYL] = useState("");
  const [nearLeftEyeAXIS, setNearLeftEyeAXIS] = useState("");
  const [nearLeftEyeVA, setNearLeftEyeVA] = useState("");
  const [GlassType, setGlassType] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    let r = null;
    refractionData.forEach((element) => { if (element.id === index) { r = element; } });
    setId(r?.id || "");
    setRefraction(r?.refractionType || "");
    setRightEyeSPH(r?.R_D_SPH || "");
    setRightEyeCYL(r?.R_D_CYL || "");
    setRightEyeAXIS(r?.R_D_AXIS || "");
    setRightEyeVA(r?.R_D_VA || "");
    setNearRightEyeSPH(r?.R_N_SPH || "");
    setNearRightEyeCYL(r?.R_N_CYL || "");
    setNearRightEyeAXIS(r?.R_N_AXIS || "");
    setNearRightEyeVA(r?.R_N_VA || "");
    setLeftEyeSPH(r?.L_D_SPH || "");
    setLeftEyeCYL(r?.L_D_CYL || "");
    setLeftEyeAXIS(r?.L_D_AXIS || "");
    setLeftEyeVA(r?.L_D_VA || "");
    setNearLeftEyeSPH(r?.L_N_SPH || "");
    setNearLeftEyeCYL(r?.L_N_CYL || "");
    setNearLeftEyeAXIS(r?.L_N_AXIS || "");
    setNearLeftEyeVA(r?.L_N_VA || "");
    setGlassType(r?.Glass_Type || "");
  }, [refractionData, index]);

  const Edit = async () => {
    const formData = new FormData();
    formData.append("refractionType", refraction);
    formData.append("L_D_SPH", leftEyeSPH);
    formData.append("L_D_CYL", leftEyeCYL);
    formData.append("L_D_AXIS", leftEyeAXIS);
    formData.append("L_D_VA", leftEyeVA);
    formData.append("R_D_SPH", rightEyeSPH);
    formData.append("R_D_CYL", rightEyeCYL);
    formData.append("R_D_AXIS", rightEyeAXIS);
    formData.append("R_D_VA", rightEyeVA);
    formData.append("L_N_SPH", nearLeftEyeSPH);
    formData.append("L_N_CYL", nearLeftEyeCYL);
    formData.append("L_N_AXIS", nearLeftEyeAXIS);
    formData.append("L_N_VA", nearLeftEyeVA);
    formData.append("R_N_SPH", nearRightEyeSPH);
    formData.append("R_N_CYL", nearRightEyeCYL);
    formData.append("R_N_AXIS", nearRightEyeAXIS);
    formData.append("R_N_VA", nearRightEyeVA);
    try {
      const result = await putData(`patient/v1/update/Refraction/${id}`, formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Refraction updated", showConfirmButton: false, timer: 2000 });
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
    formData.append("refractionType", refraction);
    formData.append("L_D_SPH", leftEyeSPH);
    formData.append("L_D_CYL", leftEyeCYL);
    formData.append("L_D_AXIS", leftEyeAXIS);
    formData.append("L_D_VA", leftEyeVA);
    formData.append("R_D_SPH", rightEyeSPH);
    formData.append("R_D_CYL", rightEyeCYL);
    formData.append("R_D_AXIS", rightEyeAXIS);
    formData.append("R_D_VA", rightEyeVA);
    formData.append("L_N_SPH", nearLeftEyeSPH);
    formData.append("L_N_CYL", nearLeftEyeCYL);
    formData.append("L_N_AXIS", nearLeftEyeAXIS);
    formData.append("L_N_VA", nearLeftEyeVA);
    formData.append("R_N_SPH", nearRightEyeSPH);
    formData.append("R_N_CYL", nearRightEyeCYL);
    formData.append("R_N_AXIS", nearRightEyeAXIS);
    formData.append("R_N_VA", nearRightEyeVA);
    try {
      const result = await postData(`patient/v1/pre-clinical/refraction/${Aid}`, formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Refraction saved", showConfirmButton: false, timer: 2000 });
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
    setRefraction(""); setRightEyeSPH(""); setRightEyeCYL(""); setRightEyeAXIS(""); setRightEyeVA("");
    setLeftEyeSPH(""); setLeftEyeCYL(""); setLeftEyeAXIS(""); setLeftEyeVA("");
    setNearRightEyeSPH(""); setNearRightEyeCYL(""); setNearRightEyeAXIS(""); setNearRightEyeVA("");
    setNearLeftEyeSPH(""); setNearLeftEyeCYL(""); setNearLeftEyeAXIS(""); setNearLeftEyeVA("");
    setGlassType("");
    onClose();
    onRefresh();
  }

  const refTable = (label, sph, cyl, axis, va, setSPH, setCYL, setAXIS, setVA) => (
    <div className="mb-3">
      <label className="form-label fw-medium">{label}</label>
      <table className="table-rf">
        <thead>
          <tr><th>Ref.</th><th>SPH</th><th>CYL</th><th>AXIS</th><th>VA</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>{label}</td>
            <td><input value={sph} onChange={(e) => setSPH(e.target.value)} type="text" className="form-control form-control-sm" /></td>
            <td><input value={cyl} onChange={(e) => setCYL(e.target.value)} type="text" className="form-control form-control-sm" /></td>
            <td><input value={axis} onChange={(e) => setAXIS(e.target.value)} type="text" className="form-control form-control-sm" /></td>
            <td><input value={va} onChange={(e) => setVA(e.target.value)} type="text" className="form-control form-control-sm" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf modal-lg-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Refraction</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="mb-3">
            <label className="form-label">Refraction Type</label>
            <input type="text" className="form-control" value={refraction} onChange={(e) => setRefraction(e.target.value)} placeholder="Enter refraction type" />
          </div>
          {refTable("Distance", rightEyeSPH, rightEyeCYL, rightEyeAXIS, rightEyeVA, setRightEyeSPH, setRightEyeCYL, setRightEyeAXIS, setRightEyeVA)}
          {refTable("Near", nearRightEyeSPH, nearRightEyeCYL, nearRightEyeAXIS, nearRightEyeVA, setNearRightEyeSPH, setNearRightEyeCYL, setNearRightEyeAXIS, setNearRightEyeVA)}
          <div className="mb-3">
            <label className="form-label">Left Eye - Distance</label>
            <table className="table-rf">
              <thead>
                <tr><th>Ref.</th><th>SPH</th><th>CYL</th><th>AXIS</th><th>VA</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Distance</td>
                  <td><input value={leftEyeSPH} onChange={(e) => setLeftEyeSPH(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                  <td><input value={leftEyeCYL} onChange={(e) => setLeftEyeCYL(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                  <td><input value={leftEyeAXIS} onChange={(e) => setLeftEyeAXIS(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                  <td><input value={leftEyeVA} onChange={(e) => setLeftEyeVA(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                </tr>
                <tr>
                  <td>Near</td>
                  <td><input value={nearLeftEyeSPH} onChange={(e) => setNearLeftEyeSPH(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                  <td><input value={nearLeftEyeCYL} onChange={(e) => setNearLeftEyeCYL(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                  <td><input value={nearLeftEyeAXIS} onChange={(e) => setNearLeftEyeAXIS(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                  <td><input value={nearLeftEyeVA} onChange={(e) => setNearLeftEyeVA(e.target.value)} type="text" className="form-control form-control-sm" /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mb-3">
            <label className="form-label">Glass Type</label>
            <input value={GlassType} onChange={(e) => setGlassType(e.target.value)} type="text" className="form-control" />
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
