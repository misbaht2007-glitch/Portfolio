import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Contact() {
  return (
    <section id="contact" className="py-5 ">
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


                <form
                  action="https://formspree.io/f/your-form-id-here"  
                  method="POST"
                >
                  <div className="row g-4">
                    <div className="col-12 col-md-6">
                      <label htmlFor="name" className="form-label fw-semibold">Your Name</label>
                      <input type="text" name="name" className="form-control form-control-lg rounded-pill" placeholder="Misbah T" required/>
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="email" className="form-label fw-semibold">Your Email</label>
                      <input type="email" name="email" id="email" className="form-control form-control-lg rounded-pill"placeholder="misbah@example.com" required/>
                    </div>
                    <div className="col-12">
                      <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                      <input type="text" name="subject" id="subject" className="form-control form-control-lg rounded-pill"placeholder="Project Discussion / Freelance Inquiry"required/>
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label fw-semibold">Message</label>
                      <textarea name="message" id="message" rows={5} className="form-control form-control-lg rounded-3"placeholder="Hi Misbah! I'd love to work with you on..."required>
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
                </form>
              </div>
            </div>
          </div>

          {/* Contact Info & Social Links */}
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

        {/* Footer Note */}
        <div className="text-center mt-5 pt-5 border-top">
          <p className="text-muted">
            © 2025 Misbah T • Built with React & Bootstrap • Made with love in Kerala
          </p>
        </div>
      </div>
    </section>
  );
}
