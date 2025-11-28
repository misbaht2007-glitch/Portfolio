import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container py-4 m-5">
        <div className="row align-items-center g-5">
          {/* Image - Stacks on top on mobile */}
          <div className="col-12 col-lg-5 text-center order-1 order-lg-1 ">
            <img
              src="https://i.pinimg.com/736x/e5/c0/57/e5c057f4e39c16f49a0239ab9e0eac35.jpg"
              alt="Misbah T - Web Developer"
              className="img-fluid shadow-small"
              style={{
                maxWidth: '100%',
                height: 'auto',
                maxHeight: '520px',
                objectFit: 'cover',
                border: '5px solid white',
              }}
            />
          </div>

          {/* Text Content */}
          <div className="col-12 col-lg-7 order-2 order-lg-2 text-start">
            <h4 className="fw-bold text-primary mb-2">About Me</h4>
            <h2 className="display-5 fw-bold text-dark mb-4">
              BCA 1st Year Student<br />
              <span className="text-primary">Nilgiri College of Arts and Science</span>
            </h2>

            <p className="lead text-muted lh-lg fs-5 fw-medium">
              Hello! I'm <strong>Misbah</strong> — a passionate BCA student and aspiring web developer from Kerala. 
              I love building modern, responsive, and user-friendly websites that make a real impact.
            </p>

            <p className="text-muted lh-lg fs-5 mt-3 fw-medium">
              With a strong foundation in <strong>HTML, CSS, JavaScript, and Bootstrap</strong>, 
              I enjoy turning ideas into interactive digital experiences. 
              I'm constantly learning and exploring new technologies like React.js to level up my skills.
            </p>

            {/* Optional: Add skills badges or icons later */}
            <div className="mt-4">
              <span className="badge bg-primary fs-6 me-2 mb-2">HTML5</span>
              <span className="badge bg-primary fs-6 me-2 mb-2">CSS3</span>
              <span className="badge bg-primary fs-6 me-2 mb-2">JavaScript</span>
              <span className="badge bg-primary fs-6 me-2 mb-2">Bootstrap</span>
              <span className="badge bg-primary fs-6 me-2 mb-2">React.js</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}