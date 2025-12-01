import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top shadow-sm">
        <div className="container-fluid">
          <a className="navbar-brand ms-3 ms-lg-5 fs-4 fw-bold" href="#">
            Misbah T
          </a>
          <button
            className="navbar-toggler me-0 "
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-3 me-lg-5 text-center">
              <li className="nav-item">
                <a className="nav-link active fw-semibold" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-semibold" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-semibold" href="#skills">Skillset</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-semibold" href="#experience">Experience</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-semibold" href="#contact">Contact</a>
              </li>
              <li className="nav-item">
                <button onClick={()=>{
                  navigate('/login');
                }
              } className="nav-link fw-semibold class=nav-login" >Login</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <section className="container py-5 mx-5 mt-5 ">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6 order-2 order-lg-1 text-center text-lg-start">
            <h1 className="display-4 fw-bold lh-base">
              Hello Mate <br />
              I'm Misbah T<br />
              A <span className="text-primary">Web Developer</span>
            </h1>

            <p className="lead mt-4 text-muted fw-medium">
              Passionate web developer skilled in creating responsive and user-friendly web experiences.
            </p>

            <div className="mt-5 d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
              <button type="button" className="btn btn-primary btn-lg px-4">
                Book a Call
              </button>
              <button type="button" className="btn btn-outline-primary btn-lg px-4">
                Download CV
              </button>
            </div>
          </div>
          <div className="col-12 col-lg-6 order-1 order-lg-2 text-center ">
            <img
              src="https://i.pinimg.com/1200x/de/1a/f5/de1af5bb3bfd4f4109875e192ad0d658.jpg"
              alt="Developer illustration"
              className="img-fluid rounded shadow-lg"
              style={{ maxWidth: '100%', height: 'auto', maxHeight: '500px', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>
    </>
  );
}