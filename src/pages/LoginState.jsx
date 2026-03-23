import { useState } from "react";
import Input from "../components/Input";
import useInput from "../hooks/useInput";
import { hasMinLength, isEmail, isNotEmpty } from "../utils/validations";
import "./Login.css";
import "./mouse.js";

export default function Login() {
  const {
    value: emailValue,
    handleInputBlur: handleEmailBlur,
    handleInputChange: handleEmailChange,
    hasError: emailHasError,
  } = useInput("", (value) => isEmail(value) && isNotEmpty(value));

  const {
    value: passwordValue,
    handleInputBlur: handlePasswordBlur,
    handleInputChange: handlePasswordChange,
    hasError: passwordHasError,
  } = useInput("", (value) => hasMinLength(value, 6));

  const [showPassword, setShowPassword] = useState(false);

  function handleFormSubmit(e) {
    e.preventDefault();
    if (emailHasError || passwordHasError) {
      return;
    }
    console.log(emailValue, passwordValue);
  }

  return (
    <div className="login-section">
      {/* Neon hissəciklər */}
      <div className="particles"></div>

      <div className="login-card" id="parallax-card">
        <h1 className="login-title">🎬 Giriş</h1>
        <form onSubmit={handleFormSubmit}>
          <Input
            id="email"
            labelText="E-posta"
            error={emailHasError && "Geçerli bir email adresi girin"}
            type="email"
            value={emailValue}
            onChange={handleEmailChange}
            onBlur={handleEmailBlur}
            name="email"
          />

          <div className="password-wrapper">
            <Input
              id="password"
              labelText="Şifre"
              error={passwordHasError && "Şifre en az 6 karakter olmalıdır"}
              type={showPassword ? "text" : "password"}
              value={passwordValue}
              onChange={handlePasswordChange}
              onBlur={handlePasswordBlur}
              name="password"
            />
            <button
              type="button"
              className="toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈 Gizlə" : "👁 Göster"}
            </button>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" /> Hatırla
            </label>
            <a href="#" className="forgot-link">
              Şifreyi unuttun?
            </a>
          </div>

          <button type="submit" className="login-btn">
            Giriş
          </button>
        </form>
      </div>
    </div>
  );
}
