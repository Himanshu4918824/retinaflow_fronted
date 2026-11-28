import { useState, useEffect } from "react";
import { postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

export default function Anterior({ onClose, onRefresh, index }) {
  const { P_id, anterior, Aid } = useContext(MainContext);
  const [rightNCT, setRightNCT] = useState("");
  const [rightTonopen, setRightTonopen] = useState("");
  const [rightAT, setRightAT] = useState("");
  const [rightEyelids, setRightEyelids] = useState("");
  const [rightEyelashes, setRightEyelashes] = useState("");
  const [rightOrbit, setRightOrbit] = useState("");
  const [rightExtraocularMovements, setRightExtraocularMovements] = useState("");
  const [rightEyePosition, setRightEyePosition] = useState("");
  const [rightSclera, setRightSclera] = useState("");
  const [rightConjunctiva, setRightConjunctiva] = useState("");
  const [rightCornea, setRightCornea] = useState("");
  const [rightAnteriorChamber, setRightAnteriorChamber] = useState("");
  const [rightAngles, setRightAngles] = useState("");
  const [rightPupil, setRightPupil] = useState("");
  const [rightLens, setRightLens] = useState("");
  const [rightLacrimalSyringing, setRightLacrimalSyringing] = useState("");
  const [rightGonioscopy, setRightGonioscopy] = useState("");
  const [rightOthers, setRightOthers] = useState("");
  const [leftNCT, setLeftNCT] = useState("");
  const [leftTonopen, setLeftTonopen] = useState("");
  const [leftAT, setLeftAT] = useState("");
  const [leftEyelids, setLeftEyelids] = useState("");
  const [leftEyelashes, setLeftEyelashes] = useState("");
  const [leftOrbit, setLeftOrbit] = useState("");
  const [leftExtraocularMovements, setLeftExtraocularMovements] = useState("");
  const [leftEyePosition, setLeftEyePosition] = useState("");
  const [leftSclera, setLeftSclera] = useState("");
  const [leftConjunctiva, setLeftConjunctiva] = useState("");
  const [leftCornea, setLeftCornea] = useState("");
  const [leftAnteriorChamber, setLeftAnteriorChamber] = useState("");
  const [leftAngles, setLeftAngles] = useState("");
  const [leftPupil, setLeftPupil] = useState("");
  const [leftLens, setLeftLens] = useState("");
  const [leftLacrimalSyringing, setLeftLacrimalSyringing] = useState("");
  const [leftGonioscopy, setLeftGonioscopy] = useState("");
  const [leftOthers, setLeftOthers] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    const data = anterior[index];
    setId(data?.id || "");
    setLeftAngles(data?.L_Angles || "");
    setLeftAnteriorChamber(data?.L_Anterior_chamber || "");
    setLeftConjunctiva(data?.L_Conjunctiva || "");
    setLeftCornea(data?.L_Cornea || "");
    setLeftExtraocularMovements(data?.L_Extraocular_movements || "");
    setLeftEyePosition(data?.L_Eye_position || "");
    setLeftEyelashes(data?.L_Eyelashes || "");
    setLeftEyelids(data?.L_Eyelids || "");
    setLeftGonioscopy(data?.L_Gonioscopy || "");
    setLeftAT(data?.L_Intraocular_pressure_AT || "");
    setLeftNCT(data?.L_Intraocular_pressure_NCT || "");
    setLeftTonopen(data?.L_Intraocular_pressure_Tonopen || "");
    setLeftPupil(data?.L_Iris_pupil || "");
    setLeftLacrimalPunctum(data?.L_Lacrimal_punctum || "");
    setLeftLacrimalSyringing(data?.L_Lacrimal_syringing || "");
    setLeftLens(data?.L_Lens || "");
    setLeftOrbit(data?.L_Orbit || "");
    setRightNCT(data?.R_Intraocular_pressure_NCT || "");
    setRightTonopen(data?.R_Intraocular_pressure_Tonopen || "");
    setRightAT(data?.R_Intraocular_pressure_AT || "");
    setRightEyelids(data?.R_Eyelids || "");
    setRightEyelashes(data?.R_Eyelashes || "");
    setRightOrbit(data?.R_Orbit || "");
    setRightExtraocularMovements(data?.R_Extraocular_movements || "");
    setRightEyePosition(data?.R_Eye_position || "");
    setRightSclera(data?.R_Sclera_episclera || "");
    setRightConjunctiva(data?.R_Conjunctiva || "");
    setRightCornea(data?.R_Cornea || "");
    setRightAnteriorChamber(data?.R_Anterior_chamber || "");
    setRightAngles(data?.R_Angles || "");
    setRightPupil(data?.R_Iris_pupil || "");
    setRightLens(data?.R_Lens || "");
    setRightLacrimalSyringing(data?.R_Lacrimal_syringing || "");
    setRightGonioscopy(data?.R_Gonioscopy || "");
    setRightOthers(data?.R_Others || "");
  }, [anterior, index]);

  const field = (label, right, setRight, left, setLeft) => (
    <tr>
      <td><i>{label}</i></td>
      <td><input value={right} onChange={(e) => setRight(e.target.value)} type="text" className="form-control form-control-sm" /></td>
      <td><input value={left} onChange={(e) => setLeft(e.target.value)} type="text" className="form-control form-control-sm" /></td>
    </tr>
  );

  const Edit = async () => {
    const formData = new FormData();
    formData.append("R_Intraocular_pressure_NCT", rightNCT);
    formData.append("R_Intraocular_pressure_Tonopen", rightTonopen);
    formData.append("R_Intraocular_pressure_AT", rightAT);
    formData.append("R_Eyelids", rightEyelids);
    formData.append("R_Eyelashes", rightEyelashes);
    formData.append("R_Orbit", rightOrbit);
    formData.append("R_Extraocular_movements", rightExtraocularMovements);
    formData.append("R_Eye_position", rightEyePosition);
    formData.append("R_Sclera_episclera", rightSclera);
    formData.append("R_Conjunctiva", rightConjunctiva);
    formData.append("R_Cornea", rightCornea);
    formData.append("R_Anterior_chamber", rightAnteriorChamber);
    formData.append("R_Angles", rightAngles);
    formData.append("R_Iris_pupil", rightPupil);
    formData.append("R_Lens", rightLens);
    formData.append("R_Lacrimal_syringing", rightLacrimalSyringing);
    formData.append("R_Gonioscopy", rightGonioscopy);
    formData.append("R_Others", rightOthers);
    formData.append("L_Intraocular_pressure_NCT", leftNCT);
    formData.append("L_Intraocular_pressure_Tonopen", leftTonopen);
    formData.append("L_Intraocular_pressure_AT", leftAT);
    formData.append("L_Eyelids", leftEyelids);
    formData.append("L_Eyelashes", leftEyelashes);
    formData.append("L_Orbit", leftOrbit);
    formData.append("L_Extraocular_movements", leftExtraocularMovements);
    formData.append("L_Eye_position", leftEyePosition);
    formData.append("L_Sclera_episclera", leftSclera);
    formData.append("L_Conjunctiva", leftConjunctiva);
    formData.append("L_Cornea", leftCornea);
    formData.append("L_Anterior_chamber", leftAnteriorChamber);
    formData.append("L_Angles", leftAngles);
    formData.append("L_Iris_pupil", leftPupil);
    formData.append("L_Lens", leftLens);
    formData.append("L_Lacrimal_syringing", leftLacrimalSyringing);
    formData.append("L_Gonioscopy", leftGonioscopy);
    formData.append("L_Others", leftOthers);
    try {
      const result = await putData(`patient/v1/update/Anterior/${id}`, formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Anterior updated", showConfirmButton: false, timer: 2000 });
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
    formData.append("R_Intraocular_pressure_NCT", rightNCT);
    formData.append("R_Intraocular_pressure_Tonopen", rightTonopen);
    formData.append("R_Intraocular_pressure_AT", rightAT);
    formData.append("R_Eyelids", rightEyelids);
    formData.append("R_Eyelashes", rightEyelashes);
    formData.append("R_Orbit", rightOrbit);
    formData.append("R_Extraocular_movements", rightExtraocularMovements);
    formData.append("R_Eye_position", rightEyePosition);
    formData.append("R_Sclera_episclera", rightSclera);
    formData.append("R_Conjunctiva", rightConjunctiva);
    formData.append("R_Cornea", rightCornea);
    formData.append("R_Anterior_chamber", rightAnteriorChamber);
    formData.append("R_Angles", rightAngles);
    formData.append("R_Iris_pupil", rightPupil);
    formData.append("R_Lens", rightLens);
    formData.append("R_Lacrimal_syringing", rightLacrimalSyringing);
    formData.append("R_Gonioscopy", rightGonioscopy);
    formData.append("R_Others", rightOthers);
    formData.append("L_Intraocular_pressure_NCT", leftNCT);
    formData.append("L_Intraocular_pressure_Tonopen", leftTonopen);
    formData.append("L_Intraocular_pressure_AT", leftAT);
    formData.append("L_Eyelids", leftEyelids);
    formData.append("L_Eyelashes", leftEyelashes);
    formData.append("L_Orbit", leftOrbit);
    formData.append("L_Extraocular_movements", leftExtraocularMovements);
    formData.append("L_Eye_position", leftEyePosition);
    formData.append("L_Sclera_episclera", leftSclera);
    formData.append("L_Conjunctiva", leftConjunctiva);
    formData.append("L_Cornea", leftCornea);
    formData.append("L_Anterior_chamber", leftAnteriorChamber);
    formData.append("L_Angles", leftAngles);
    formData.append("L_Iris_pupil", leftPupil);
    formData.append("L_Lens", leftLens);
    formData.append("L_Lacrimal_syringing", leftLacrimalSyringing);
    formData.append("L_Gonioscopy", leftGonioscopy);
    formData.append("L_Others", leftOthers);
    try {
      const result = await postData(`patient/v1/pre-clinical/anterior/${Aid}`, formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Anterior saved", showConfirmButton: false, timer: 2000 });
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
    setRightNCT(""); setRightTonopen(""); setRightAT(""); setRightEyelids("");
    setRightEyelashes(""); setRightOrbit(""); setRightExtraocularMovements("");
    setRightEyePosition(""); setRightSclera(""); setRightConjunctiva("");
    setRightCornea(""); setRightAnteriorChamber(""); setRightAngles("");
    setRightPupil(""); setRightLens(""); setRightLacrimalSyringing("");
    setRightGonioscopy(""); setRightOthers("");
    setLeftNCT(""); setLeftTonopen(""); setLeftAT(""); setLeftEyelids("");
    setLeftEyelashes(""); setLeftOrbit(""); setLeftExtraocularMovements("");
    setLeftEyePosition(""); setLeftSclera(""); setLeftConjunctiva("");
    setLeftCornea(""); setLeftAnteriorChamber(""); setLeftAngles("");
    setLeftPupil(""); setLeftLens(""); setLeftLacrimalSyringing("");
    setLeftGonioscopy(""); setLeftOthers("");
    onClose();
    onRefresh();
  }

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Anterior Segment</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="table-responsive-rf">
            <table className="table-rf">
              <thead>
                <tr>
                  <th style={{ width: 180 }}>Test</th>
                  <th>Right Eye</th>
                  <th>Left Eye</th>
                </tr>
              </thead>
              <tbody>
                {field("IOP (NCT)", rightNCT, setRightNCT, leftNCT, setLeftNCT)}
                {field("IOP (Tonopen)", rightTonopen, setRightTonopen, leftTonopen, setLeftTonopen)}
                {field("IOP (AT)", rightAT, setRightAT, leftAT, setLeftAT)}
                {field("Eyelids", rightEyelids, setRightEyelids, leftEyelids, setLeftEyelids)}
                {field("Eyelashes", rightEyelashes, setRightEyelashes, leftEyelashes, setLeftEyelashes)}
                {field("Orbit", rightOrbit, setRightOrbit, leftOrbit, setLeftOrbit)}
                {field("Extraocular Movements", rightExtraocularMovements, setRightExtraocularMovements, leftExtraocularMovements, setLeftExtraocularMovements)}
                {field("Eye Position", rightEyePosition, setRightEyePosition, leftEyePosition, setLeftEyePosition)}
                {field("Sclera", rightSclera, setRightSclera, leftSclera, setLeftSclera)}
                {field("Conjunctiva", rightConjunctiva, setRightConjunctiva, leftConjunctiva, setLeftConjunctiva)}
                {field("Cornea", rightCornea, setRightCornea, leftCornea, setLeftCornea)}
                {field("Anterior Chamber", rightAnteriorChamber, setRightAnteriorChamber, leftAnteriorChamber, setLeftAnteriorChamber)}
                {field("Angles", rightAngles, setRightAngles, leftAngles, setLeftAngles)}
                {field("Pupil", rightPupil, setRightPupil, leftPupil, setLeftPupil)}
                {field("Lens", rightLens, setRightLens, leftLens, setLeftLens)}
                {field("Lacrimal Syringing", rightLacrimalSyringing, setRightLacrimalSyringing, leftLacrimalSyringing, setLeftLacrimalSyringing)}
                {field("Gonioscopy", rightGonioscopy, setRightGonioscopy, leftGonioscopy, setLeftGonioscopy)}
                {field("Others", rightOthers, setRightOthers, leftOthers, setLeftOthers)}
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
