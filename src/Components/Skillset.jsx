import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Skillset() {
  return (
    <section id="skills" className="py-5 bg-white">
      <div className="container py-5 m-5">
        <div className="row align-items-center g-5">

          {/* Left: Title + Description + CTA */}
          <div className="col-12 col-lg-6 text-start">
            <h4 className="fw-bold text-primary mb-3">My Skillset</h4>
            <h2 className="display-5 fw-bold text-dark mb-4">
              Creative & Professional Skills<br />
              <span className="text-primary">Built with Passion</span>
            </h2>

            <p className="lh-lg fs-5 mb-5 fw-medium text-start">
              I have strong expertise in <strong>HTML, CSS, JavaScript, and Bootstrap</strong>,<br />
              along with hands-on experience in <strong>React.js, Node.js, and MongoDB</strong>.<br />
              I love crafting responsive, pixel-perfect designs using tools like<br />
              <strong>Git, GitHub, VS Code, and Figma</strong>.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3">
              <a
                href="#contact"
                className="btn btn-primary btn-lg px-5 py-3 fw-semibold shadow-sm"
              >
                Start a Project
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary btn-lg px-5 py-3 fw-semibold"
              >
                View GitHub
              </a>
            </div>
          </div>

          {/* Right: Skill Progress Bars */}
          <div className="col-12 col-lg-6">
            <div className="bg-light p-4 p-md-5 rounded-4 shadow-sm">
              <div className="skill-item mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">Web Development</span>
                  <span className="text-primary fw-bold">89%</span>
                </div>
                <div className="progress" style={{ height: '12px' }}>
                  <div
                    className="progress-bar bg-primary rounded-pill"
                    role="progressbar"
                    style={{ width: '89%' }}
                    aria-valuenow={89}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  ></div>
                </div>
              </div>

              <div className="skill-item mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">Front-End Development</span>
                  <span className="text-primary fw-bold">77%</span>
                </div>
                <div className="progress" style={{ height: '12px' }}>
                  <div
                    className="progress-bar bg-primary rounded-pill"
                    role="progressbar"
                    style={{ width: '77%' }}
                  ></div>
                </div>
              </div>

              <div className="skill-item mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">Product Design & Development</span>
                  <span className="text-primary fw-bold">67%</span>
                </div>
                <div className="progress" style={{ height: '12px' }}>
                  <div
                    className="progress-bar bg-primary rounded-pill"
                    role="progressbar"
                    style={{ width: '67%' }}
                  ></div>
                </div>
              </div>

              <div className="skill-item mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">UI/UX Design</span>
                  <span className="text-primary fw-bold">58%</span>
                </div>
                <div className="progress" style={{ height: '12px' }}>
                  <div
                    className="progress-bar bg-primary rounded-pill"
                    role="progressbar"
                    style={{ width: '58%' }}
                  ></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">React.js & Modern Tools</span>
                  <span className="text-primary fw-bold">70%</span>
                </div>
                <div className="progress" style={{ height: '12px' }}>
                  <div
                    className="progress-bar bg-primary rounded-pill"
                    role="progressbar"
                    style={{ width: '70%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
