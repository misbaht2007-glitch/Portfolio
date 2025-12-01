import { firestore } from "../firebase"; // Contact.jsx is in src/Components so ../firebase => src/firebase.js
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import React, { useState } from "react";  
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await addDoc(collection(firestore, "contact"), {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      createdAt: new Date()
    });
    alert("Message sent!");
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong!");
  }
};
  return (
    <form onSubmit={handleSubmit}>
    <section id="contact" className="py-5 mx-5">
      <div className="container py-5 m-5">
        <div className="text-center mb-5">
          <h4 className="fw-bold fs-1 text-primary mb-3">Contact Me</h4>
          <p className='fw-bold fs-3'>
            Have a project in mind? I'm open to freelance work, internships, or just a friendly chat!
          </p>
        </div>

        <div className="row g-5 justify-content-center">

          <div className="col-12 col-lg-8">
            <div className="card border-1 shadow-lg rounded-4 overflow-hidden">
              <div className="card-body p-5">

                  <div className="row g-4">
                    <div className="col-12 col-md-6">
                      <label htmlFor="name" className="form-label fw-semibold">Your Name</label>
                      <input type="text" name="name" className="form-control form-control-lg rounded-pill" placeholder="Misbah T" value={formData.name} onChange={handleChange} required/>
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="email" className="form-label fw-semibold">Your Email</label>
                      <input type="email" name="email" id="email" className="form-control form-control-lg rounded-pill"placeholder="misbah@example.com"  value={formData.email} onChange={handleChange} required/>
                    </div>
                    <div className="col-12">
                      <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                      <input type="text" name="subject" id="subject" className="form-control form-control-lg rounded-pill"placeholder="Project Discussion / Freelance Inquiry"  value={formData.subject} onChange={handleChange}required/>
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label fw-semibold">Message</label>
                      <textarea name="message" id="message" rows={5} className="form-control form-control-lg rounded-3"placeholder="Hi Misbah! I'd love to work with you on..." value={formData.message}  onChange={handleChange}required>
                    </textarea>
                    </div>

                    <div className="col-12 text-center">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold shadow-sm"
                      >
                        Send Message
                      </button>
                    </div>
                  </div>
        
              </div>
            </div>
          </div>

    
          <div className="col-12 col-lg-4">
            <div className="h-100 d-flex flex-column justify-content-center">

              <div className="text-center text-lg-start mb-5">
                <h4 className="fw-bold">Reach Me Directly</h4>

                <div className="d-flex flex-column gap-4 mt-4 fs-5">
                  <a href="mailto:your.email@gmail.com" className="text-decoration-none text-dark">
                    <strong>Email:</strong> misbaht2007@gmail.com
                  </a>
                  <a href="tel:+919876543210" className="text-decoration-none text-dark">
                    <strong>Phone:</strong> +91 7593803966
                  </a>
                  <div>
                    <strong>Location:</strong> Kerala, India
                  </div>
                </div>
              </div>

              <div className="text-center text-lg-start">
                <h4 className="fw-bold mb-4">Connect With Me</h4>
                <div className="d-flex justify-content-center justify-content-lg-start gap-3">
                  <a
                    href="https://github.com/misbaht2007-glitch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-lg rounded-circle p-3 shadow-sm"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/misbah-t-aa1a1b39a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-lg rounded-circle p-3 shadow-sm"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/misba_.h/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-lg rounded-circle p-3 shadow-sm"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://x.com/Cristiano"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-lg rounded-circle p-3 shadow-sm"
                  >
                    Twitter
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        <footer class=" pt-5 pb-3 mt-5">
  <div class="container text-center mt-3 border-top pt-3">
    <div class="row">
      <div class="col-md-3 col-6 mb-4 text-start">
        <h3>Links</h3>
        <ul class="list-unstyled">
          <li><a href="#" class="text-black text-decoration-none fs-5">Home</a></li>
          <li><a href="#" class="text-black text-decoration-none fs-5">About</a></li>
          <li><a href="#" class="text-black text-decoration-none fs-5">Contact</a></li>
          <li><a href="#" class="text-black text-decoration-none fs-5">Link</a></li>
        </ul>
      </div>
      <div class="col-md-3 col-6 mb-4 text-start">
        <h3>Socials</h3>
        <ul class="list-unstyled">
          <li><a href="https://www.instagram.com/misba_.h/" target="_blank"rel="noopener noreferrer" class="text-black text-decoration-none fs-5">Instagram</a></li>
          <li><a href="https://www.facebook.com/misbah.TTTTTTTTTTT/" target="_blank"rel="noopener noreferrer" class="text-black text-decoration-none fs-5">Facebook</a></li>
          <li><a href="https://www.linkedin.com/in/misbah-t-aa1a1b39a/" target="_blank"rel="noopener noreferrer" class="text-black text-decoration-none fs-5">Linkedin</a></li>
          <li><a href="https://github.com/misbaht2007-glitch" target="_blank"rel="noopener noreferrer" class="text-black text-decoration-none fs-5">Github</a></li> 
        </ul>
      </div>
      <div class="col-md-3 col-6 mb-4 text-start">
        <h3>Projects</h3>
        <ul class="list-unstyled">
          <li><a href="https://github.com/misbaht2007-glitch" class="text-black text-decoration-none fs-5">Web development</a></li>
          <li><a href="https://github.com/misbaht2007-glitch" class="text-black text-decoration-none fs-5">UI/UX</a></li>
          <li><a href="https://github.com/misbaht2007-glitch" class="text-black text-decoration-none fs-5">Backend Development</a></li>
          <li><a href="https://github.com/misbaht2007-glitch" class="text-black text-decoration-none fs-5">Product Design & Development</a></li>
        </ul>
      </div>
      <div class="col-md-3 col-6 mb-5 text-start">
        <h3>Contact</h3>
        <p class="small mb-0 fs-5 ">Email: misbaht@gmail.com</p>
        <p class="small mb-0 fs-5">Phone: 7593803966</p>
      </div>

    </div>

    <div class="text-center mt-3 border-top pt-3">
      <small>© 2025 Your Name. All rights reserved.</small>
    </div>

  </div>
</footer>


      </div>
    </section>
    </form>
  );
}
