import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
    const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in with Email: ${email} and Password: ${password}`);
    };
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="bg-white p-5 rounded-4 shadow" style={{ width: '100%', maxWidth: '400px' }}>
        
        <h2 className="text-center fw-bold mb-5 text-dark">Login</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="email"
              className="form-control form-control-lg border-0 border-bottom rounded-0 px-0"
              placeholder="Email"
              style={{ outline: 'none', boxShadow: 'none' }}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-5">
            <input
              type="password"
              className="form-control form-control-lg border-0 border-bottom rounded-0 px-0"
              placeholder="Password"
              style={{ outline: 'none', boxShadow: 'none' }}
                onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill py-3 fw-semibold text-white"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}