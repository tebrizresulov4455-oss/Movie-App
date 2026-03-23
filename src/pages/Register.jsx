import { useRef } from "react";
import "./Register.css";

export default function Register() {
  function handleFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const hobbies = formData.getAll("hobbies");
    const data = Object.fromEntries(formData.entries());
    data.hobbies = hobbies;
    console.log(data);
  }

  return (
    <div className="register-section">
      <div className="register-card">
        <h1 className="register-title">✨ Register</h1>
        <form onSubmit={handleFormSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input type="text" name="name" id="name" className="form-control" />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className="form-control"
            />
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  className="form-control"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label htmlFor="repassword" className="form-label">
                  Re-Password
                </label>
                <input
                  type="password"
                  name="repassword"
                  id="repassword"
                  className="form-control"
                />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Hobiler</label>
            <div className="hobbies-card">
              <div className="form-check">
                <input
                  type="checkbox"
                  name="hobbies"
                  id="Cars"
                  className="form-check-input"
                  value="Cars"
                />
                <label htmlFor="Cars" className="form-check-label">
                  Cars
                </label>
              </div>
              <div className="form-check">
                <input
                  type="checkbox"
                  name="hobbies"
                  id="Futbol"
                  className="form-check-input"
                  value="Futbol"
                />
                <label htmlFor="Futbol" className="form-check-label">
                  Futbol
                </label>
              </div>
              <div className="form-check">
                <input
                  type="checkbox"
                  name="hobbies"
                  id="Sports"
                  className="form-check-input"
                  value="Sports"
                />
                <label htmlFor="Sports" className="form-check-label">
                  Sports
                </label>
              </div>
            </div>
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
