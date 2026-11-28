import { useContext, useEffect, useState } from "react";
import { postData, putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import MainContext from "../../../context/MainContext";
import { useLocation, useNavigate } from "react-router-dom";

export default function AddProduct() {
  const location = useLocation();
  const editData = location?.state?.product;
  const mode = location?.state?.show || "";
  const { getAllCompany, supplier } = useContext(MainContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [supplierId, setSupplierId] = useState("");
  const [product, setProduct] = useState("");
  const [packing, setPacking] = useState("");
  const [company, setCompany] = useState("");
  const [tablet, setTablet] = useState("");
  const [mrp, setMRP] = useState("");
  const [cgst, setCGST] = useState("");
  const [prate, setPRate] = useState("");
  const [case1, setCase1] = useState("");
  const [sgst, setSgst] = useState("");

  useEffect(() => { getAllCompany(); }, []);

  useEffect(() => {
    if (!editData || editData.length === 0) return;
    setSupplierId(editData[0]?.supplierId || "");
    setProduct(editData[0]?.name || "");
    setPacking(editData[0]?.packing || "");
    setCompany(editData[0]?.company || "");
    setTablet(editData[0]?.tablet || "");
    setMRP(editData[0]?.mrp || "");
    setPRate(editData[0]?.Prate || "");
    setCGST(editData[0]?.cgst || "");
    setSgst(editData[0]?.sgst || "");
    setCase1(editData[0]?.ConvCASE || "");
  }, [editData]);

  const handleSubmitData = async () => {
    setLoading(true);
    const formDataObj = {
      supplierId, name: product, packing, company,
      mrp: parseFloat(mrp) || 0, ConvCASE: case1, sgst, Prate: prate, Tabs: tablet,
      cgst,
    };
    try {
      const result = await postData("medical/api/addMedicine", formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Product saved successfully", showConfirmButton: false, timer: 2000 });
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Save failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const handleEditData = async () => {
    setLoading(true);
    const formDataObj = {
      id: editData?.[0]?.id, name: product, address: company, email: "", phone: "",
      gstNo: cgst, DLno: sgst,
    };
    try {
      const result = await putData(`medical/api/update/supplier/${editData?.[0]?.id}`, formDataObj);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Product updated successfully", showConfirmButton: false, timer: 2000 });
        navigate("/showproduct");
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Update failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const resetData = () => {
    setSupplierId(""); setProduct(""); setPacking(""); setCompany(""); setTablet("");
    setMRP(""); setCGST(""); setPRate(""); setCase1(""); setSgst("");
  };

  return (
    <div className="registration-page">
      <div className="registration-header">
        <div className="flex justify-between align-items-center">
          <div>
            <h2>{mode === "edit" ? "Edit Product" : "Add Product"}</h2>
            <p className="muted small">Manage medicine product details</p>
          </div>
          <button className="btn-rf btn-outline-rf btn-sm" onClick={() => navigate("/showproduct")}>
            <i className="bi bi-box-seam"></i> Show Products
          </button>
        </div>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          <form onSubmit={(e) => { e.preventDefault(); mode === "edit" ? handleEditData() : handleSubmitData(); }} noValidate>
            <div className="grid-rf grid-cols-lg gap-3 mb-4">
              <div className="mb-3">
                <label className="form-label">Supplier ID</label>
                <input value={supplierId} onChange={(e) => setSupplierId(e.target.value)} type="text" className="form-control" placeholder="Enter Supplier ID" />
              </div>
              <div className="mb-3">
                <label className="form-label">Product Name</label>
                <input value={product} onChange={(e) => setProduct(e.target.value)} type="text" className="form-control" placeholder="Enter Product Name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Packing</label>
                <input value={packing} onChange={(e) => setPacking(e.target.value)} type="text" className="form-control" placeholder="Enter Packing" />
              </div>
              <div className="mb-3">
                <label className="form-label">Company</label>
                <input value={company} onChange={(e) => setCompany(e.target.value)} type="text" className="form-control" placeholder="Enter Company" />
              </div>
              <div className="mb-3">
                <label className="form-label">MRP</label>
                <input value={mrp} onChange={(e) => setMRP(e.target.value)} type="text" className="form-control" placeholder="Enter MRP" />
              </div>
              <div className="mb-3">
                <label className="form-label">Purchase Rate</label>
                <input value={prate} onChange={(e) => setPRate(e.target.value)} type="text" className="form-control" placeholder="Enter Purchase Rate" />
              </div>
              <div className="mb-3">
                <label className="form-label">CGST</label>
                <input value={cgst} onChange={(e) => setCGST(e.target.value)} type="text" className="form-control" placeholder="Enter CGST" />
              </div>
              <div className="mb-3">
                <label className="form-label">SGST</label>
                <input value={sgst} onChange={(e) => setSgst(e.target.value)} type="text" className="form-control" placeholder="Enter SGST" />
              </div>
              <div className="mb-3">
                <label className="form-label">Conv CASE</label>
                <input value={case1} onChange={(e) => setCase1(e.target.value)} type="text" className="form-control" placeholder="Enter Conv CASE" />
              </div>
              <div className="mb-3">
                <label className="form-label">Tablets</label>
                <input value={tablet} onChange={(e) => setTablet(e.target.value)} type="text" className="form-control" placeholder="Enter Tablets" />
              </div>
            </div>

            <div className="d-flex gap-2 justify-content-end">
              <button type="button" className="btn-rf btn-ghost-rf" onClick={resetData}>Cancel</button>
              <button type="submit" className="btn btn-primary-rf" disabled={loading}>
                {loading ? "Saving..." : mode === "edit" ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
