import { useContext, useEffect } from "react";
import MainContext from "../../../context/MainContext";
import { useNavigate } from "react-router-dom";

export default function ShowProduct() {
  const navigate = useNavigate();
  const { product, getAllProduct } = useContext(MainContext);

  useEffect(() => { getAllProduct(); }, []);

  const handleNavigateData = (item) => {
    navigate("/addproduct", { state: { product: [item], show: "edit" } });
  };

  return (
    <div className="appointments-page">
      <div className="appointments-header">
        <div>
          <h2>Products</h2>
          <p className="muted small">Manage medicine inventory</p>
        </div>
      </div>

      <div className="table-responsive-rf">
        <table className="table-rf">
          <thead>
            <tr>
              <th style={{ width: 50 }}>Seq</th>
              <th>Medicine Id</th>
              <th>Medicine Name</th>
              <th style={{ width: 140 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {product.length > 0 ? (
              product.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>
                    <button className="btn-rf btn-outline-rf btn-sm" onClick={() => handleNavigateData(item)}>
                      Update
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center py-4">
                  <div className="empty-state-rf" style={{ padding: 1 }}>
                    <i className="bi bi-box"></i>
                    <p className="mb-0">No products found</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
