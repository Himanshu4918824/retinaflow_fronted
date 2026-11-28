import { useState, useEffect } from "react";
import Complaint from '../forms/Complaint';
import Treatment from '../forms/Advice';
import { useContext } from "react";
import MainContext from "../../../context/MainContext";
import Anterior from '../forms/Anterior';
import Posterior from '../forms/Posterior';
import Advice from "../forms/Advice";
import AnteriorIcon from "../forms/AnteriorIcon";
import PosteriorIcon from "../forms/PosteriorIcon";

export default function Patient({ onRefresh, selectedPrintFields }) {
  const [showDialog, setShowDialog] = useState(false);
  const [modalPage, setModalPage] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [printSection, setPrintSection] = useState(null);
  const { treatment, anterior, posterior, Advise, complaint, diagnosisList, patientData, histroy, deleteTreatment, deleteAdvise, deleteAnterior, deletePosterior, deleteComplaint, deleteDiagnosis } = useContext(MainContext);
  const [activeDate, setActiveDate] = useState((anterior || [])[0]?.created_at);

  const isPrintable = (sectionId) => selectedPrintFields ? selectedPrintFields[sectionId] : printSection === sectionId;
  const [index, setIndex] = useState(null);
  const activeRecord = (anterior || []).find((rec) => rec.created_at === activeDate);

  useEffect(() => {
    if ((anterior || []).length > 0 && !activeDate) {
      setActiveDate((anterior || [])[0].created_at);
    }
  }, [anterior, activeDate]);

  const openDialog = (e, idx) => {
    setShowDialog(true);
    setModalPage(e);
    setIndex(idx);
  };

  const closeDialog = () => setShowDialog(false);

  const showPage = (props) => {
    if (props === "Complaints") {
      return <div><Complaint stat='complaint' onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Investigation") {
      return <div><Treatment stat="Investigation" index={index} onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Advice") {
      return <div><Advice stat="advise" index={index} onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Anterior") {
      return <div><Anterior onClose={closeDialog} index={index} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Posterior") {
      return <div><Posterior onClose={closeDialog} index={index} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Anterioricon") {
      return <div><AnteriorIcon onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    else if (props === "Posterioricon") {
      return <div><PosteriorIcon onClose={closeDialog} onRefresh={onRefresh} /></div>;
    }
    return null;
  };

  const safeValue = (val) => {
    if (val === undefined || val === null || val === "undefined" || val === "null") return "";
    return val;
  };

  const handlePrint = (sectionId) => {
    setPrintSection(sectionId);
    setTimeout(() => { window.print(); }, 200);
    setTimeout(() => { setPrintSection(null); }, 500);
  };

  const renderModal = () => {
    if (!showDialog) return null;
    return (
      <div className="modal-overlay-rf" onClick={closeDialog}>
        <div className="modal-rf" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-rf">
            <h5>{modalPage}</h5>
            <button className="btn-close-rf" onClick={closeDialog}>&times;</button>
          </div>
          <div className="modal-body-rf">{showPage(modalPage)}</div>
        </div>
      </div>
    );
  };

  const sectionCard = (title, sectionId, iconComponent, content) => {
    return (
      <section className="section-card" key={sectionId}>
        <div className="section-header">
          <div className="section-title-box">
            <span className="section-dot"></span>
            <h2 className="section-title">{title}</h2>
          </div>
          <div className="section-actions">
            <button className="btn-icon-sm" title="Print" onClick={() => handlePrint(sectionId)}>
              <i className="bi bi-printer"></i>
            </button>
            {iconComponent && (
              <button className="btn-icon-sm edit" title="Edit" onClick={() => openDialog(sectionId, null)}>
                <i className="bi bi-pencil"></i>
              </button>
            )}
          </div>
        </div>
        <div className="section-body">{content}</div>
      </section>
    );
  };


  return (
    <div className="patient-page">
      <header className="patient-hud-header">
        <div className="patient-hud-top">
          <div className="patient-hud-left">
            <button className="btn-back" onClick={() => window.history.back()}>
              <i className="bi bi-arrow-left"></i> Back
            </button>
            <span className="hud-divider"></span>
            <div className="hud-brand">
              <span className="brand-badge">HUD</span>
              <h1 className="brand-title">Patient Record</h1>
              <span className="visit-status">Active Visit</span>
            </div>
          </div>
          <div className="hud-meta">
            <span className="font-mono">MRD: <span className="fw-bold">MRD-9402281</span></span>
            <span className="sep">•</span>
            <span className="font-mono">Appt ID: demo-12345</span>
          </div>
          <nav className="hud-quick-nav">
            <a className="quick-link active" href="#complaints">Complaints</a>
            <a className="quick-link" href="#history">History</a>
            <a className="quick-link" href="#vision">Vision &amp; VA</a>
            <a className="quick-link" href="#refraction">Refraction</a>
            <a className="quick-link" href="#anterior">Anterior</a>
            <a className="quick-link" href="#posterior">Posterior</a>
            <a className="quick-link" href="#investigation">Investigation</a>
            <a className="quick-link" href="#medicines">Rx / Medicines</a>
            <a className="quick-link" href="#surgery">Procedures &amp; OT</a>
            <a className="quick-link" href="#advice">Advice &amp; Follow-up</a>
          </nav>
          <div className="hud-tools">
            <button className="btn-tool" title="IOG Graphs">IOG Graphs</button>
            <button className="btn-tool" title="Drawings">Drawings</button>
            <button className="btn-tool" title="Templates">Templates</button>
            <button className="btn-tool" title="Documents">Documents</button>
          </div>
          <div className="hud-status">
            <span className="status-dot"></span>
            <label htmlFor="consult-status">Status:</label>
            <select id="consult-status" defaultValue="in_consultation">
              <option value="reception">Reception Checked-In</option>
              <option value="optometry">Optometry / Refraction</option>
              <option value="in_consultation">In-Consultation (Doctor)</option>
              <option value="dilated">Pupil Dilated / Waiting</option>
              <option value="procedure">Minor OT / Procedure</option>
              <option value="completed">Completed Visit</option>
            </select>
          </div>
          <div className="hud-role">
            <svg className="role-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            </svg>
            <span>Dr. S. Vance (Ophthalmologist)</span>
          </div>
          <div className="hud-actions">
            <button className="btn-print" onClick={() => window.print()}>
              <i className="bi bi-printer"></i> Print Record
            </button>
            <button className="btn-finalize">
              <i className="bi bi-check2"></i> Finalize Encounter
            </button>
          </div>
        </div>
        <div className="patient-context">
          <div className="ctx-left">
            <span className="patient-name">Arthur Pendelton</span>
            <span className="patient-age">58 Yrs / Male</span>
            <span className="ctx-sep">|</span>
            <div className="patient-field">DOB: <span>14-Aug-1966</span></div>
            <span className="ctx-sep">|</span>
            <div className="patient-field">Phone: <span>+1 (555) 382-9011</span></div>
            <span className="ctx-sep">|</span>
            <div className="patient-field">Attending: <span>Dr. Sarah Vance, MD</span></div>
          </div>
          <div className="clinical-tags">
            <span className="clinical-tag tag-allergy">
              <i className="bi bi-exclamation-circle-fill"></i> Allergy: Penicillin &amp; Sulfa
            </span>
            <span className="clinical-tag tag-glaucoma">Glaucoma Suspect (OU)</span>
            <span className="clinical-tag tag-diabetes">Type 2 Diabetic (12 yrs)</span>
          </div>
        </div>
      </header>

      <div className="patient-hud-body">
        <aside className="patient-sidebar">
          <div className="sidebar-header">
            <div className="sidebar-brand-box">
              <div className="avatar">AP</div>
              <div className="sidebar-brand-text">
                <h3>Patient Dossier</h3>
                <span className="mrd">MRD-9402281</span>
              </div>
            </div>
            <span className="sidebar-dock-badge">HUD Dock</span>
          </div>

          {sectionCard("Complaints", "complaints", true,
            <div className="table-responsive-rf">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="whitespace-nowrap">Start Date</th>
                    <th>Complaint</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(complaint || []).length > 0 ? (complaint || []).map((c, i) => (
                    <tr key={i}>
                      <td className="whitespace-nowrap font-mono small muted">{new Date(c.created_at).toLocaleDateString()}</td>
                      <td>
                        <span className="fw-bold complaint-main">{safeValue(c.complaint_text)}</span>
                        <span className="small complaint-sub">{safeValue(c.notes)}</span>
                      </td>
                      <td className="text-right whitespace-nowrap">
                        <button className="btn-edit" onClick={() => openDialog("Complaints", i)}>Edit</button>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan={3} className="text-center py-4 muted">No complaints recorded</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {sectionCard("History", "history", true,
            <div className="history-content">
              <div className="history-item">
                <span className="history-label">Systemic Illness:</span>
                <div className="history-value">{safeValue(patientData?.systemic_illness) || safeValue(histroy?.systemic_illness) || "No systemic illness recorded."}</div>
              </div>
              <div className="history-item">
                <span className="history-label">Ocular History:</span>
                <div className="history-value">{safeValue(patientData?.ocular_history) || safeValue(histroy?.ocular_history) || "No ocular history recorded."}</div>
              </div>
              <div className="history-item">
                <span className="history-label">Family History:</span>
                <div className="history-value">{safeValue(patientData?.family_history) || safeValue(histroy?.family_history) || "No family history recorded."}</div>
              </div>
            </div>
          )}

          {sectionCard("Clinical Diagnosis", "diagnosis", true,
            <div className="diagnosis-content">
              {(diagnosisList || []).length > 0 ? (diagnosisList || []).map((d, i) => (
                <div key={i} className="diagnosis-item">
                  <div className="diagnosis-text">
                    <span className={`diagnosis-side ${d.eye === 'OD' ? 'ou-blue' : d.eye === 'OS' ? 'ou-purple' : 'ou-amber'}`}>{d.eye || 'OU'}</span>
                    <p className="diagnosis-name">{safeValue(d.diagnosis_name)}</p>
                    <p className="diagnosis-icd">ICD-10: {safeValue(d.icd_code)} • {safeValue(d.notes)}</p>
                  </div>
                  <button className="btn-remove-dx" onClick={() => deleteDiagnosis(d.id)}>×</button>
                </div>
              )) : (
                <div className="text-center py-4 muted">No diagnosis recorded</div>
              )}
            </div>
          )}
        </aside>

        <main className="patient-main">
          <div className="biometrics-grid">
            <div className="section-card eye-blue">
              <div className="section-header eye-blue">
                <div className="section-title-box">
                  <span className="section-dot"></span>
                  <h2 className="section-title">Visual Acuity (VA)</h2>
                </div>
                <div className="section-actions">
                  <button className="btn-icon-sm" onClick={() => handlePrint("vision")}><i className="bi bi-printer"></i></button>
                  <button className="btn-icon-sm edit" onClick={() => openDialog("Vision", null)}><i className="bi bi-pencil"></i></button>
                </div>
              </div>
              <div className="section-body">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Metric / Exam</th>
                      <th className="bg-eye-blue text-center">OD (Right Eye)</th>
                      <th className="bg-eye-purple text-center">OS (Left Eye)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="fw-medium muted">Distance - Uncorrected (UCVA)</td>
                      <td className="font-mono fw-bold text-slate-800 bg-eye-blue-light">20/60</td>
                      <td className="font-mono fw-bold text-slate-800 bg-eye-purple-light">20/40</td>
                    </tr>
                    <tr>
                      <td className="fw-medium muted">Pinhole Visual Acuity (PH)</td>
                      <td className="font-mono fw-semibold muted bg-eye-blue-light">20/30 -1</td>
                      <td className="font-mono fw-semibold muted bg-eye-purple-light">20/25</td>
                    </tr>
                    <tr>
                      <td className="fw-medium muted">Best Corrected (BCVA)</td>
                      <td className="font-mono fw-bold text-emerald-700 bg-eye-blue-light">20/25</td>
                      <td className="font-mono fw-bold text-emerald-700 bg-eye-purple-light">20/20</td>
                    </tr>
                    <tr>
                      <td className="fw-medium muted">Near Vision (at 40 cm)</td>
                      <td className="font-mono text-slate-800 bg-eye-blue-light">N8 (with +2.25)</td>
                      <td className="font-mono text-slate-800 bg-eye-purple-light">N6 (with +2.25)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="section-card eye-purple">
              <div className="section-header eye-purple">
                <div className="section-title-box">
                  <span className="section-dot"></span>
                  <h2 className="section-title">Refraction</h2>
                </div>
                <div className="section-actions">
                  <button className="btn-icon-sm" onClick={() => handlePrint("refraction")}><i className="bi bi-printer"></i></button>
                  <button className="btn-icon-sm edit" onClick={() => openDialog("Refraction", null)}><i className="bi bi-pencil"></i></button>
                </div>
              </div>
              <div className="section-body">
                <table className="data-table">
                  <thead>
                    <tr className="border-r border-slate-200">
                      <th rowSpan={2} className="text-left">Mode</th>
                      <th className="bg-eye-blue text-center" colSpan={4}>OD (Right Eye)</th>
                      <th className="bg-eye-purple text-center" colSpan={4}>OS (Left Eye)</th>
                    </tr>
                    <tr>
                      <th>Sph</th><th>Cyl</th><th>Axis</th><th className="fw-bold">VA</th>
                      <th>Sph</th><th>Cyl</th><th>Axis</th><th className="fw-bold">VA</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="fw-medium muted text-left">Auto-Ref</td>
                      <td>-1.25</td><td>-0.75</td><td>085°</td><td className="muted">20/40</td>
                      <td>-0.50</td><td>-0.50</td><td>095°</td><td className="muted">20/30</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-slate-800 text-left">Subjective</td>
                      <td className="text-slate-900">-1.00</td><td className="text-slate-900">-0.75</td><td className="text-slate-900">085°</td><td className="text-teal-700">20/25</td>
                      <td className="text-slate-900">-0.50</td><td className="text-slate-900">-0.50</td><td className="text-slate-900">090°</td><td className="text-teal-700">20/20</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="iop-callout">
            <div className="iop-row">
              <div className="iop-label">
                <span className="iop-pulse"></span>
                <span className="iop-text">IOP (Goldmann AT) Live Metric:</span>
                <span className="iop-target">Target &lt; 18 mmHg</span>
              </div>
              <div className="iop-metrics">
                <div className="iop-metric eye-blue">
                  <span className="eye-label">OD:</span>
                  <span className="iop-value">22 mmHg</span>
                  <span className="iop-badge elevated">Elevated</span>
                </div>
                <div className="iop-metric eye-purple">
                  <span className="eye-label">OS:</span>
                  <span className="iop-value">17 mmHg</span>
                  <span className="iop-badge normal">Normal</span>
                </div>
              </div>
            </div>
          </div>

          <div className="biometrics-grid">
            {sectionCard("Anterior Segment Examination", "anterior", true,
              <div className="table-responsive-rf">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th className="w-1/3">Structure / Parameter</th>
                      <th className="bg-eye-blue text-center">OD (Right Eye)</th>
                      <th className="bg-eye-purple text-center">OS (Left Eye)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(anterior || []).length > 0 ? (anterior || []).map((a, i) => (
                      <tr key={i}>
                        <td>{new Date(a.created_at).toLocaleDateString()}</td>
                        <td>{safeValue(a.R_IOP_goldmann)}</td>
                        <td>{safeValue(a.L_IOP_goldmann)}</td>
                        <td className="text-center">
                          <i className="bi bi-pencil" onClick={() => openDialog("Anterior", i)} style={{ fontSize: 18, marginRight: 10, cursor: "pointer" }}></i>
                          <i className="bi bi-trash3-fill" onClick={() => { deleteAnterior(a.id).then(() => onRefresh()); }} style={{ fontSize: 18, cursor: "pointer" }}></i>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={4} className="text-center py-4 muted">No anterior segment record</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {sectionCard("Posterior Segment (Fundus Exam)", "posterior", true,
              <div className="table-responsive-rf">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th className="w-1/3">Region / Feature</th>
                      <th className="bg-eye-blue text-center">OD (Right Eye)</th>
                      <th className="bg-eye-purple text-center">OS (Left Eye)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(posterior || []).length > 0 ? (posterior || []).map((p, i) => (
                      <tr key={i}>
                        <td>{new Date(p.created_at).toLocaleDateString()}</td>
                        <td>{safeValue(p.R_Media)}</td>
                        <td>{safeValue(p.L_Media)}</td>
                        <td className="text-center">
                          <i className="bi bi-pencil" onClick={() => openDialog("Posterior", i)} style={{ fontSize: 18, marginRight: 10, cursor: "pointer" }}></i>
                          <i className="bi bi-trash3-fill" onClick={() => { deletePosterior(p.id).then(() => onRefresh()); }} style={{ fontSize: 18, cursor: "pointer" }}></i>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={4} className="text-center py-4 muted">No posterior segment record</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {sectionCard("Diagnostic Tests", "investigation", false,
            <div className="investigation-grid">
              <div className="investigation-item">
                <div className="investigation-info">
                  <div className="investigation-name">
                    <span className="name">OCT Macula &amp; RNFL</span>
                    <span className="status status-completed">Completed</span>
                  </div>
                  <p className="investigation-note">Foveal thickness OD: 248µm, OS: 251µm. No intraretinal cysts.</p>
                </div>
                <button className="btn-view-scan">View Scan</button>
              </div>
              <div className="investigation-item">
                <div className="investigation-info">
                  <div className="investigation-name">
                    <span className="name">Humphrey Visual Field 24-2</span>
                    <span className="status status-scheduled">Scheduled</span>
                  </div>
                  <p className="investigation-note">Glaucoma suspect baseline evaluation scheduled.</p>
                </div>
                <button className="btn-manage">Manage</button>
              </div>
            </div>
          )}

          <div className="action-dock">
            {sectionCard("Medications / Prescriptions", "medicines", true,
              <div className="table-responsive-rf">
                <table className="data-table medicines-table">
                  <thead>
                    <tr>
                      <th>Drug Name</th>
                      <th>Eye</th>
                      <th>Type</th>
                      <th>Dosage</th>
                      <th>Duration</th>
                      <th className="text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(treatment || []).length > 0 ? (treatment || []).map((t, i) => (
                      <tr key={i}>
                        <td className="fw-bold text-slate-900">
                          {safeValue(t.medicine_name)}
                          <span className="small muted block">{safeValue(t.notes)}</span>
                        </td>
                        <td>
                          <span className={`eye-badge ${t.eye === 'OU' ? 'ou-both' : 'od'}`}>{t.eye || 'OU'}</span>
                        </td>
                        <td className="muted">{safeValue(t.type) || 'Drops'}</td>
                        <td className="fw-medium">{safeValue(t.dosage)}</td>
                        <td className="muted">{safeValue(t.duration)}</td>
                        <td className="text-right">
                          <button className="btn-remove" onClick={() => deleteTreatment(t.id)}>×</button>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={6} className="text-center py-4 muted">No medications prescribed</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            <div className="action-dock-sidebar">
              {sectionCard("Procedures &amp; Surgeries", "surgery", true,
                <div className="p-3">
                  <div className="p-2.5 rounded border border-rf">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded small fw-bold bg-primary-light text-primary">OD</span>
                          <span className="fw-bold small text-slate-900">Phacoemulsification with Foldable IOL</span>
                        </div>
                        <p className="small muted">Recommended due to progressive cataract impairing daily driving.</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full small fw-bold bg-warning-light text-warning">Planned</span>
                        <span className="block small muted font-mono">Nov 2024</span>
                        <button className="btn-schedule" onClick={() => openDialog("Surgery", null)}>Schedule</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {sectionCard("Advice Given &amp; Follow-up", "advice", false,
                <div className="p-3 small space-y-2">
                  <ul className="advice-list">
                    <li>Counselled on cataract progression; surgery recommended when daily tasks become strenuous.</li>
                    <li>Strict glycaemic control emphasized to halt progression of diabetic retinopathy.</li>
                    <li>Follow the 20-20-20 rule for digital eyestrain and apply artificial tears regularly.</li>
                    <li>UV protection sunglasses advised for outdoor daytime activities.</li>
                  </ul>
                  <div className="advice-followup">
                    <span className="label">Next Scheduled Appointment:</span>
                    <span className="value">4 Weeks (21-Nov-2024) for IOP Check</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {renderModal()}
    </div>
  );
}

