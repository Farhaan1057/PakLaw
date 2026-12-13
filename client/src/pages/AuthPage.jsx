
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getPasswordStrength(password) {
  if (!password) return 0;

  let score = 0;

  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  return score;
}

function AuthPage({ mode = "login", admin = false }) {
  const isRegister = mode === "register";

  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState("citizen");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/account"}
        replace
      />
    );
  }

  const passwordStrength = getPasswordStrength(password);

  const validateForm = () => {
    const nextErrors = {};

    if (isRegister && fullName.trim().length < 2) {
      nextErrors.fullName = "Enter your full name (at least 2 characters).";
    } else if (isRegister && fullName.trim().length > 150) {
      nextErrors.fullName = "Your name cannot exceed 150 characters.";
    }

    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!validateEmail(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (isRegister && password.length < 8) {
      nextErrors.password = "Use at least 8 characters.";
    } else if (password.length > 72) {
      nextErrors.password = "Password cannot exceed 72 characters.";
    }

    if (isRegister && password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");

    if (!validateForm()) return;

    setSubmitting(true);

    try {
      let authenticatedUser;

      if (isRegister) {
        authenticatedUser = await register({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          password,
          role,
        });
      } else {
        authenticatedUser = await login(
          {
            email: email.trim().toLowerCase(),
            password,
          },
          admin
        );
      }

      const defaultDestination =
        authenticatedUser.role === "admin" ? "/admin" : "/account";

      const destination =
        location.state?.from?.pathname || defaultDestination;

      navigate(destination, { replace: true });
    } catch (error) {
      setServerError(error.message || "Unable to complete your request.");
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (field, setter) => (event) => {
    setter(event.target.value);

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setServerError("");
  };

  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-heading">
          <span className="eyebrow">
            {admin ? "PAKLAW ADMINISTRATION" : "PAKLAW ACCOUNT"}
          </span>

          <h1>
            {admin
              ? "Administrator sign in"
              : isRegister
                ? "Create your account"
                : "Welcome back"}
          </h1>

          <p>
            {admin
              ? "Access the administration workspace."
              : isRegister
                ? "Create an account to use the PakLaw platform."
                : "Sign in to continue to your PakLaw workspace."}
          </p>
        </div>

        {!admin && isRegister && (
          <div className="auth-role-selector" aria-label="Account type">
            <button
              type="button"
              className={role === "citizen" ? "selected" : ""}
              aria-pressed={role === "citizen"}
              onClick={() => setRole("citizen")}
            >
              Citizen
            </button>

            <button
              type="button"
              className={role === "lawyer" ? "selected" : ""}
              aria-pressed={role === "lawyer"}
              onClick={() => setRole("lawyer")}
            >
              Lawyer
            </button>
          </div>
        )}

        {serverError && (
          <div className="auth-error" role="alert">
            {serverError}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <label className="auth-field">
              <span>Full name</span>
              <input
                type="text"
                value={fullName}
                onChange={updateField("fullName", setFullName)}
                placeholder="Enter your full name"
                autoComplete="name"
                maxLength={150}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "name-error" : undefined}
              />
              {errors.fullName && (
                <small className="field-error" id="name-error">
                  {errors.fullName}
                </small>
              )}
            </label>
          )}

          <label className="auth-field">
            <span>Email address</span>
            <input
              type="email"
              value={email}
              onChange={updateField("email", setEmail)}
              placeholder="name@example.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <small className="field-error" id="email-error">
                {errors.email}
              </small>
            )}
          </label>

          <label className="auth-field">
            <span>Password</span>

            <div className="password-input-wrap">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={updateField("password", setPassword)}
                placeholder="Enter your password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "password-error" : undefined}
              />

              <button
                type="button"
                className="password-visibility"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {errors.password && (
              <small className="field-error" id="password-error">
                {errors.password}
              </small>
            )}

            {isRegister && password.length > 0 && (
              <div className="password-strength">
                <div className="strength-track">
                  {[1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={level <= passwordStrength ? "filled" : ""}
                    />
                  ))}
                </div>

                <span>
                  Password strength: {strengthLabels[passwordStrength]}
                </span>
              </div>
            )}
          </label>

          {isRegister && (
            <label className="auth-field">
              <span>Confirm password</span>

              <div className="password-input-wrap">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={updateField("confirmPassword", setConfirmPassword)}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword ? "confirm-error" : undefined
                  }
                />

                <button
                  type="button"
                  className="password-visibility"
                  onClick={() =>
                    setShowConfirmPassword((value) => !value)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.confirmPassword && (
                <small className="field-error" id="confirm-error">
                  {errors.confirmPassword}
                </small>
              )}
            </label>
          )}

          <button
            type="submit"
            className="primary-button auth-submit"
            disabled={submitting}
          >
            {submitting
              ? "Please wait..."
              : admin
                ? "Sign in"
                : isRegister
                  ? "Create account"
                  : "Sign in"}
          </button>
        </form>

        {!admin ? (
          <div className="auth-switch">
            {isRegister ? (
              <>
                Already registered? <Link to="/login">Sign in</Link>
              </>
            ) : (
              <>
                New to PakLaw? <Link to="/register">Create an account</Link>
              </>
            )}
          </div>
        ) : (
          <div className="auth-switch">
            <Link to="/login">Return to user sign in</Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default AuthPage;
