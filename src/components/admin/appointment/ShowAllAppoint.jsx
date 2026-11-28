import { useContext, useState, useEffect } from "react";
import MainContext from "../../../context/MainContext";
import { useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";

export default function ShowAllAppoint() {
  const {
    getAllAppointments,
    getPatientBranch,
    PatientBranch,
    AppointmentSearch,
  } = useContext(MainContext);
  const [allAppointments, setallAppointments] = useState([]);
  const [city, setCity] = useState("Select-Branch");
  const [searchKey, setSearchKey] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    getPatientBranch();
    async function loadFirstPage() {
      const res = await getAllAppointments(1, city);
      setallAppointments(res.data);
      setHasMore(1 < res.totalPages);
    }
    loadFirstPage();
  }, [city]);

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    let res;
    if (searchKey) {
      res = await AppointmentSearch(searchKey, nextPage);
    } else {
      res = await getAllAppointments(nextPage, city);
    }
    setallAppointments((prev) => [...prev, ...res.data]);
    setPage(nextPage);
    setHasMore(nextPage < res.totalPages);
  };

  const searchAppointments = async (key) => {
    setSearchKey(key);
    setPage(1);
    const res = await AppointmentSearch(key);
    setallAppointments(res.data);
    setHasMore(1 < res.totalPages);
  };

  return (
    <div className="appointments-page">
      <div className="appointments-header">
        <div>
          <h2>All Appointments</h2>
          <p className="muted small">Branch: {city === "Select-Branch" ? "All Branches" : city}</p>
        </div>

        <div className="input-group d-flex w-auto">
          <select
            className="form-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ width: 220 }}
          >
            <option value="Select-Branch">- Select Branch -</option>
            {PatientBranch.map((Patient, i) => (
              <option key={i} value={Patient.Branch}>{Patient.Branch}</option>
            ))}
          </select>
          <i className="bi bi-search text-muted ms-2"></i>
          <input
            type="text"
            placeholder="Search patient, MRD ID, phone..."
            className="form-control"
            value={searchKey}
            onChange={(e) => searchAppointments(e.target.value)}
          />
        </div>
      </div>

      <div className="table-responsive-rf">
        <table className="table-rf">
          <thead>
            <tr>
              <th style={{ width: 50 }}>Seq</th>
              <th>MRD No</th>
              <th>Patient Name</th>
              <th style={{ width: 120 }}>Sex / Age</th>
              <th>City</th>
              <th>Appointment Id</th>
              <th style={{ width: 130 }}>Date</th>
              <th style={{ width: 100 }}>Time</th>
              <th style={{ width: 140 }}>Contact</th>
              <th style={{ width: 110 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {allAppointments.length > 0 ? (
              allAppointments.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item?.P_id}</td>
                  <td>{item?.patient?.FullName}</td>
                  <td>{`${item?.patient?.Gender}/${item?.patient?.Age}`}</td>
                  <td>{item?.patient?.City}</td>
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
                  <div className="empty-state-rf" style={{ padding: 1 }}>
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
          dataLength={allAppointments.length}
          next={fetchMoreData}
          hasMore={hasMore}
          loader={<h6 className="text-center p-2 muted">Loading more...</h6>}
          scrollableTarget="scrollableDiv"
          endMessage={<p className="text-center text-muted">No more data to load</p>}
        />
      </div>
    </div>
  );
}
