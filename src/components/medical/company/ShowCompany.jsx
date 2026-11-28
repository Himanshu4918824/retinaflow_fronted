import { useContext, useEffect } from "react";
import MainContext from "../../../context/MainContext";
import { useNavigate } from "react-router-dom";

export default function ShowCompany() {
  const navigate = useNavigate();
  const { supplier, getAllCompany } = useContext(MainContext);

  useEffect(() => { getAllCompany(); }, []);

  const handleNavigateData = (item) => {
    navigate("/addcompany", { state: { product: [item], show: "edit" } });
  };

  return (
    <div className="appointments-page">
      <div className="appointments-header">
        <div>
          <h2>Companies</h2>
          <p className="muted small">Manage supplier companies</p>
        </div>
      </div>

      <div className="table-responsive-rf">
        <table className="table-rf">
          <thead>
            <tr>
              <th style={{ width: 50 }}>Seq</th>
              <th>Supplier Id</th>
              <th>Company Name</th>
              <th style={{ width: 140 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {supplier.length > 0 ? (
              supplier.map((item, i) => (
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
                    <i className="bi bi-building"></i>
                    <p className="mb-0">No companies found</p>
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
