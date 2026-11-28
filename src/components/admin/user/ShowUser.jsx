import MainContext from "../../../context/MainContext";
import { putData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ShowUser() {
  const navigate = useNavigate();

  const [showDialog, setShowDialog] = useState(false);
  const { allUsers, getAllUser } = useContext(MainContext);
  const [role, setRole] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [passwoard, setPasswoard] = useState("");
  const [confirmPasswoard, setConfirmPasswoard] = useState("");
  const [staff, setStaff] = useState("");
  const [empStatus, setEmpStatus] = useState("");
  const [userId, setUserId] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getAllUser();
  }, []);

  const openDailog = (user) => {
    setShowDialog(true);
    setUserId(user?.id);
    setRole(user?.Department || user?.role || "");
    setEmployeeId(user?.id);
    setName(user?.FullName);
    setMobile(user?.Phone);
    setEmpStatus(user?.Designation || user?.status || "");
  };

  const closeDailog = () => {
    setShowDialog(false);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const body = {
        role,
        employeeId,
        name: name,
        mobile,
        password: passwoard,
        staff,
        status: empStatus,
      };
      if (userId) {
        await putData(`user/v1/update/${userId}`, body);
        Swal.fire({ position: "top-end", icon: "success", title: "User updated", showConfirmButton: false, timer: 2000 });
      } else {
        await putData("user/v1/create", body);
        Swal.fire({ position: "top-end", icon: "success", title: "User added", showConfirmButton: false, timer: 2000 });
      }
      closeDailog();
      getAllUser();
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Save failed", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const renderModal = () => {
    if (!showDialog) return null;
    return (
      <div className="modal-overlay-rf" onClick={closeDailog}>
        <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-rf">
            <h5>{userId ? "Edit User" : "Add User"}</h5>
            <button className="btn-close-rf" onClick={closeDailog}>
              &times;
            </button>
          </div>
          <div className="modal-body-rf">
            <div className="mb-3">
              <label className="form-label">Role</label>
              <select
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="">Select Role</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Manager">Manager</option>
                <option value="EDF Staff">EDF Staff</option>
                <option value="App User">App User</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Employee Id</label>
              <input
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Employee Id"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Full Name"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Mobile no.</label>
              <input
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Mobile no."
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                value={passwoard}
                onChange={(e) => setPasswoard(e.target.value)}
                type="password"
                className="form-control"
                placeholder="Enter Password"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                value={confirmPasswoard}
                onChange={(e) => setConfirmPasswoard(e.target.value)}
                type="password"
                className="form-control"
                placeholder="Enter Confirm Password"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Department</label>
              <input
                value={staff}
                onChange={(e) => setStaff(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Department"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Employee Status</label>
              <input
                value={empStatus}
                onChange={(e) => setEmpStatus(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Enter Employee Status"
              />
            </div>
          </div>
          <div className="modal-footer-rf">
            <button
              type="button"
              className="btn-rf btn-ghost-rf"
              onClick={closeDailog}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn-rf btn-primary-rf"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Saving..." : userId ? "Update User" : "Add User"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setLoading(true);
    try {
      await putData(`user/v1/delete/${id}`, {});
      Swal.fire({ position: "top-end", icon: "success", title: "User deleted", showConfirmButton: false, timer: 2000 });
      getAllUser();
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Delete failed", showConfirmButton: false, timer: 2000 });
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = allUsers.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item?.FullName?.toLowerCase().includes(term) ||
      item?.Phone?.toLowerCase().includes(term)
    );
  });

  return (
    <div>
      {renderModal()}

      <div className="d-flex flex-wrap align-items-center justify-between mb-4 gap-3">
        <div>
          <h2 className="mb-0">Users</h2>
          <p className="muted small">Manage system users</p>
        </div>

        <div className="input-group d-flex w-auto">
          <i className="bi bi-search text-muted"></i>
          <input
            type="text"
            placeholder="Search user name or phone..."
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          className="btn-rf btn-primary-rf"
          onClick={() => {
            setUserId("");
            setRole(""); setEmployeeId(""); setName("");
            setMobile(""); setPasswoard(""); setConfirmPasswoard("");
            setStaff(""); setEmpStatus("");
            setShowDialog(true);
          }}
        >
          <i className="bi bi-person-plus-fill"></i> Add User
        </button>
      </div>

      <div className="table-responsive-rf">
        <table className="table-rf">
          <thead>
            <tr>
              <th style={{ width: 50 }}>Seq</th>
              <th>Name</th>
              <th>Employee Id</th>
              <th>Mobile no.</th>
              <th>Department</th>
              <th>Employee Status</th>
              <th style={{ width: 140 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.length > 0 ? (
              filteredUsers.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item.FullName}</td>
                  <td>{item.id}</td>
                  <td>{item.Phone}</td>
                  <td>{item.Department}</td>
                  <td>{item.Designation}</td>
                  <td>
                    <div className="d-flex gap-2 justify-content-center">
                      <button
                        className="btn-rf btn-outline-rf btn-sm"
                        onClick={() => openDailog(item)}
                      >
                        Update
                      </button>
                      <button
                        className="btn-rf btn-danger-rf btn-sm"
                        onClick={() => deleteUser(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-4">
                  <div className="empty-state-rf" style={{ padding: 1 }}>
                    <i className="bi bi-person-badge"></i>
                    <p className="mb-0">No users found</p>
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
