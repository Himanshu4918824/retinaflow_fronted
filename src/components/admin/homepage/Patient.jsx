import React, { useState, useEffect, useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import MainContext from "../../../context/MainContext";
import Complaint from "../forms/Complaint";
import History from "../forms/History";
import Diagnosis from "../forms/Diagnosis";
import Vision from "../forms/Vision";
import Refraction from "../forms/Refraction";
import Anterior from "../forms/Anterior";
import Posterior from "../forms/Posterior";
import Advice from "../forms/Advice";
import Report from "../forms/Report";
import Doctor from "../forms/Doctor";
import Medicine1 from "../forms/Medicine1";
import Surgery from "../forms/Surgery";
import AnteriorIcon from "../forms/AnteriorIcon";
import PosteriorIcon from "../forms/PosteriorIcon";

const ANTERIOR_PARAMS = [
  { label: "IOP (AT)", right: "R_Intraocular_pressure_AT", left: "L_Intraocular_pressure_AT" },
  { label: "IOP (NCT)", right: "R_Intraocular_pressure_NCT", left: "L_Intraocular_pressure_NCT" },
  { label: "IOP (Tonopen)", right: "R_Intraocular_pressure_Tonopen", left: "L_Intraocular_pressure_Tonopen" },
  { label: "Eyelids", right: "R_Eyelids", left: "L_Eyelids" },
  { label: "Eyelashes", right: "R_Eyelashes", left: "L_Eyelashes" },
  { label: "Orbit", right: "R_Orbit", left: "L_Orbit" },
  { label: "Extraocular Movements", right: "R_Extraocular_movements", left: "L_Extraocular_movements" },
  { label: "Eye Position", right: "R_Eye_position", left: "L_Eye_position" },
  { label: "Sclera / Episclera", right: "R_Sclera_episclera", left: "L_Sclera_episclera" },
  { label: "Conjunctiva", right: "R_Conjunctiva", left: "L_Conjunctiva" },
  { label: "Cornea", right: "R_Cornea", left: "L_Cornea" },
  { label: "Anterior Chamber", right: "R_Anterior_chamber", left: "L_Anterior_chamber" },
  { label: "Angles", right: "R_Angles", left: "L_Angles" },
  { label: "Iris / Pupil", right: "R_Iris_pupil", left: "L_Iris_pupil" },
  { label: "Lens", right: "R_Lens", left: "L_Lens" },
  { label: "Lacrimal Syringing", right: "R_Lacrimal_syringing", left: "L_Lacrimal_syringing" },
  { label: "Gonioscopy", right: "R_Gonioscopy", left: "L_Gonioscopy" },
  { label: "Others", right: "R_Others", left: "L_Others" },
];

const POSTERIOR_PARAMS = [
  { label: "Media", right: "R_Media", left: "L_Media" },
  { label: "Vitreous", right: "R_Vitreous", left: "L_Vitreous" },
  { label: "Retina", right: "R_Retina", left: "L_Retina" },
  { label: "Optic Nerve Head", right: "R_Optic_nerve_head", left: "L_Optic_nerve_head" },
  { label: "Choroid", right: "R_Choroid", left: "L_Choroid" },
  { label: "Macula", right: "R_Macula", left: "L_Macula" },
  { label: "Others", right: "R_Others", left: "L_Others" },
];

const VISION_ROWS = [
  { label: "Distance Unaided", right: "R_Distance_unaided", left: "L_Distance_unaided" },
  { label: "Distance With Pin Hole", right: "R_Distance_With_Pin_Hole", left: "L_Distance_With_Pin_Hole" },
  { label: "Distance With CT", right: "R_Distance_With_CT", left: "L_Distance_With_CT" },
  { label: "Distance With PMT", right: "R_Distance_With_PMT", left: "L_Distance_With_PMT" },
  { label: "Distance With Previous Glasses", right: "R_Distance_with_previous_glasses", left: "L_Distance_with_previous_glasses" },
  { label: "Distance With Current Subjective", right: "R_Distance_with_current_subjective", left: "L_Distance_with_current_subjective" },
  { label: "Near Unaided", right: "R_Near_unaided", left: "L_Near_unaided" },
  { label: "Near With Previous Glasses", right: "R_Near_with_previous_glasses", left: "L_Near_with_previous_glasses" },
  { label: "Near With Current Subjective", right: "R_Near_with_current_subjective", left: "L_Near_with_current_subjective" },
];

export default function Patient({
  onRefresh = () => {},
  selectedPrintFields,
  status = "",
  onStatusChange,
  onOpenPrint,
  onBack,
  patientIdParam,
  appointmentIdParam,
}) {
  const navigate = useNavigate();
  const {
    P_id,
    Aid,
    patientData,
    DoctorDetail,
    allergies,
    PatientReports,
    complaint,
    histroy,
    diagnosisList,
    vision,
    refractionData,
    anterior,
    posterior,
    treatment,
    Medicine,
    surgery,
    Advise,
    deleteComplaint,
    deleteHistroy,
    deleteDiagnosis,
    deleteVision,
    deleteRefraction,
    deleteAnterior,
    deletePosterior,
    deleteTreatment,
    deleteMedicine,
    deleteSurgery,
    deleteAdvise,
  } = useContext(MainContext);

  const [showDialog, setShowDialog] = useState(false);
  const [modalPage, setModalPage] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeNav, setActiveNav] = useState("complaints");
  const [printSection, setPrintSection] = useState(null);

  const [visionDate, setVisionDate] = useState("");
  const [refractionDate, setRefractionDate] = useState("");
  const [anteriorDate, setAnteriorDate] = useState("");
  const [posteriorDate, setPosteriorDate] = useState("");

  const serverFilesURL =
    import.meta.env.VITE_Server_files_url || "http://localhost:8001";

  const safeValue = (val) => {
    if (
      val === undefined ||
      val === null ||
      val === "undefined" ||
      val === "null"
    ) {
      return "";
    }
    return String(val).trim();
  };

  const formatDate = (val) => {
    if (!val) return "—";
    const parsed = new Date(val);
    return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleDateString();
  };

  const hasContent = (item, keys) =>
    Boolean(item && keys.some((k) => safeValue(item[k]) !== ""));

  const complaints = useMemo(
    () => (complaint || []).filter((c) => c?.id || safeValue(c?.Complaint)),
    [complaint]
  );

  const histories = useMemo(
    () =>
      (histroy || []).filter((h) =>
        hasContent(h, [
          "id",
          "Systemic_illness",
          "Treatment_Histroy",
          "Dite_Histroy",
          "Family_Histroy",
        ])
      ),
    [histroy]
  );

  const diagnoses = useMemo(
    () =>
      (diagnosisList || []).filter((d) =>
        hasContent(d, ["id", "R_eye", "L_eye", "Systemic", "Others"])
      ),
    [diagnosisList]
  );

  const visions = useMemo(
    () =>
      (vision || []).filter(
        (v) =>
          v?.id ||
          v?.created_at ||
          hasContent(
            v,
            VISION_ROWS.flatMap((r) => [r.right, r.left])
          )
      ),
    [vision]
  );

  const refractions = useMemo(
    () =>
      (refractionData || []).filter(
        (r) =>
          r?.id ||
          r?.created_at ||
          hasContent(r, [
            "R_D_SPH",
            "R_D_CYL",
            "L_D_SPH",
            "L_D_CYL",
            "R_N_SPH",
            "L_N_SPH",
          ])
      ),
    [refractionData]
  );

  const anteriors = useMemo(
    () =>
      (anterior || []).filter(
        (a) =>
          a?.id ||
          a?.created_at ||
          hasContent(
            a,
            ANTERIOR_PARAMS.flatMap((p) => [p.right, p.left])
          )
      ),
    [anterior]
  );

  const posteriors = useMemo(
    () =>
      (posterior || []).filter(
        (p) =>
          p?.id ||
          p?.created_at ||
          hasContent(
            p,
            POSTERIOR_PARAMS.flatMap((r) => [r.right, r.left])
          )
      ),
    [posterior]
  );

  const investigations = useMemo(
    () =>
      (treatment || []).filter((t) =>
        hasContent(t, ["id", "type", "message"])
      ),
    [treatment]
  );

  const medicines = useMemo(
    () =>
      (Medicine || []).filter((m) =>
        hasContent(m, ["id", "DrugName", "customDrug", "dose", "duration"])
      ),
    [Medicine]
  );

  const surgeries = useMemo(
    () =>
      (surgery || []).filter((s) => hasContent(s, ["id", "name", "message"])),
    [surgery]
  );

  const advices = useMemo(
    () =>
      (Advise || []).filter((a) => hasContent(a, ["id", "type", "message"])),
    [Advise]
  );

  const reports = useMemo(
    () => (Array.isArray(PatientReports) ? PatientReports : []),
    [PatientReports]
  );

  useEffect(() => {
    if (visions.length === 0) {
      setVisionDate("");
    } else if (!visions.some((v) => (v.created_at || "0") === visionDate)) {
      setVisionDate(visions[0].created_at || "0");
    }
  }, [visions, visionDate]);

  const groupedRefractions = useMemo(() => {
    return refractions.reduce((acc, item) => {
      const key = item.created_at
        ? new Date(item.created_at).toLocaleDateString()
        : "Current Visit";
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});
  }, [refractions]);

  const refractionDates = useMemo(
    () => Object.keys(groupedRefractions),
    [groupedRefractions]
  );

  useEffect(() => {
    if (refractionDates.length === 0) {
      setRefractionDate("");
    } else if (!refractionDates.includes(refractionDate)) {
      setRefractionDate(refractionDates[0]);
    }
  }, [refractionDates, refractionDate]);

  useEffect(() => {
    if (anteriors.length === 0) {
      setAnteriorDate("");
    } else if (!anteriors.some((a) => (a.created_at || "0") === anteriorDate)) {
      setAnteriorDate(anteriors[0].created_at || "0");
    }
  }, [anteriors, anteriorDate]);

  useEffect(() => {
    if (posteriors.length === 0) {
      setPosteriorDate("");
    } else if (!posteriors.some((p) => (p.created_at || "0") === posteriorDate)) {
      setPosteriorDate(posteriors[0].created_at || "0");
    }
  }, [posteriors, posteriorDate]);

  const activeVision =
    visions.find((v) => (v.created_at || "0") === visionDate) || visions[0];
  const activeAnterior =
    anteriors.find((a) => (a.created_at || "0") === anteriorDate) ||
    anteriors[0];
  const activePosterior =
    posteriors.find((p) => (p.created_at || "0") === posteriorDate) ||
    posteriors[0];

  const isPrintable = (sectionId) =>
    selectedPrintFields
      ? selectedPrintFields[sectionId]
      : printSection === sectionId;

  const handlePrintSection = (sectionId) => {
    setPrintSection(sectionId);
    setTimeout(() => {
      window.print();
    }, 150);
    setTimeout(() => {
      setPrintSection(null);
    }, 500);
  };

  const openDialog = (page, idx = null) => {
    setModalPage(page);
    setSelectedIndex(idx);
    setShowDialog(true);
  };

  const closeDialog = () => {
    setShowDialog(false);
    setSelectedIndex(null);
  };

  const handleDeleteAndRefresh = async (deleteFn, recordId) => {
    if (!recordId) return;
    await deleteFn(recordId);
    onRefresh();
  };

  const selfModalPages = new Set([
    "Complaints",
    "Allergies",
    "History",
    "Diagnosis",
    "Vision",
    "Refraction",
    "Anterior",
    "Posterior",
    "Investigation",
    "Advice",
    "Report",
    "Doctor",
  ]);

  const renderModalContent = () => {
    switch (modalPage) {
      case "Complaints":
        return (
          <Complaint
            stat="complaint"
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Allergies":
        return (
          <Complaint
            stat="allergies"
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "History":
        return (
          <History
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Diagnosis":
        return (
          <Diagnosis
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Vision":
        return (
          <Vision
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Refraction":
        return (
          <Refraction
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Anterior":
        return (
          <Anterior
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Posterior":
        return (
          <Posterior
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Investigation":
        return (
          <Advice
            stat="Investigation"
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Advice":
        return (
          <Advice
            stat="advise"
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Report":
        return <Report onClose={closeDialog} onRefresh={onRefresh} />;
      case "Doctor":
        return <Doctor onClose={closeDialog} onRefresh={onRefresh} />;
      case "Medicines":
        return (
          <Medicine1
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Surgery":
        return (
          <Surgery
            index={selectedIndex}
            onClose={closeDialog}
            onRefresh={onRefresh}
          />
        );
      case "Anterioricon":
        return <AnteriorIcon onClose={closeDialog} onRefresh={onRefresh} />;
      case "Posterioricon":
        return <PosteriorIcon onClose={closeDialog} onRefresh={onRefresh} />;
      default:
        return null;
    }
  };

  const renderModal = () => {
    if (!showDialog) return null;
    if (selfModalPages.has(modalPage)) {
      return renderModalContent();
    }
    const modalTitles = {
      Medicines: "Medications / Prescription",
      Surgery: "Procedures & Surgeries",
      Anterioricon: "Anterior Segment Drawing",
      Posterioricon: "Posterior Segment Drawing",
    };
    return (
      <div className="modal-overlay-rf" onClick={closeDialog}>
        <div
          className="modal-rf modal-xl-rf"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header-rf">
            <h5>{modalTitles[modalPage] || modalPage}</h5>
            <button
              type="button"
              className="btn-close-rf"
              onClick={closeDialog}
              aria-label="Close modal"
            >
              &times;
            </button>
          </div>
          <div className="modal-body-rf">{renderModalContent()}</div>
        </div>
      </div>
    );
  };

  const displayMrd =
    safeValue(patientData?.id) ||
    safeValue(P_id) ||
    safeValue(patientIdParam) ||
    "—";
  const displayAppt = safeValue(Aid) || safeValue(appointmentIdParam) || "—";
  const displayPatientName =
    safeValue(patientData?.FullName) || "Patient Record";
  const initials =
    displayPatientName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "PT";

  const odIop =
    safeValue(activeAnterior?.R_Intraocular_pressure_AT) ||
    safeValue(activeAnterior?.R_Intraocular_pressure_NCT) ||
    safeValue(activeAnterior?.R_Intraocular_pressure_Tonopen);
  const osIop =
    safeValue(activeAnterior?.L_Intraocular_pressure_AT) ||
    safeValue(activeAnterior?.L_Intraocular_pressure_NCT) ||
    safeValue(activeAnterior?.L_Intraocular_pressure_Tonopen);

  const getIopState = (val) => {
    if (!val) return { text: "Not recorded", cls: "muted-badge" };
    const num = parseFloat(val);
    if (!Number.isNaN(num) && num >= 21) {
      return { text: "Elevated", cls: "elevated" };
    }
    return { text: "Normal", cls: "normal" };
  };

  const odIopState = getIopState(odIop);
  const osIopState = getIopState(osIop);

  const sectionCard = (
    title,
    sectionId,
    printKey,
    dialogName,
    content,
    { headerClass = "", count = null, extraAction = null, bodyClass = "" } = {}
  ) => (
    <section
      id={sectionId}
      className={`section-card print-section ${
        isPrintable(printKey) ? "printable" : "not-printable"
      }`}
    >
      <div className={`section-header ${headerClass}`}>
        <div className="section-title-box">
          <span className="section-dot"></span>
          <h2 className="section-title">{title}</h2>
          {count !== null && <span className="section-count">{count}</span>}
        </div>
        <div className="section-actions">
          {extraAction}
          <button
            type="button"
            className="btn-icon-sm"
            title={`Print ${title}`}
            aria-label={`Print ${title}`}
            onClick={() => handlePrintSection(printKey)}
          >
            <i className="bi bi-printer"></i>
          </button>
          {dialogName && (
            <button
              type="button"
              className="btn-icon-sm edit"
              title={`Add or edit ${title}`}
              aria-label={`Add or edit ${title}`}
              onClick={() => openDialog(dialogName, null)}
            >
              <i className="bi bi-plus-lg"></i>
            </button>
          )}
        </div>
      </div>
      <div className={`section-body ${bodyClass}`}>{content}</div>
    </section>
  );

  const navItems = [
    { id: "complaints", label: "Complaints" },
    { id: "history", label: "History" },
    { id: "diagnosis", label: "Diagnosis" },
    { id: "vision", label: "Vision & VA" },
    { id: "refraction", label: "Refraction" },
    { id: "anterior", label: "Anterior" },
    { id: "posterior", label: "Posterior" },
    { id: "investigation", label: "Investigations" },
    { id: "medicines", label: "Rx / Medicines" },
    { id: "surgery", label: "Procedures & OT" },
    { id: "advice", label: "Advice" },
  ];

  const handleBack = () => {
    if (onBack) onBack();
    else navigate("/maindashboard");
  };

  const handleGlobalPrint = () => {
    if (onOpenPrint) onOpenPrint();
    else window.print();
  };

  const getEyeBadgeClass = (eyeVal) => {
    const v = safeValue(eyeVal).toLowerCase();
    if (v.includes("right") || v === "od") return "od";
    if (v.includes("left") || v === "os") return "os";
    return "ou-both";
  };

  const statusKey = (status || "").toLowerCase();

  return (
    <div className="patient-page">
      <header className="patient-hud-header">
        <div className="patient-hud-top">
          <div className="patient-hud-left">
            <button type="button" className="btn-back" onClick={handleBack}>
              <i className="bi bi-arrow-left"></i> Back
            </button>
            <span className="hud-divider"></span>
            <div className="hud-brand">
              <span className="brand-badge">Clinical HUD</span>
              <h1 className="brand-title">Patient Record</h1>
            </div>
            <div className="hud-meta">
              <span className="hud-id-pill" title={`MRD ${displayMrd}`}>
                MRD: <strong>{displayMrd}</strong>
              </span>
              <span className="hud-id-pill" title={`Appointment ${displayAppt}`}>
                Appt: <strong>{displayAppt}</strong>
              </span>
            </div>
          </div>

          <div className="hud-right">
            <div className="hud-status">
              <span className={`status-dot status-${statusKey}`}></span>
              <label htmlFor="consult-status">Status:</label>
              <select
                id="consult-status"
                value={status || "Reception"}
                onChange={(e) => onStatusChange?.(e.target.value)}
              >
                <option value="Reception">Reception</option>
                <option value="Refraction">Refraction</option>
                <option value="Consultation">Consultation</option>
                <option value="Investigation">Investigation</option>
                <option value="Pharmacy">Pharmacy</option>
                <option value="Optical">Optical</option>
                <option value="Councelling">Counselling</option>
                <option value="Miscellaneous">Miscellaneous</option>
              </select>
            </div>

            {safeValue(DoctorDetail?.FullName) && (
              <div className="hud-role">
                <i className="bi bi-person-badge role-icon"></i>
                <span>
                  {DoctorDetail.FullName}
                  {safeValue(DoctorDetail?.Designation)
                    ? ` (${DoctorDetail.Designation})`
                    : ""}
                </span>
              </div>
            )}

            <div className="hud-actions">
              <button
                type="button"
                className="btn-print"
                onClick={handleGlobalPrint}
              >
                <i className="bi bi-printer"></i> Print Record
              </button>
            </div>
          </div>
        </div>

        <div className="patient-context">
          <div className="ctx-left">
            <span className="patient-name">{displayPatientName}</span>
            {safeValue(patientData?.Age) && (
              <span className="patient-age">{patientData.Age} Yrs</span>
            )}
            {safeValue(patientData?.Dob) && (
              <>
                <span className="ctx-sep">|</span>
                <div className="patient-field">
                  DOB: <span>{patientData.Dob}</span>
                </div>
              </>
            )}
            {safeValue(patientData?.Branch) && (
              <>
                <span className="ctx-sep">|</span>
                <div className="patient-field">
                  Branch: <span>{patientData.Branch}</span>
                </div>
              </>
            )}
            {safeValue(patientData?.Reffered_by) && (
              <>
                <span className="ctx-sep">|</span>
                <div className="patient-field">
                  Referred By: <span>{patientData.Reffered_by}</span>
                </div>
              </>
            )}
            {safeValue(patientData?.Address) && (
              <>
                <span className="ctx-sep">|</span>
                <div className="patient-field">
                  Address: <span>{patientData.Address}</span>
                </div>
              </>
            )}
          </div>

          <div className="clinical-tags">
            <button
              type="button"
              className={`clinical-tag clinical-tag-btn ${
                safeValue(allergies) ? "tag-allergy" : "tag-allergy-empty"
              }`}
              onClick={() => openDialog("Allergies")}
              title="Click to update allergies"
            >
              <i className="bi bi-exclamation-triangle-fill"></i>
              {safeValue(allergies)
                ? `Allergy: ${allergies}`
                : "+ Add Allergies"}
            </button>
            {safeValue(histories[0]?.Systemic_illness) && (
              <span className="clinical-tag tag-diabetes">
                Systemic: {histories[0].Systemic_illness}
              </span>
            )}
          </div>
        </div>

        <div className="patient-hud-subnav">
          <nav className="hud-quick-nav" aria-label="Encounter sections">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`quick-link ${activeNav === item.id ? "active" : ""}`}
                onClick={() => setActiveNav(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hud-tools">
            <button
              type="button"
              className="btn-tool"
              onClick={() => openDialog("Anterioricon")}
            >
              <i className="bi bi-brush"></i> Anterior Drawing
            </button>
            <button
              type="button"
              className="btn-tool"
              onClick={() => openDialog("Posterioricon")}
            >
              <i className="bi bi-eye"></i> Posterior Drawing
            </button>
            <button
              type="button"
              className="btn-tool"
              onClick={() => openDialog("Report")}
            >
              <i className="bi bi-file-earmark-arrow-up"></i> Upload Report
            </button>
            <button
              type="button"
              className="btn-tool"
              onClick={() => openDialog("Doctor")}
            >
              <i className="bi bi-person-lines-fill"></i> Cross Consult
            </button>
          </div>
        </div>
      </header>

      <div className="patient-hud-body">
        <aside className="patient-sidebar">
          <div className="sidebar-dossier-card">
            <div className="sidebar-header">
              <div className="sidebar-brand-box">
                <div className="avatar">{initials}</div>
                <div className="sidebar-brand-text">
                  <h3>{displayPatientName}</h3>
                  <span className="mrd">MRD #{displayMrd}</span>
                </div>
              </div>
              <span className="sidebar-dock-badge">Clinical Dossier</span>
            </div>
          </div>

          {sectionCard(
            "Complaints",
            "complaints",
            "complaints",
            "Complaints",
            complaints.length > 0 ? (
              <div className="clinical-list">
                {complaints.map((c, i) => (
                  <div className="clinical-record-card" key={c.id || i}>
                    <div className="clinical-record-head">
                      <span className="clinical-date-chip">
                        {formatDate(c.Date)}
                      </span>
                      <div className="clinical-inline-actions">
                        <button
                          type="button"
                          className="btn-icon-sm"
                          title="Edit complaint"
                          aria-label="Edit complaint"
                          onClick={() => openDialog("Complaints", i)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          type="button"
                          className="btn-icon-sm danger"
                          title="Delete complaint"
                          aria-label="Delete complaint"
                          onClick={() =>
                            handleDeleteAndRefresh(deleteComplaint, c.id)
                          }
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </div>
                    </div>
                    <div className="history-value fw-semibold">
                      {safeValue(c.Complaint) || "—"}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rf-empty-inline">No complaints recorded</div>
            ),
            { count: complaints.length }
          )}

          {sectionCard(
            "History",
            "history",
            "history",
            "History",
            histories.length > 0 ? (
              <div className="clinical-list">
                {histories.map((h, i) => (
                  <div className="clinical-record-card" key={h.id || i}>
                    <div className="clinical-record-head">
                      <span className="clinical-date-chip">
                        {formatDate(h.created_at)}
                      </span>
                      <div className="clinical-inline-actions">
                        <button
                          type="button"
                          className="btn-icon-sm"
                          title="Edit history"
                          aria-label="Edit history"
                          onClick={() => openDialog("History", i)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          type="button"
                          className="btn-icon-sm danger"
                          title="Delete history"
                          aria-label="Delete history"
                          onClick={() =>
                            handleDeleteAndRefresh(deleteHistroy, h.id)
                          }
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </div>
                    </div>
                    <div className="history-grid">
                      <div className="history-item">
                        <span className="history-label">Systemic Illness</span>
                        <span className="history-value">
                          {safeValue(h.Systemic_illness) || "—"}
                        </span>
                      </div>
                      <div className="history-item">
                        <span className="history-label">Treatment History</span>
                        <span className="history-value">
                          {safeValue(h.Treatment_Histroy) || "—"}
                        </span>
                      </div>
                      <div className="history-item">
                        <span className="history-label">Diet History</span>
                        <span className="history-value">
                          {safeValue(h.Dite_Histroy) || "—"}
                        </span>
                      </div>
                      <div className="history-item">
                        <span className="history-label">Family History</span>
                        <span className="history-value">
                          {safeValue(h.Family_Histroy) || "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rf-empty-inline">No history recorded</div>
            ),
            { count: histories.length }
          )}

          {sectionCard(
            "Clinical Diagnosis",
            "diagnosis",
            "diagnosis",
            "Diagnosis",
            diagnoses.length > 0 ? (
              <div className="clinical-list">
                {diagnoses.map((d, i) => (
                  <div className="clinical-record-card" key={d.id || i}>
                    <div className="clinical-record-head">
                      <span className="clinical-date-chip">
                        {formatDate(d.created_at)}
                      </span>
                      <div className="clinical-inline-actions">
                        <button
                          type="button"
                          className="btn-icon-sm"
                          title="Edit diagnosis"
                          aria-label="Edit diagnosis"
                          onClick={() => openDialog("Diagnosis", i)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          type="button"
                          className="btn-icon-sm danger"
                          title="Delete diagnosis"
                          aria-label="Delete diagnosis"
                          onClick={() =>
                            handleDeleteAndRefresh(deleteDiagnosis, d.id)
                          }
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </div>
                    </div>
                    <div className="diagnosis-badges-grid">
                      {safeValue(d.R_eye) && (
                        <div className="diagnosis-row">
                          <span className="diagnosis-side ou-blue">OD</span>
                          <span>{d.R_eye}</span>
                        </div>
                      )}
                      {safeValue(d.L_eye) && (
                        <div className="diagnosis-row">
                          <span className="diagnosis-side ou-purple">OS</span>
                          <span>{d.L_eye}</span>
                        </div>
                      )}
                      {safeValue(d.Systemic) && (
                        <div className="diagnosis-row">
                          <span className="diagnosis-side ou-amber">SYS</span>
                          <span>{d.Systemic}</span>
                        </div>
                      )}
                      {safeValue(d.Others) && (
                        <div className="diagnosis-row">
                          <span className="diagnosis-side ou-slate">OTH</span>
                          <span>{d.Others}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rf-empty-inline">No diagnosis recorded</div>
            ),
            { count: diagnoses.length }
          )}

          {sectionCard(
            "Reports & Documents",
            "reports",
            "report",
            "Report",
            reports.length > 0 ? (
              <div className="clinical-list">
                {reports.map((rep, i) => {
                  const fileRef =
                    typeof rep === "string"
                      ? rep
                      : rep?.document || rep?.file || rep?.url || "";
                  const label =
                    typeof rep === "string"
                      ? `Report #${i + 1}`
                      : rep?.name || `Report #${i + 1}`;
                  const href = fileRef.startsWith("http")
                    ? fileRef
                    : `${serverFilesURL}/${fileRef.replace(/^\/+/, "")}`;
                  return (
                    <div className="clinical-record-card" key={i}>
                      <div className="clinical-record-head">
                        <span className="fw-semibold small">{label}</span>
                        {fileRef && (
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-rf btn-outline-rf btn-sm"
                          >
                            View
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rf-empty-inline">No reports uploaded</div>
            ),
            { count: reports.length }
          )}
        </aside>

        <main className="patient-main">
          {sectionCard(
            "Visual Acuity (VA)",
            "vision",
            "vision",
            "Vision",
            <div>
              {visions.length > 0 && (
                <div className="rf-date-tabs">
                  {visions.map((rec, i) => {
                    const key = rec.created_at || String(i);
                    const isActive =
                      (activeVision?.created_at || "0") === key ||
                      activeVision?.id === rec.id;
                    return (
                      <div
                        key={rec.id || i}
                        role="button"
                        tabIndex={0}
                        className={`rf-date-tab ${isActive ? "active" : ""}`}
                        onClick={() => setVisionDate(key)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            setVisionDate(key);
                          }
                        }}
                      >
                        <span>
                          {formatDate(rec.created_at)} · Visit {i + 1}
                        </span>
                        <span className="rf-tab-actions">
                          <button
                            type="button"
                            className="rf-tab-icon-btn"
                            title="Edit Vision"
                            aria-label="Edit Vision"
                            onClick={(e) => {
                              e.stopPropagation();
                              openDialog("Vision", i);
                            }}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          {rec.id && (
                            <button
                              type="button"
                              className="rf-tab-icon-btn danger"
                              title="Delete Vision"
                              aria-label="Delete Vision"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteAndRefresh(deleteVision, rec.id);
                              }}
                            >
                              <i className="bi bi-trash3"></i>
                            </button>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="table-responsive-rf">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th style={{ minWidth: 220 }}>Examination</th>
                      <th className="bg-eye-blue text-center">OD (Right Eye)</th>
                      <th className="bg-eye-purple text-center">OS (Left Eye)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeVision ? (
                      VISION_ROWS.map((row) => (
                        <tr key={row.label}>
                          <td className="fw-medium">{row.label}</td>
                          <td className="bg-eye-blue-light text-center font-mono fw-semibold">
                            {safeValue(activeVision[row.right]) || "—"}
                          </td>
                          <td className="bg-eye-purple-light text-center font-mono fw-semibold">
                            {safeValue(activeVision[row.left]) || "—"}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="rf-empty-inline">
                          No visual acuity record available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>,
            { headerClass: "eye-blue", bodyClass: "p-0", count: visions.length }
          )}

          {sectionCard(
            "Refraction",
            "refraction",
            "refraction",
            "Refraction",
            <div>
              {refractionDates.length > 0 && (
                <div className="rf-date-tabs">
                  {refractionDates.map((dKey, i) => (
                    <button
                      type="button"
                      key={dKey}
                      className={`rf-date-tab ${
                        dKey === refractionDate ? "active" : ""
                      }`}
                      onClick={() => setRefractionDate(dKey)}
                    >
                      {dKey} · Visit {i + 1}
                    </button>
                  ))}
                </div>
              )}

              <div className="table-responsive-rf">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th rowSpan={2} style={{ minWidth: 165 }}>
                        Type / Glass
                      </th>
                      <th rowSpan={2}>Mode</th>
                      <th className="bg-eye-blue text-center" colSpan={4}>
                        OD (Right Eye)
                      </th>
                      <th className="bg-eye-purple text-center" colSpan={4}>
                        OS (Left Eye)
                      </th>
                    </tr>
                    <tr>
                      <th className="text-center">Sph</th>
                      <th className="text-center">Cyl</th>
                      <th className="text-center">Axis</th>
                      <th className="text-center">VA</th>
                      <th className="text-center">Sph</th>
                      <th className="text-center">Cyl</th>
                      <th className="text-center">Axis</th>
                      <th className="text-center">VA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupedRefractions[refractionDate]?.length > 0 ? (
                      groupedRefractions[refractionDate].map((record, idx) => {
                        const refType = safeValue(record.refractionType);
                        const glassType = safeValue(record.Glass_Type);
                        return (
                          <React.Fragment key={record.id || idx}>
                            <tr className="refraction-group-row">
                              <td rowSpan={2}>
                                <div className="fw-bold">
                                  {refType || "Refraction"}
                                </div>
                                {glassType && (
                                  <div className="small muted">
                                    Glass: {glassType}
                                  </div>
                                )}
                                <div className="clinical-inline-actions mt-1">
                                  <button
                                    type="button"
                                    className="btn-icon-sm"
                                    title="Edit refraction"
                                    aria-label="Edit refraction"
                                    onClick={() =>
                                      openDialog("Refraction", record.id)
                                    }
                                  >
                                    <i className="bi bi-pencil"></i>
                                  </button>
                                  {record.id && (
                                    <button
                                      type="button"
                                      className="btn-icon-sm danger"
                                      title="Delete refraction"
                                      aria-label="Delete refraction"
                                      onClick={() =>
                                        handleDeleteAndRefresh(
                                          deleteRefraction,
                                          record.id
                                        )
                                      }
                                    >
                                      <i className="bi bi-trash3"></i>
                                    </button>
                                  )}
                                </div>
                              </td>
                              <td className="fw-semibold muted">Distance</td>
                              <td className="bg-eye-blue-light text-center font-mono">
                                {safeValue(record.R_D_SPH) || "—"}
                              </td>
                              <td className="bg-eye-blue-light text-center font-mono">
                                {safeValue(record.R_D_CYL) || "—"}
                              </td>
                              <td className="bg-eye-blue-light text-center font-mono">
                                {safeValue(record.R_D_AXIS) || "—"}
                              </td>
                              <td className="bg-eye-blue-light text-center font-mono fw-bold">
                                {safeValue(record.R_D_VA) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono">
                                {safeValue(record.L_D_SPH) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono">
                                {safeValue(record.L_D_CYL) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono">
                                {safeValue(record.L_D_AXIS) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono fw-bold">
                                {safeValue(record.L_D_VA) || "—"}
                              </td>
                            </tr>
                            <tr className="refraction-divider-row">
                              <td className="fw-semibold muted">Near</td>
                              <td className="bg-eye-blue-light text-center font-mono">
                                {safeValue(record.R_N_SPH) || "—"}
                              </td>
                              <td className="bg-eye-blue-light text-center font-mono">
                                {safeValue(record.R_N_CYL) || "—"}
                              </td>
                              <td className="bg-eye-blue-light text-center font-mono">
                                {safeValue(record.R_N_AXIS) || "—"}
                              </td>
                              <td className="bg-eye-blue-light text-center font-mono fw-bold">
                                {safeValue(record.R_N_VA) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono">
                                {safeValue(record.L_N_SPH) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono">
                                {safeValue(record.L_N_CYL) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono">
                                {safeValue(record.L_N_AXIS) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center font-mono fw-bold">
                                {safeValue(record.L_N_VA) || "—"}
                              </td>
                            </tr>
                          </React.Fragment>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={10} className="rf-empty-inline">
                          No refraction record available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>,
            {
              headerClass: "eye-purple",
              bodyClass: "p-0",
              count: refractions.length,
            }
          )}

          <div className="iop-callout">
            <div className="iop-row">
              <div className="iop-label">
                <span className="iop-pulse"></span>
                <span className="iop-text">Intraocular Pressure (IOP)</span>
                <span className="iop-target">Reference &lt; 21 mmHg</span>
              </div>
              <div className="iop-metrics">
                <div className="iop-metric eye-blue">
                  <span className="eye-label">OD:</span>
                  <span className="iop-value">
                    {odIop ? `${odIop} mmHg` : "—"}
                  </span>
                  <span className={`iop-badge ${odIopState.cls}`}>
                    {odIopState.text}
                  </span>
                </div>
                <div className="iop-metric eye-purple">
                  <span className="eye-label">OS:</span>
                  <span className="iop-value">
                    {osIop ? `${osIop} mmHg` : "—"}
                  </span>
                  <span className={`iop-badge ${osIopState.cls}`}>
                    {osIopState.text}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="biometrics-grid biometrics-split">
            {sectionCard(
              "Anterior Segment",
              "anterior",
              "anterior",
              "Anterior",
              <div>
                {anteriors.length > 0 && (
                  <div className="rf-date-tabs">
                    {anteriors.map((rec, i) => {
                      const key = rec.created_at || String(i);
                      const isActive =
                        (activeAnterior?.created_at || "0") === key ||
                        activeAnterior?.id === rec.id;
                      return (
                        <div
                          key={rec.id || i}
                          role="button"
                          tabIndex={0}
                          className={`rf-date-tab ${isActive ? "active" : ""}`}
                          onClick={() => setAnteriorDate(key)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              setAnteriorDate(key);
                            }
                          }}
                        >
                          <span>
                            {formatDate(rec.created_at)} · Visit {i + 1}
                          </span>
                          <span className="rf-tab-actions">
                            <button
                              type="button"
                              className="rf-tab-icon-btn"
                              title="Edit Anterior Segment"
                              aria-label="Edit Anterior Segment"
                              onClick={(e) => {
                                e.stopPropagation();
                                openDialog("Anterior", i);
                              }}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            {rec.id && (
                              <button
                                type="button"
                                className="rf-tab-icon-btn danger"
                                title="Delete Anterior Segment"
                                aria-label="Delete Anterior Segment"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteAndRefresh(deleteAnterior, rec.id);
                                }}
                              >
                                <i className="bi bi-trash3"></i>
                              </button>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
                <div className="table-responsive-rf">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th className="bg-eye-blue text-center">OD</th>
                        <th className="bg-eye-purple text-center">OS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeAnterior ? (
                        (() => {
                          const populated = ANTERIOR_PARAMS.filter(
                            (p) =>
                              safeValue(activeAnterior[p.right]) ||
                              safeValue(activeAnterior[p.left])
                          );
                          const rowsToShow =
                            populated.length > 0
                              ? populated
                              : ANTERIOR_PARAMS.slice(0, 6);
                          return rowsToShow.map((p) => (
                            <tr key={p.label}>
                              <td className="fw-medium">{p.label}</td>
                              <td className="bg-eye-blue-light text-center">
                                {safeValue(activeAnterior[p.right]) || "—"}
                              </td>
                              <td className="bg-eye-purple-light text-center">
                                {safeValue(activeAnterior[p.left]) || "—"}
                              </td>
                            </tr>
                          ));
                        })()
                      ) : (
                        <tr>
                          <td colSpan={3} className="rf-empty-inline">
                            No anterior segment record available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>,
              {
                headerClass: "eye-teal",
                bodyClass: "p-0",
                count: anteriors.length,
                extraAction: (
                  <button
                    type="button"
                    className="btn-icon-sm"
                    title="Anterior Drawing"
                    aria-label="Anterior Drawing"
                    onClick={() => openDialog("Anterioricon")}
                  >
                    <i className="bi bi-brush"></i>
                  </button>
                ),
              }
            )}

            {sectionCard(
              "Posterior Segment (Fundus)",
              "posterior",
              "posterior",
              "Posterior",
              <div>
                {posteriors.length > 0 && (
                  <div className="rf-date-tabs">
                    {posteriors.map((rec, i) => {
                      const key = rec.created_at || String(i);
                      const isActive =
                        (activePosterior?.created_at || "0") === key ||
                        activePosterior?.id === rec.id;
                      return (
                        <div
                          key={rec.id || i}
                          role="button"
                          tabIndex={0}
                          className={`rf-date-tab ${isActive ? "active" : ""}`}
                          onClick={() => setPosteriorDate(key)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              setPosteriorDate(key);
                            }
                          }}
                        >
                          <span>
                            {formatDate(rec.created_at)} · Visit {i + 1}
                          </span>
                          <span className="rf-tab-actions">
                            <button
                              type="button"
                              className="rf-tab-icon-btn"
                              title="Edit Posterior Segment"
                              aria-label="Edit Posterior Segment"
                              onClick={(e) => {
                                e.stopPropagation();
                                openDialog("Posterior", i);
                              }}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            {rec.id && (
                              <button
                                type="button"
                                className="rf-tab-icon-btn danger"
                                title="Delete Posterior Segment"
                                aria-label="Delete Posterior Segment"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteAndRefresh(
                                    deletePosterior,
                                    rec.id
                                  );
                                }}
                              >
                                <i className="bi bi-trash3"></i>
                              </button>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
                <div className="table-responsive-rf">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Region / Feature</th>
                        <th className="bg-eye-blue text-center">OD</th>
                        <th className="bg-eye-purple text-center">OS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activePosterior ? (
                        POSTERIOR_PARAMS.map((p) => (
                          <tr key={p.label}>
                            <td className="fw-medium">{p.label}</td>
                            <td className="bg-eye-blue-light text-center">
                              {safeValue(activePosterior[p.right]) || "—"}
                            </td>
                            <td className="bg-eye-purple-light text-center">
                              {safeValue(activePosterior[p.left]) || "—"}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="rf-empty-inline">
                            No posterior segment record available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>,
              {
                headerClass: "eye-purple",
                bodyClass: "p-0",
                count: posteriors.length,
                extraAction: (
                  <button
                    type="button"
                    className="btn-icon-sm"
                    title="Posterior Drawing"
                    aria-label="Posterior Drawing"
                    onClick={() => openDialog("Posterioricon")}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                ),
              }
            )}
          </div>

          {sectionCard(
            "Investigations & Treatments",
            "investigation",
            "investigation",
            "Investigation",
            investigations.length > 0 ? (
              <div className="investigation-grid">
                {investigations.map((item, i) => (
                  <div className="investigation-item" key={item.id || i}>
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <span className="badge-rf bg-light-rf">
                          {safeValue(item.type) || "Investigation"}
                        </span>
                        <span className="small muted font-mono">
                          {formatDate(item.Date)}
                        </span>
                      </div>
                      <div className="small fw-medium">
                        {safeValue(item.message) || "—"}
                      </div>
                    </div>
                    <div className="clinical-inline-actions">
                      <button
                        type="button"
                        className="btn-icon-sm"
                        title="Edit investigation"
                        aria-label="Edit investigation"
                        onClick={() => openDialog("Investigation", i)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        type="button"
                        className="btn-icon-sm danger"
                        title="Delete investigation"
                        aria-label="Delete investigation"
                        onClick={() =>
                          handleDeleteAndRefresh(deleteTreatment, item.id)
                        }
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rf-empty-inline">
                No investigations or treatments ordered
              </div>
            ),
            { headerClass: "eye-amber", count: investigations.length }
          )}

          <div className="action-dock">
            {sectionCard(
              "Medications / Prescriptions",
              "medicines",
              "medicine",
              "Medicines",
              <div className="table-responsive-rf">
                <table className="data-table medicines-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Drug Name</th>
                      <th>Eye</th>
                      <th>Type</th>
                      <th>Dose</th>
                      <th>Duration</th>
                      <th>Comment</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {medicines.length > 0 ? (
                      medicines.map((m, i) => {
                        const drugLabel =
                          safeValue(m.DrugName) && safeValue(m.DrugName) !== "Other"
                            ? safeValue(m.DrugName)
                            : safeValue(m.customDrug) || "—";
                        const durationText = [
                          safeValue(m.duration),
                          safeValue(m.Intake),
                        ]
                          .filter(Boolean)
                          .join(" ");
                        return (
                          <tr key={m.id || i}>
                            <td className="font-mono small muted">
                              {formatDate(m.Date)}
                            </td>
                            <td className="fw-bold">{drugLabel}</td>
                            <td>
                              <span
                                className={`eye-badge ${getEyeBadgeClass(
                                  m.eye
                                )}`}
                              >
                                {safeValue(m.eye) || "—"}
                              </span>
                            </td>
                            <td className="muted">{safeValue(m.type) || "—"}</td>
                            <td className="fw-medium">
                              {safeValue(m.dose) || "—"}
                            </td>
                            <td className="muted">{durationText || "—"}</td>
                            <td className="muted">
                              {safeValue(m.message) || "—"}
                            </td>
                            <td className="text-end">
                              <div className="clinical-inline-actions">
                                <button
                                  type="button"
                                  className="btn-icon-sm"
                                  title="Edit medicine"
                                  aria-label="Edit medicine"
                                  onClick={() => openDialog("Medicines", i)}
                                >
                                  <i className="bi bi-pencil"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn-icon-sm danger"
                                  title="Delete medicine"
                                  aria-label="Delete medicine"
                                  onClick={() =>
                                    handleDeleteAndRefresh(deleteMedicine, m.id)
                                  }
                                >
                                  <i className="bi bi-trash3"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={8} className="rf-empty-inline">
                          No medications prescribed
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>,
              {
                headerClass: "eye-green",
                bodyClass: "p-0",
                count: medicines.length,
              }
            )}

            <div className="action-dock-sidebar">
              {sectionCard(
                "Procedures & Surgeries",
                "surgery",
                "surgery",
                "Surgery",
                surgeries.length > 0 ? (
                  <div className="clinical-list">
                    {surgeries.map((s, i) => (
                      <div className="clinical-record-card" key={s.id || i}>
                        <div className="clinical-record-head">
                          <div className="d-flex align-items-center gap-2">
                            {safeValue(s.eye) && (
                              <span
                                className={`eye-badge ${getEyeBadgeClass(
                                  s.eye
                                )}`}
                              >
                                {s.eye}
                              </span>
                            )}
                            <span className="clinical-date-chip">
                              {formatDate(s.Date)}
                            </span>
                          </div>
                          <div className="clinical-inline-actions">
                            <button
                              type="button"
                              className="btn-icon-sm"
                              title="Edit surgery"
                              aria-label="Edit surgery"
                              onClick={() => openDialog("Surgery", i)}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button
                              type="button"
                              className="btn-icon-sm danger"
                              title="Delete surgery"
                              aria-label="Delete surgery"
                              onClick={() =>
                                handleDeleteAndRefresh(deleteSurgery, s.id)
                              }
                            >
                              <i className="bi bi-trash3"></i>
                            </button>
                          </div>
                        </div>
                        <div className="fw-bold small">
                          {safeValue(s.name) || "—"}
                        </div>
                        {safeValue(s.message) && safeValue(s.message) !== "." && (
                          <div className="small muted">{s.message}</div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rf-empty-inline">
                    No surgeries or procedures recorded
                  </div>
                ),
                { headerClass: "eye-teal", count: surgeries.length }
              )}

              {sectionCard(
                "Advice & Follow-up",
                "advice",
                "advice",
                "Advice",
                advices.length > 0 ? (
                  <div className="clinical-list">
                    {advices.map((a, i) => (
                      <div className="clinical-record-card" key={a.id || i}>
                        <div className="clinical-record-head">
                          <span className="badge-rf bg-light-rf">
                            {safeValue(a.type) || "Advice"}
                          </span>
                          <div className="clinical-inline-actions">
                            <button
                              type="button"
                              className="btn-icon-sm"
                              title="Edit advice"
                              aria-label="Edit advice"
                              onClick={() => openDialog("Advice", i)}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button
                              type="button"
                              className="btn-icon-sm danger"
                              title="Delete advice"
                              aria-label="Delete advice"
                              onClick={() =>
                                handleDeleteAndRefresh(deleteAdvise, a.id)
                              }
                            >
                              <i className="bi bi-trash3"></i>
                            </button>
                          </div>
                        </div>
                        <div className="small">
                          {safeValue(a.message) || "—"}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rf-empty-inline">
                    No advice recorded
                  </div>
                ),
                { count: advices.length }
              )}
            </div>
          </div>
        </main>
      </div>

      {renderModal()}
    </div>
  );
}
