import { useState, useEffect } from "react";
import { currentDate, postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext } from "react";
import MainContext from "../../../context/MainContext";

// this is the single form component used by complaint & allergies
export default function Complaint({ stat, onClose, onRefresh, index }) {
  const [complain, setComplain] = useState("");
  const [complainId, setComplainId] = useState("");
  const { complaint, P_id, Aid, allergies } = useContext(MainContext);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (stat === "complaint") {
      setComplain(complaint[index]?.Complaint || complaint[0]?.Complaint || "");
      setComplainId(complaint[index]?.id || complaint[0]?.id || "");
    } else if (stat === "allergies") {
      setComplain(allergies || "");
    }
  }, [stat, complaint, allergies, index]);

  const resetData = () => {
    setComplain("");
    setComplainId("");
  };

  const Edit_Complain = async () => {
    setLoading(true);
    try {
      const result = await putData(
        `patient/v1/update/complaint/${complainId}`,
        { message: complain }
      );

      if (result.status) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Updated successfully",
          showConfirmButton: false,
          timer: 2000,
        });
      } else {
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Update failed",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      resetData();
      setLoading(false);
      onClose();
      onRefresh();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("D_id", localStorage.getItem("doctorId"));
    formData.append("message", complain);

    try {
      if (stat === "complaint") {
        const formDataObj = {};
        formData.forEach((value, key) => {
          formDataObj[key] = value;
        });
        const result = await postData(
          `patient/v1/pre-clinical/createComplaint/${Aid}`,
          formDataObj
        );
        DisplayAknowledgement(result.status);
      } else if (stat === "allergies") {
        const body = { allergies: complain };
        const result = await postData(
          `patient/v1/pre-clinical/allergies/${P_id}`,
          body
        );
        DisplayAknowledgement(result.status);
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "Something went wrong",
        showConfirmButton: false,
        timer: 2000,
      });
    } finally {
      resetData();
      setLoading(false);
      onClose();
      onRefresh();
    }
  };

  function DisplayAknowledgement(status) {
    if (status) {
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Saved successfully",
        showConfirmButton: false,
        timer: 2000,
      });
    } else {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "Save failed",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  }

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>
            {stat === "complaint" ? "Complaint" : "Allergies"}
          </h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="mb-3">
            <label className="form-label">
              {stat === "complaint" ? "Complaint" : "Allergies"}
            </label>
            <textarea
              value={complain}
              onChange={(e) => setComplain(e.target.value)}
              className="form-control"
              rows="4"
              placeholder={
                stat === "complaint"
                  ? "Add complaint"
                  : "Type allergies"
              }
              required
            />
          </div>
        </div>
        <div className="modal-footer-rf">
          <button
            type="button"
            className="btn-rf btn-ghost-rf"
            onClick={onClose}
          >
            Cancel
          </button>
          {stat === "complaint" && (
            <button
              type="button"
              className="btn-rf btn-outline-rf"
              onClick={Edit_Complain}
              disabled={loading}
            >
              {loading ? "Saving..." : "Edit"}
            </button>
          )}
          <button
            type="button"
            className="btn-rf btn-primary-rf"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Saving..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
