import { useEffect, useState } from "react";
import { postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";

export default function AddCompany() {
  const location = useLocation();
  const editData = location?.state?.product;
  const mode = location?.state?.show || "";
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gstno, setGST] = useState("");
  const [dlno, setDL] = useState("");

  useEffect(() => {
    if (!editData || editData.length === 0) return;
    setName(editData[0]?.name || "");
    setAddress(editData[0]?.address || "");
    setEmail(editData[0]?.email || "");
    setPhone(editData[0]?.phone || "");
    setGST(editData[0]?.gstNo || "");
    setDL(editData[0]?.DLno || "");
  }, [editData]);

  const handleSubmitData = async () => {
    setLoading(true);
    const formDataObj = { name, address, email, phone, gstNo: gstno, DLno: dlno };
    try {
      if (mode === "edit" && editData?.[0]?.id) {
        const result = await putData(`medical/api/update/supplier/${editData[0].id}`, formDataObj);
        if (result.status) {
          Swal.fire({ position: "top-end", icon: "success", title: "Company updated successfully", showConfirmButton: false, timer: 2000 });
          navigate("/showcompany");
        } else {
          Swal.fire({ position: "top-end", icon: "error", title: "Update failed", showConfirmButton: false, timer: 2000 });
        }
      } else {
        const result = await postData("medical/api/createCompany", formDataObj);
        if (result.status) {
          Swal.fire({ position: "top-end", icon: "success", title: "Company created successfully", showConfirmButton: false, timer: 2000 });
        } else {
          Swal.fire({ position: "top-end", icon: "error", title: "Creation failed", showConfirmButton: false, timer: 2000 });
        }
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  function resetData() {
    setName(""); setAddress(""); setEmail(""); setPhone(""); setGST(""); setDL("");
  }

  return (
    <div className="registration-page">
      <div className="registration-header">
        <div className="flex justify-between align-items-center">
          <div>
            <h2>{mode === "edit" ? "Edit Company" : "Add Company"}</h2>
            <p className="muted small">Manage supplier company details</p>
          </div>
          <button className="btn-rf btn-outline-rf btn-sm" onClick={() => navigate("/showcompany")}>
            <i className="bi bi-buildings"></i> Show Companies
          </button>
        </div>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          <form onSubmit={(e) => { e.preventDefault(); handleSubmitData(); }} noValidate>
            <div className="grid-rf grid-cols-md gap-3 mb-4">
              <div className="mb-3">
                <label className="form-label">Company Name</label>
                <input className="form-control" type="text" placeholder="Enter Company Name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Address</label>
                <input className="form-control" type="text" placeholder="Enter Address" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone No.</label>
                <input className="form-control" type="text" placeholder="Enter Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">GST No.</label>
                <input className="form-control" type="text" placeholder="Enter GST No" value={gstno} onChange={(e) => setGST(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">DL No.</label>
                <input className="form-control" type="text" placeholder="Enter DL No" value={dlno} onChange={(e) => setDL(e.target.value)} />
              </div>
            </div>

            <div className="d-flex gap-2 justify-content-end">
              <button type="button" className="btn-rf btn-ghost-rf" onClick={resetData}>Cancel</button>
              <button type="submit" className="btn btn-primary-rf" disabled={loading}>
                {loading ? "Saving..." : mode === "edit" ? "Update" : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
