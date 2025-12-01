import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Experience() {
  return (
    <section id="experience" className="py-5 bg-light mx-5">
      <div className="container py-5 m-5">
        <div className="text-center mb-5">
          <h4 className="fw-bold text-primary mb-3">Experience & Education</h4>
          <h2 className="display-5 fw-bold">My Journey So Far</h2>
          <p >Building skills, gaining experience, and growing every day.</p>
        </div>

        <div className="row g-5">

          {/* Internships / Experience */}
          <div className="col-12 col-lg-6">
            <div className="card border-1 shadow-sm h-100">
              <div className="card-body p-5">
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-primary text-white rounded-circle p-3 me-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0-1h5.793L8.146 4.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="fw-bold mb-1 text-start">Professional Experience</h3>
                    <p className="fe-semibold fs-5 text-start">Internships & Projects</p>
                  </div>
                </div>
                <ul className="mb-5">
                    <h5 className="fw-semibold text-primary">Web Development Intern</h5>
                    <p className=" mb-1">Kenmerk Softwares Pvt Ltd</p>
                    <p className="badge bg-primary text-white">2025 </p>
                    <ul className="text-start">
          <li>Completed hands-on web development internship</li>
          <li>Built responsive websites using HTML, CSS, and JavaScript</li>
          <li>Gained real-world experience in front-end development</li>
          <li>Collaborated with team to improve user interfaces</li>
        </ul>
                
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="col-12 col-lg-6 ">
            <div className="card border-1 shadow-sm h-100">
              <div className="card-body p-5">
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-primary text-white rounded-circle p-3 me-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM5.5 13.5a6.5 6.5 0 1 1 5 0 .5.5 0 0 1-1 0 5.5 5.5 0 1 0-4 0 .5.5 0 0 1-1 0z"/>
                      <path d="M8 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="fw-bold mb-1 text-start">Education</h3>
                    <p className=" mb-0 fw-semibold">Academic Background</p><br></br>
                  </div>
                </div>

                <div className="mb-5">
                  <h5 className="fw-semibold text-primary">Bachelor of Computer Applications (BCA)</h5>
                  <p className="mb-1">Nilgiri College of Arts and Science, Kerala</p>
                  <p className="badge bg-primary text-white">2025 – 2028 </p>
                  <ul className=" text-start">
                    <li>Currently in 1st year, actively learning web development</li>
                    <li>Strong focus on programming, software engineering, and modern web technologies</li>
                    <li>Building a solid foundation in databases, algorithms, and full-stack development</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="text-center mt-5">
          <p className="text-muted">
            More projects, certifications, and experiences coming soon as I grow!
          </p>
        </div>
      </div>
    </section>
  );
}