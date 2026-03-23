import { useRef, useState } from "react";

export default function Login() {
  const email = useRef();
  const password = useRef();

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  function handleFormSubmit(e) {
    e.preventDefault();
    setEmailError(false);
    setPasswordError(false);

    const emailVal = email.current.value;
    const passwordVal = password.current.value;

    const emailIsInValid = !emailVal.includes("@");
    const passwordIsInValid = passwordVal.length < 6;

    if (emailIsInValid) {
      setEmailError(true);
      return;
    }
    if (passwordIsInValid) {
      setPasswordError(true);
      return;
    }
    console.log(emailVal, passwordVal);

    email.current.value = "";
    password.current.value = "";
  }

  return (
    <div className="container py-3">
      <div className="row">
        <div className="col-7 mx-auto">
          <div className="card">
            <div className="card-header">
              <h1 className="h4 mb-0">Login</h1>
            </div>
            <div className="card-body">
              <form action="" onSubmit={handleFormSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    ref={email}
                    name="email"
                    id="email"
                    className="form-control"
                  />
                </div>
                {emailError && (
                  <div className="invalid-feedback d-block">
                    Geçerli bir email adresi girin
                  </div>
                )}
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    ref={password}
                    name="password"
                    id="password"
                    className="form-control"
                  />
                </div>
                {passwordError && (
                  <div className="invalid-feedback d-block">
                    Şifre en az 6 karakter olmalıdır
                  </div>
                )}
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
