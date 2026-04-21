import logo from "../../../assets/logo.png";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

export default function Dash() 
{
  const navigate=useNavigate();

  return (
    <div>

      <div>
        <Header/>
      </div>

      <div className="d-flex" style={{ height: "100vh" }}>

        {/* Sidebar */}
        <div className="bg-light border-end p-3" style={{ width: "250px" }}>

          <img src={logo} style={{width:50}}/> 
          <h5 className="fw-bold text-primary">EyeSoft</h5>
           <p className="text-muted small">Clinical Precision</p>

          <ul className="nav flex-column">

            <li className="nav-item mb-2">
              <a href="/maindashboard" target="contentFrame" className="nav-link text-dark">
                <i className="bi bi-speedometer2 me-2"></i> Dashboard
              </a>
            </li>

            <li className="nav-item mb-2">
              <a href="/ShowPatient" target="contentFrame" className="nav-link text-dark">
                <i className="bi bi-people me-2"></i> Patients
              </a>
            </li>

            <li className="nav-item mb-2">
              <a href="/showallappoint" target="contentFrame" className="nav-link text-dark">
                <i className="bi bi-calendar-event me-2"></i> Appointments
              </a>
            </li>

            <li className="nav-item">
              <a href="/showuser" target="contentFrame" className="nav-link text-dark">
                <i className="bi bi-bar-chart me-2"></i> User
              </a>
            </li>

            <li className="nav-item">
              <a href="/displaydoctor" target="contentFrame" className="nav-link text-dark">
                <i className="bi bi-bar-chart me-2"></i> Staff
              </a>
            </li>


             <li className="nav-item">

             <div className="accordion accordion-flush" id="accordionFlushExample">
               <div className="accordion-item">
                 <h2 className="accordion-header">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                   Medicine
                  </button>
                 </h2>

             <div id="flush-collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
               <div className="accordion-body">
                <ul className="nav flex-column">
                  <li className="nav-item">
                   <a href="/addcompany" target="contentFrame" className="nav-link text-dark">
                   <i class="bi bi-buildings-fill  me-2"></i> Add Company
                   </a>
                  </li>

                   <li className="nav-item">
                   <a href="/addproduct" target="contentFrame" className="nav-link text-dark">
                    <i class="bi bi-capsule  me-2"></i> Add Medicine
                   </a>
                  </li>

                   <li className="nav-item">
                   <a href="/showcompany" target="contentFrame" className="nav-link text-dark">
                    <i class="bi bi-building-fill-add  me-2"></i> Show Company
                   </a>
                  </li>

                  <li className="nav-item">
                   <a href="/showproduct" target="contentFrame" className="nav-link text-dark">
                   <i class="bi bi-capsule-pill me-2"></i> Show Medicine
                   </a>
                  </li>

                   <li className="nav-item">
                   <a href="/bill" target="contentFrame" className="nav-link text-dark">
                    <i className="bi bi-file-medical me-2"></i> Bill
                   </a>
                  </li>

                   <li className="nav-item">
                   <a href="/customerbill" target="contentFrame" className="nav-link text-dark">
                    <i className="bi bi-receipt me-2"></i> Customer Bill
                   </a>
                  </li>

                  

                 
                </ul>
               </div>
             </div>
  </div>
  
    
  
</div>
            </li>

          </ul>
        </div>

        {/* Right Side Content */}
        <div className="flex-grow-1 p-2">
          <div className="hide-scrollbar card shadow h-100">
            <div className="card-body p-0" >

              <iframe
                name="contentFrame"
                src="/maindashboard"
                className="w-100 border-0"
                style={{ height: "100%"}}
                title="Main Content"
                
              />

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}