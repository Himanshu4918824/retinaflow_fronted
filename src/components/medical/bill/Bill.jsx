import { useLocation, useNavigate } from "react-router-dom";
import MainContext from "../../../context/MainContext";
import { deleteData, postData, putData } from "../../../services/FetchNodeAdminServices";
import { useContext, useState, useEffect, useMemo } from "react";
import Swal from "sweetalert2";

export default function Bill() {
  const location = useLocation();
  const editData = location?.state?.product;
  const mode = location?.state?.show || "";

  const [billId, setBillId] = useState("");

  useEffect(() => {
    if (!editData || editData.length === 0) return;
    const bill = editData[0];
    setCompanyName(bill.supplierId || "");
    setBillNo(bill.invoiceNo || "");
    setDate(bill.invoiceDate ? bill.invoiceDate.slice(0, 10) : "");
    setDiscount(bill.discount || 0);
    setBillId(bill.items?.[0]?.billId || "");

    if (bill.items?.length > 0) {
      setItems(
        bill.items.map((i) => ({
          productId: i.productId || "",
          billNo: i.billNo,
          pack: i.pack || "",
          batchNo: i.batchNo || "",
          expiryDate: i.expiryDate ? i.expiryDate.slice(0, 10) : "",
          quantity: i.quantity || "",
          freeQty: i.freeQty || "",
          mrp: i.mrp || "",
          purchaseRate: i.purchaseRate || "",
          gstPercent: i.gstPercent || 0,
        }))
      );
    }
  }, [editData]);

  const { product, supplier, getAllCompany, getAllProduct } = useContext(MainContext);
  const navigate = useNavigate();

  const emptyRow = {
    productId: "", pack: "", batchNo: "", expiryDate: "", quantity: "",
    freeQty: "", mrp: "", purchaseRate: "", gstPercent: "", amount: "",
  };
  const [items, setItems] = useState([emptyRow]);

  const [companyName, setCompanyName] = useState("");
  const [billNo, setBillNo] = useState("");
  const [type, settype] = useState("");
  const [date, setDate] = useState("");
  const [sgstPay, setSgstPay] = useState(0);
  const [CgstPay, setCgstPay] = useState(0);
  const [round, setRound] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);

  const GST_SLABS = [0, 5, 12, 18, 28];

  const [gstSummary, setGstSummary] = useState(
    GST_SLABS.map((rate) => ({
      rate, total: 0, discount: 0, taxable: 0, sgst: 0, cgst: 0, totalGst: 0,
    }))
  );

  const calculatedGST = useMemo(() => {
    return GST_SLABS.map((rate) => {
      const filteredItems = items.filter((item) => Number(item.gstPercent) === rate);
      const total = filteredItems.reduce((sum, item) => {
        const qty = Number(item.quantity) || 0;
        const rateVal = Number(item.purchaseRate) || 0;
        return sum + qty * rateVal;
      }, 0);
      const taxable = total;
      const gstAmount = taxable * rate / 100;
      return {
        rate, total, discount: 0, taxable,
        sgst: gstAmount / 2, cgst: gstAmount / 2, totalGst: gstAmount,
      };
    });
  }, [items]);

  const totalAmount = useMemo(() => {
    return calculatedGST.reduce((sum, slab) => sum + slab.total + slab.totalGst, 0);
  }, [calculatedGST]);

  const totalGst = useMemo(() => {
    return calculatedGST.reduce((sum, slab) => sum + slab.totalGst, 0);
  }, [calculatedGST]);

  useEffect(() => {
    getAllCompany();
    getAllProduct();
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const isRowComplete = (row) => {
    return row.pack && row.batchNo && row.expiryDate && row.quantity && row.freeQty && row.mrp && row.purchaseRate && row.gstPercent;
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (index === items.length - 1 && isRowComplete(items[index])) {
        setItems([...items, emptyRow]);
      }
    }
  };

  const handleRemoveRow = (index) => {
    if (items.length === 1) {
      setItems([emptyRow]);
      return;
    }
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  const handleSave = async () => {
    setLoading(true);
    const filteredItems = items.filter((row) => isRowComplete(row));
    if (filteredItems.length === 0) {
      Swal.fire({ position: "top-end", icon: "error", title: "Please enter at least one item", showConfirmButton: false, timer: 2000 });
      setLoading(false);
      return;
    }
    const billData = {
      supplierId: companyName,
      invoiceNo: billNo,
      type,
      invoiceDate: new Date(date),
      items: filteredItems,
      roundOff: Math.ceil(totalAmount),
      discount,
    };
    try {
      const response = await postData("medical/api/PurchaseBill", billData);
      const result = response.data;
      if (result.success) {
        Swal.fire({ position: "top-end", icon: "success", title: "Bill saved successfully", showConfirmButton: false, timer: 2000 });
        setItems([emptyRow]);
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Failed to save bill", showConfirmButton: false, timer: 2000 });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({ position: "top-end", icon: "error", title: "Server error", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    setLoading(true);
    const filteredItems = items.filter((row) => isRowComplete(row));
    if (filteredItems.length === 0) {
      Swal.fire({ position: "top-end", icon: "error", title: "Please enter at least one item", showConfirmButton: false, timer: 2000 });
      setLoading(false);
      return;
    }
    const billData = {
      supplierId: companyName,
      invoiceNo: billNo,
      invoiceDate: new Date(date),
      items: filteredItems,
      roundOff: Math.ceil(totalAmount),
      discount,
    };
    try {
      const response = await putData(`medical/api/update/purchaseBill/${editData[0].id}`, billData);
      const result = response.data;
      if (result.success) {
        Swal.fire({ position: "top-end", icon: "success", title: "Bill updated successfully", showConfirmButton: false, timer: 2000 });
        setItems([emptyRow]);
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Failed to update bill", showConfirmButton: false, timer: 2000 });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({ position: "top-end", icon: "error", title: "Server error", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this bill?")) return;
    setLoading(true);
    try {
      const res = await deleteData(`medical/api/delete/purchaseBill/${editData[0].id}`);
      if (res.data.success) {
        Swal.fire({ position: "top-end", icon: "success", title: "Deleted", showConfirmButton: false, timer: 2000 });
        navigate("/showbill");
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Delete failed", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Server error", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  function resetData() {
    setItems([emptyRow]);
  }

  return (
    <div className="registration-page">
      <div className="registration-header">
        <div className="flex justify-between align-items-center">
          <div>
            <h2>{mode === "edit" ? "Edit Bill" : "New Purchase Bill"}</h2>
            <p className="muted small">Create or edit a purchase bill</p>
          </div>
          <button className="btn-rf btn-outline-rf btn-sm" onClick={() => navigate("/showbill")}>
            <i className="bi bi-receipt"></i> Show Bills
          </button>
        </div>
      </div>

      <div className="card-rf">
        <div className="card-body-rf">
          <form onSubmit={(e) => { e.preventDefault(); mode === "edit" ? handleEdit() : handleSave(); }} noValidate>
            <div className="grid-rf grid-cols-lg gap-3 mb-4">
              <div className="mb-3">
                <label className="form-label">Company / Supplier</label>
                <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} type="text" className="form-control" placeholder="Enter Company Name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Bill No.</label>
                <input value={billNo} onChange={(e) => setBillNo(e.target.value)} type="text" className="form-control" placeholder="Enter Bill No" />
              </div>
              <div className="mb-3">
                <label className="form-label">Type</label>
                <input value={type} onChange={(e) => settype(e.target.value)} type="text" className="form-control" placeholder="Enter Type" />
              </div>
              <div className="mb-3">
                <label className="form-label">Date</label>
                <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Discount</label>
                <input value={discount} onChange={(e) => setDiscount(e.target.value)} type="number" className="form-control" placeholder="0" />
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-medium">Items</span>
              <button type="button" className="btn-rf btn-ghost-rf btn-sm" onClick={() => setItems([...items, emptyRow])}>
                <i className="bi bi-plus"></i> Add Row
              </button>
            </div>
            <div className="table-responsive-rf mb-4">
              <table className="table-rf">
                <thead>
                  <tr>
                    <th style={{ width: 60 }}>Pack</th>
                    <th style={{ width: 100 }}>Batch No</th>
                    <th style={{ width: 110 }}>Expiry Date</th>
                    <th style={{ width: 70 }}>Qty</th>
                    <th style={{ width: 70 }}>Free Qty</th>
                    <th style={{ width: 80 }}>MRP</th>
                    <th style={{ width: 90 }}>Purchase Rate</th>
                    <th style={{ width: 70 }}>GST %</th>
                    <th style={{ width: 90 }}>Amount</th>
                    <th style={{ width: 50 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <input className="form-control form-control-sm" value={item.pack} onChange={(e) => handleChange(index, "pack", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={item.batchNo} onChange={(e) => handleChange(index, "batchNo", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={item.expiryDate} onChange={(e) => handleChange(index, "expiryDate", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={item.quantity} onChange={(e) => handleChange(index, "quantity", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={item.freeQty} onChange={(e) => handleChange(index, "freeQty", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={item.mrp} onChange={(e) => handleChange(index, "mrp", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={item.purchaseRate} onChange={(e) => handleChange(index, "purchaseRate", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={item.gstPercent} onChange={(e) => handleChange(index, "gstPercent", e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} />
                      </td>
                      <td>
                        <input className="form-control form-control-sm" value={(Number(item.purchaseRate) * Number(item.quantity) + (Number(item.purchaseRate) * Number(item.quantity)) * Number(item.gstPercent) / 100).toFixed(2)} disabled />
                      </td>
                      <td>
                        {items.length > 1 && (
                          <button type="button" className="btn-rf btn-danger-rf btn-sm btn-icon" onClick={() => handleRemoveRow(index)} aria-label="Remove row">
                            <i className="bi bi-x-circle"></i>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-medium">GST Summary</span>
            </div>
            <div className="table-responsive-rf mb-4">
              <table className="table-rf">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Total</th>
                    <th>Discount</th>
                    <th>Taxable</th>
                    <th>SGST</th>
                    <th>CGST</th>
                    <th>Total GST</th>
                  </tr>
                </thead>
                <tbody>
                  {calculatedGST.map((slab) => (
                    <tr key={slab.rate}>
                      <td>GST {slab.rate}%</td>
                      <td>{slab.total.toFixed(2)}</td>
                      <td>{slab.discount}</td>
                      <td>{slab.taxable.toFixed(2)}</td>
                      <td>{slab.sgst.toFixed(2)}</td>
                      <td>{slab.cgst.toFixed(2)}</td>
                      <td>{slab.totalGst.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex flex-wrap gap-3 justify-content-end mb-4">
              <div className="flex flex-col">
                <label className="form-label small muted">SGST Payable</label>
                <input value={totalGst / 2} disabled className="form-control form-control-sm" />
              </div>
              <div className="flex flex-col">
                <label className="form-label small muted">CGST Payable</label>
                <input value={totalGst / 2} disabled className="form-control form-control-sm" />
              </div>
              <div className="flex flex-col">
                <label className="form-label small muted">Round Off</label>
                <input value={Math.ceil(totalAmount) - totalAmount} disabled className="form-control form-control-sm" />
              </div>
              <div className="flex flex-col">
                <label className="form-label small muted">Total Amount</label>
                <input value={totalAmount} disabled className="form-control form-control-sm fw-bold" />
              </div>
            </div>

            <div className="d-flex gap-2 justify-content-end">
              <button type="button" className="btn-rf btn-ghost-rf" onClick={resetData}>Cancel</button>
              <button type="submit" className="btn btn-primary-rf" disabled={loading || !items.some(isRowComplete)}>
                {loading ? "Saving..." : mode === "edit" ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
