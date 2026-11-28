import { useState } from "react";
import { postData } from "../../../services/FetchNodeAdminServices";
import Swal from "sweetalert2";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmitData = async () => {
    const body = { name, email, phone, message };
    try {
      const result = await postData("", body);
      if (result.status) {
        Swal.fire({ position: "top-end", icon: "success", title: "Message sent successfully", showConfirmButton: false, timer: 2000 });
      } else {
        Swal.fire({ position: "top-end", icon: "error", title: "Message could not be sent", showConfirmButton: false, timer: 2000 });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ position: "top-end", icon: "error", title: "Something went wrong", showConfirmButton: false, timer: 2000 });
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact Us</h1>
      </div>

      <div className="contact-content">
        <div className="contact-info card-rf">
          <h3>Addresses</h3>
          <div className="mb-3">
            <p className="fw-medium">Head Office</p>
            <p className="muted small">Madav plaza, Hazrat Chowraya, Gwalior</p>
            <p className="muted small">Gwalior MP-474008</p>
          </div>
          <div className="mb-3">
            <p className="fw-medium">Admin Office</p>
            <p className="muted small">Madav plaza, Hazrat Chowraya, Gwalior</p>
            <p className="muted small">Gwalior MP-474008</p>
          </div>
          <div className="d-flex gap-3">
            <div className="contact-chip">
              <i className="bi bi-envelope-fill"></i>
              <span>modieyecaregroup@gmail.com</span>
            </div>
            <div className="contact-chip">
              <i className="bi bi-telephone-fill"></i>
              <span>+91 7610228113</span>
            </div>
          </div>
        </div>

        <div className="contact-form card-rf">
          <div className="card-header-rf">Send a Message</div>
          <div className="card-body-rf">
            <form onSubmit={(e) => { e.preventDefault(); handleSubmitData(); }} noValidate>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone No.</label>
                <input type="tel" className="form-control" placeholder="Enter phone number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-4">
                <label className="form-label">Message</label>
                <textarea className="form-control" placeholder="Enter your message" rows="4" value={message} onChange={(e) => setMessage(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary-rf">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
