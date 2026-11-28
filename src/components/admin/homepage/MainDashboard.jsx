import RegistrationFrom from "../appointment/RegistrationFrom";
import BookAppoint from "../appointment/BookAppoint";
import { useContext, useEffect, useState } from "react";
import MainContext from "../../../context/MainContext";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import InfiniteScroll from "react-infinite-scroll-component";

export default function MainDashboard() {
  const {
    getAllTodayAppointments,
    getAppointmentCount,
    changeStatus,
    getPatientBranch,
    PatientBranch,
    getDoctorsDetail,
  } = useContext(MainContext);
  const navigate = useNavigate();
  const [doctorId, setDoctorId] = useState(localStorage.getItem("doctorId"));
  const [deptCounts, setDeptCounts] = useState({});
  const [hasMore, setHasMore] = useState();
  const [allTodayAppointments, setallTodayAppointments] = useState([]);
  const [page, setPage] = useState(1);
  const [city, setCity] = useState("Select-Branch");
  const socketURL = import.meta.env.VITE_socketURL || "http://localhost:8001/";

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getPatientBranch();

    if (!doctorId || doctorId === undefined || doctorId === "") {
      navigate("/");
    }

    async function loadFirstPage() {
      const res = await getAllTodayAppointments(1, city);
      setallTodayAppointments(res.data);
      setHasMore(1 < res.totalPages);
    }

    loadFirstPage();

    getAppointmentCount()
      .then((data) => {
        setDeptCounts(data.count);
      })
      .catch((e) => {
        console.log(e);
      });

    if (
      !localStorage.getItem("branch") ||
      localStorage.getItem("branch") === "undefined" ||
      localStorage.getItem("branch") === ""
    ) {
      const id = localStorage.getItem("doctorId");
      getDoctorsDetail(id);
    }

    // socket io connection and event listeners
    const socket = io(socketURL, {
      withCredentials: true,
      transports: ["websocket"],
      secure: true,
    });
    socket.on("connect", () => {
      // console.log("Connected to main service:", socket.id);
    });
    socket.on("connect_error", (err) => console.error("Socket Error:", err.message));
    // this listen on the event appointmentUpdated
    socket.on("appointmentUpdated", (data) => {
      const { result } = data;
      setDeptCounts(result);
    });
    return () => {
      socket.off("appointmentUpdated");
      socket.disconnect();
    };
  }, [city]);

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    const res = await getAllTodayAppointments(nextPage, city);

    setallTodayAppointments((prev) => [...prev, ...res.data]);
    setPage(nextPage);
    setHasMore(nextPage < res.totalPages);
  };

  const handleStatusChange = async (id, status) => {
    allTodayAppointments.find((item) => item.id === id).status = status;
    await changeStatus(id, status);
  };

  const refreshDashboard = async () => {
    setPage(1);

    const res = await getAllTodayAppointments(1, city);
    setallTodayAppointments(res.data);
    setHasMore(1 < res.totalPages);

    closeDialog(); // close modal
  };

  const [showDialog, setShowDialog] = useState(false);
  const [modalPage, setModalPage] = useState("registration");

  const openDialog = () => setShowDialog(true);
  const closeDialog = () => setShowDialog(false);

  const showPage = (props) => {
    if (props === "registration") {
      return <div><RegistrationFrom onRefresh={refreshDashboard} /></div>;
    }
    else if (props === "bookappoint") {
      return <div><BookAppoint onRefresh={refreshDashboard} close={closeDialog} /></div>;
    }
    return null;
  };

  const renderModal = () => {
    if (!showDialog) return null;

    return (
      <div className="modal-overlay-rf" onClick={closeDialog}>
        <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-rf">
            <div className="flex gap-2">
              <button
                className={`btn-rf btn-outline-rf btn-sm ${modalPage === "registration" ? "bg-primary-rf text-white border-primary-rf" : ""}`}
                onClick={() => setModalPage("registration")}
              >
                Registration
              </button>
              <button
                className={`btn-rf btn-outline-rf btn-sm ${modalPage === "bookappoint" ? "bg-primary-rf text-white border-primary-rf" : ""}`}
                onClick={() => setModalPage("bookappoint")}
              >
                Book Appointment
              </button>
            </div>
            <button className="btn-close-rf" onClick={closeDialog}>
              &times;
            </button>
          </div>
          <div className="modal-body-rf">
            {showPage(modalPage)}
          </div>
        </div>
      </div>
    );
  };

  /* Searching */
  const filteredAppointments = allTodayAppointments.filter((item) => {
    const term = searchTerm.toLowerCase();

    return (
      item?.P_id?.toString().toLowerCase().includes(term) ||
      item?.patient?.FullName?.toLowerCase().includes(term) ||
      item?.patient?.Phone?.toLowerCase().includes(term) ||
      item?.id?.toString().toLowerCase().includes(term)
    );
  });

  const deptLabels = [
    "Reception",
    "Refraction",
    "Consultation",
    "Investigation",
    "Pharmacy",
    "Optical",
    "Councelling",
    "Miscellaneous",
  ];

  return (
    <div>
      {/* Page header */}
      <div className="d-flex flex-wrap align-items-center justify-between mb-4 gap-3">
        <div>
          <h2 className="mb-0">Patient Dashboard</h2>
          <p className="muted small">Today's appointments</p>
        </div>

        <div className="input-group d-flex w-auto">
          <i className="bi bi-search text-muted"></i>
          <input
            type="text"
            placeholder="Search patient, MRD ID, phone..."
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Department stat chips */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {deptLabels.map((label) => (
            <span
              key={label}
              className={`badge-rf bg-light-rf`}
              title={`${label}: ${deptCounts[label] || 0}`}
            >
              {label} <span className="fw-bold">{deptCounts[label] || 0}</span>
            </span>
          ))}
          <button
            className="btn-rf btn-primary-rf btn-sm"
            onClick={openDialog}
          >
            <i className="bi bi-person-plus"></i> Registration / Book Appointment
          </button>
        </div>
        <div className="mt-3">
          <label className="form-label small mb-1">Branch</label>
          <select
            className="form-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="Select-Branch">- Select Branch -</option>
            {PatientBranch.map((Patient, i) => (
              <option key={i} value={Patient.Branch}>
                {Patient.Branch}
              </option>
            ))}
          </select>
        </div>
      </div>

      {renderModal()}

      {/* Appointments table */}
      <div className="table-responsive-rf">
        <table className="table-rf">
          <thead>
            <tr>
              <th style={{ width: 50 }}>Seq</th>
              <th>MRD ID</th>
              <th>Patient Name</th>
              <th>Status</th>
              <th style={{ width: 110 }}>Sex / Age</th>
              <th>Appointment Id</th>
              <th style={{ width: 130 }}>Date</th>
              <th style={{ width: 100 }}>Time</th>
              <th style={{ width: 140 }}>Contact</th>
              <th style={{ width: 110 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {allTodayAppointments.length > 0 ? (
              filteredAppointments.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item?.P_id}</td>
                  <td>{item?.patient?.FullName}</td>
                  <td>
                    <select
                      className="form-select"
                      value={item?.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                    >
                      <option value="Reception">Reception</option>
                      <option value="Refraction">Refraction</option>
                      <option value="Consultation">Consultation</option>
                      <option value="Investigation">Investigation</option>
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="Optical">Optical</option>
                      <option value="Counselling">Counselling</option>
                      <option value="Miscellaneous">Miscellaneous</option>
                    </select>
                  </td>
                  <td>{`${item?.patient?.Gender}/${item?.patient?.Age}`}</td>
                  <td>{item?.id}</td>
                  <td>{new Date(item?.Appointment_date).toLocaleDateString()}</td>
                  <td>{item?.Time}</td>
                  <td>{item?.patient?.Phone}</td>
                  <td>
                    <button
                      className="btn-rf btn-outline-rf btn-sm"
                      onClick={() =>
                        window.open(`/dashboard/${item.P_id}/${item.id}`, "_top")
                      }
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="text-center py-4">
                  <div className="empty-state-rf" style={{ padding: 2 }}>
                    <i className="bi bi-calendar-x"></i>
                    <p className="mb-0">No appointments found</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div id="scrollableDiv" className="table-responsive-rf" style={{ height: "1px" }}>
        <InfiniteScroll
          dataLength={allTodayAppointments.length}
          next={fetchMoreData}
          hasMore={hasMore}
          loader={<h6 className="text-center p-2 muted">Loading more...</h6>}
          scrollableTarget="scrollableDiv"
          endMessage={
            <p className="text-center text-muted">
              No more data to load
            </p>
          }
        />
      </div>
    </div>
  );
}
