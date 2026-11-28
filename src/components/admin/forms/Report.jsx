import { useState, useRef, useEffect } from "react";
import { currentDate, postData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import cart from "../../../assets/cart.png";
import { useParams } from "react-router-dom";

export default function Report({ onClose, onRefresh }) {
  const { id } = useParams();
  const [reportName, setReportName] = useState("");
  const [uploadReport, setUploadReport] = useState({ bytes: "", fileName: cart });
  const [loading, setLoading] = useState(false);

  const handleReport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadReport({ bytes: file, fileName: URL.createObjectURL(file), type: file.type });
  };

  function resetData() {
    setReportName("");
    setUploadReport({ bytes: "", fileName: cart });
    onClose();
    onRefresh();
  }

  const handleSubmit = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("name", reportName);
    formData.append("file", uploadReport.bytes);
    try {
      const result = await postData(`patient/v1/report/${id}`, formData);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Report submitted", showConfirmButton: false, timer: 2000 });
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Submit failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      Swal.fire({ position: "top-end", icon: "error", title: "Server error", showConfirmButton: false, timer: 2000 });
    } finally {
      resetData();
      onClose();
      onRefresh();
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay-rf" onClick={onClose}>
      <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-rf">
          <h5>Upload Report</h5>
          <button className="btn-close-rf" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body-rf">
          <div className="mb-3">
            <label className="form-label">Report Name</label>
            <input value={reportName} onChange={(e) => setReportName(e.target.value)} className="form-control" placeholder="Type report name..." />
          </div>
          <div className="mb-3">
            <label className="form-label">Upload File</label>
            <div className="d-flex align-items-center gap-2">
              <button type="button" className="btn-rf btn-outline-rf" onClick={() => document.getElementById("reportUpload")?.click()}>
                Choose File
              </button>
              <input id="reportUpload" onChange={handleReport} type="file" accept="image/*,video/*" hidden />
            </div>
            {uploadReport.type?.startsWith("image") ? (
              <img src={uploadReport.fileName} style={{ width: 80, height: 80, borderRadius: "var(--rf-radius)", marginTop: "0.5rem" }} alt="preview" />
            ) : uploadReport.type?.startsWith("video") ? (
              <video src={uploadReport.fileName} width="80" height="50" controls style={{ marginTop: "0.5rem" }} />
            ) : (
              <img src={cart} style={{ width: 50, height: 50, marginTop: "0.5rem" }} alt="default" />
            )}
          </div>
        </div>
        <div className="modal-footer-rf">
          <button type="button" className="btn-rf btn-ghost-rf" onClick={onClose}>Cancel</button>
          <button type="button" className="btn-rf btn-primary-rf" onClick={handleSubmit} disabled={loading}>
            {loading ? "Uploading..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
