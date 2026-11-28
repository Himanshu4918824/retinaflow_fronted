import { useState, useEffect } from "react";
import { currentDate, postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function Vision({ onClose, onRefresh, index }) {
  const { vision, P_id, Aid } = useContext(MainContext);
  const [unaidedRight, setUnaidedRight] = useState("");
  const [pinHoleRight, setPinHoleRight] = useState("");
  const [cTRight, setCTRight] = useState("");
  const [pMTRight, setPMTRight] = useState("");
  const [glassesRight, setGlassesRight] = useState("");
  const [subjectiveRight, setSubjectiveRight] = useState("");
  const [nearUnaidedRight, setNearUnaidedRight] = useState("");
  const [nearGlassesRight, setNearGlassesRight] = useState("");
  const [nearSubjectiveRight, setNearSubjectiveRight] = useState("");
  const [id, setId] = useState("");
  const [unaidedLeft, setUnaidedLeft] = useState("");
  const [pinHoleLeft, setPinHoleLeft] = useState("");
  const [cTLeft, setCTLeft] = useState("");
  const [pMTLeft, setPMTLeft] = useState("");
  const [glassesLeft, setGlassesLeft] = useState("");
  const [subjectiveLeft, setSubjectiveLeft] = useState("");
  const [nearUnaidedLeft, setNearUnaidedLeft] = useState("");
  const [nearGlassesLeft, setNearGlassesLeft] = useState("");
  const [nearSubjectiveLeft, setNearSubjectiveLeft] = useState("");

  useEffect(() => {
    const v = vision[index] || vision[0];
    setId(v?.id || "");
    setUnaidedRight(v?.R_Distance_unaided || "");
    setPinHoleRight(v?.R_Distance_With_Pin_Hole || "");
    setCTRight(v?.R_Distance_With_CT || "");
    setPMTRight(v?.R_Distance_With_PMT || "");
    setGlassesRight(v?.R_Distance_with_previous_glasses || "");
    setSubjectiveRight(v?.R_Distance_with_current_subjective || "");
    setNearUnaidedRight(v?.R_Near_unaided || "");
    setNearGlassesRight(v?.R_Near_with_previous_glasses || "");
    setNearSubjectiveRight(v?.R_Near_with_current_subjective || "");
    setUnaidedLeft(v?.L_Distance_unaided || "");
    setPinHoleLeft(v?.L_Distance_With_Pin_Hole || "");
    setCTLeft(v?.L_Distance_With_CT || "");
    setPMTLeft(v?.L_Distance_With_PMT || "");
    setGlassesLeft(v?.L_Distance_with_previous_glasses || "");
    setSubjectiveLeft(v?.L_Distance_with_current_subjective || "");
    setNearUnaidedLeft(v?.L_Near_unaided || "");
    setNearGlassesLeft(v?.L_Near_with_previous_glasses || "");
    setNearSubjectiveLeft(v?.L_Near_with_current_subjective || "");
  }, [vision, index]);

  const Edit = async () => {
    const formData = new FormData();
    formData.append("R_Distance_unaided", unaidedRight);
    formData.append("R_Distance_With_Pin_Hole", pinHoleRight);
    formData.append("R_Distance_With_CT", cTRight);
    formData.append("R_Distance_With_PMT", pMTRight);
    formData.append("R_Distance_with_previous_glasses", glassesRight);
    formData.append("R_Distance_with_current_subjective", subjectiveRight);
    formData.append("R_Near_unaided", nearUnaidedRight);
    formData.append("R_Near_with_previous_glasses", nearGlassesRight);
    formData.append("R_Near_with_current_subjective", nearSubjectiveRight);
    formData.append("L_Distance_unaided", unaidedLeft);
    formData.append("L_Distance_With_Pin_Hole", pinHoleLeft);
    formData.append("L_Distance_With_CT", cTLeft);
    formData.append("L_Distance_With_PMT", pMTLeft);
    formData.append("L_Distance_with_previous_glasses", glassesLeft);
    formData.append("L_Distance_with_current_subjective", subjectiveLeft);
    formData.append("L_Near_unaided", nearUnaidedLeft);
    formData.append("L_Near_with_previous_glasses", nearGlassesLeft);
    formData.append("L_Near_with_current_subjective", nearSubjectiveLeft);
    try {
      const result = await putData(`patient/v1/update/Vision/${id}`, formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Vision updated", showConfirmButton: false, timer: 2000 });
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
    formData.append("R_Distance_unaided", unaidedRight);
    formData.append("R_Distance_With_Pin_Hole", pinHoleRight);
    formData.append("R_Distance_With_CT", cTRight);
    formData.append("R_Distance_With_PMT", pMTRight);
    formData.append("R_Distance_with_previous_glasses", glassesRight);
    formData.append("R_Distance_with_current_subjective", subjectiveRight);
    formData.append("R_Near_unaided", nearUnaidedRight);
    formData.append("R_Near_with_previous_glasses", nearGlassesRight);
    formData.append("R_Near_with_current_subjective", nearSubjectiveRight);
    formData.append("L_Distance_unaided", unaidedLeft);
    formData.append("L_Distance_With_Pin_Hole", pinHoleLeft);
    formData.append("L_Distance_With_CT", cTLeft);
    formData.append("L_Distance_With_PMT", pMTLeft);
    formData.append("L_Distance_with_previous_glasses", glassesLeft);
    formData.append("L_Distance_with_current_subjective", subjectiveLeft);
    formData.append("L_Near_unaided", nearUnaidedLeft);
    formData.append("L_Near_with_previous_glasses", nearGlassesLeft);
    formData.append("L_Near_with_current_subjective", nearSubjectiveLeft);
    try {
      const result = await postData(`patient/v1/pre-clinical/vision/${Aid}`, formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Vision saved", showConfirmButton: false, timer: 2000 });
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
    setUnaidedRight(""); setPinHoleRight(""); setCTRight(""); setPMTRight("");
    setGlassesRight(""); setSubjectiveRight(""); setNearUnaidedRight("");
    setNearGlassesRight(""); setNearSubjectiveRight("");
    setUnaidedLeft(""); setPinHoleLeft(""); setCTLeft(""); setPMTLeft("");
    setGlassesLeft(""); setSubjectiveLeft(""); setNearUnaidedLeft("");
    setNearGlassesLeft(""); setNearSubjectiveLeft("");
    onClose();
    onRefresh();
  }

  const eyeTable = (label, rightVal, setRight, leftVal, setLeft, rows) => (
    <div className="mb-3">
      <label className="form-label fw-medium">{label}</label>
      <table className="table-rf">
        <thead>
          <tr><th style={{ width: 200 }}>Test</th><th>Right Eye</th><th>Left Eye</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td><i>{r.label}</i></td>
              <td><input value={r.right} onChange={(e) => setRight(e.target.value)} type="text" className="form-control form-control-sm" /></td>
              <td><input value={r.left} onChange={(e) => setLeft(e.target.value)} type="text" className="form-control form-control-sm" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Vision Test</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          {eyeTable(
            "Distance",
            unaidedRight, setUnaidedRight,
            unaidedLeft, setUnaidedLeft,
            [
              { label: "Unaided", right: unaidedRight, left: unaidedLeft },
              { label: "With Pin Hole", right: pinHoleRight, left: pinHoleLeft },
              { label: "With CT", right: cTRight, left: cTLeft },
              { label: "With PMT", right: pMTRight, left: pMTLeft },
              { label: "With Previous Glasses", right: glassesRight, left: glassesLeft },
              { label: "With Current Subjective", right: subjectiveRight, left: subjectiveLeft },
            ]
          )}
          {eyeTable(
            "Near",
            nearUnaidedRight, setNearUnaidedRight,
            nearUnaidedLeft, setNearUnaidedLeft,
            [
              { label: "Unaided", right: nearUnaidedRight, left: nearUnaidedLeft },
              { label: "With Previous Glasses", right: nearGlassesRight, left: nearGlassesLeft },
              { label: "With Current Subjective", right: nearSubjectiveRight, left: nearSubjectiveLeft },
            ]
          )}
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
