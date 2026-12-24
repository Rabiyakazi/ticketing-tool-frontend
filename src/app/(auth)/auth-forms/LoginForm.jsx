
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Headset,
  AlertCircle,
} from "lucide-react";

import styles from "./LoginForm.module.css";

export default function LoginForm({
  variant = "user",
  title,
  subtitle,
  showRegister = false,
}) {
  const router = useRouter();
  const isAdmin = variant === "admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice("");

    if (!validateForm()) {
      return;
    }

    if (isAdmin) {
      setNotice(
        "Access to the administration portal is currently restricted."
      );
      return;
    }

    const clientEmail = "abdulks313@gmail.com";
    const clientPassword = "abdulticket@1701";

    if (email.trim().toLowerCase() !== clientEmail) {
      setErrors({
        email: "Incorrect email address. Please try again.",
      });
      return;
    }

    if (password !== clientPassword) {
      setErrors({
        password: "Incorrect password. Please try again.",
      });
      return;
    }

    try {
      sessionStorage.setItem(
        "cyradesk_client_authenticated",
        "true"
      );

      sessionStorage.setItem(
        "cyradesk_client_user_email",
        email.trim().toLowerCase()
      );
    } catch {
      setNotice(
        "Unable to create a login session. Please enable browser storage."
      );
      return;
    }

    router.push("/client/dashboard");
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors((prev) => ({ ...prev, email: "" }));
    setNotice("");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({ ...prev, password: "" }));
    setNotice("");
  };

  const themeClass = isAdmin
    ? styles.adminTheme
    : styles.userTheme;

  return (
    <main className={`${styles.loginPage} ${themeClass}`}>
      <div className={styles.backgroundImage} aria-hidden="true" />
      <div className={styles.backgroundOverlay} aria-hidden="true" />

      <section className={styles.loginCard}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            {isAdmin ? (
              <ShieldCheck size={23} strokeWidth={1.8} />
            ) : (
              <Headset size={23} strokeWidth={1.8} />
            )}
          </div>

          <div className={styles.brandText}>
            <span className={styles.brandName}>CYRASOFT</span>
            <span className={styles.brandCaption}>
              TICKETING PORTAL
            </span>
          </div>
        </div>

        <div className={styles.headingSection}>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.formGroup}>
            <label htmlFor={`${variant}-email`}>
              Email Address
            </label>

            <div
              className={`${styles.inputWrapper} ${
                errors.email ? styles.inputError : ""
              }`}
            >
              <Mail size={18} className={styles.inputIcon} />

              <input
                id={`${variant}-email`}
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={handleEmailChange}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email
                    ? `${variant}-email-error`
                    : undefined
                }
              />
            </div>

            {errors.email && (
              <span
                className={styles.errorMessage}
                id={`${variant}-email-error`}
                role="alert"
              >
                <AlertCircle size={13} />
                {errors.email}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor={`${variant}-password`}>
              Password
            </label>

            <div
              className={`${styles.inputWrapper} ${
                errors.password ? styles.inputError : ""
              }`}
            >
              <LockKeyhole
                size={18}
                className={styles.inputIcon}
              />

              <input
                id={`${variant}-password`}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={handlePasswordChange}
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password
                    ? `${variant}-password-error`
                    : undefined
                }
              />

              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {errors.password && (
              <span
                className={styles.errorMessage}
                id={`${variant}-password-error`}
                role="alert"
              >
                <AlertCircle size={13} />
                {errors.password}
              </span>
            )}
          </div>

          <div className={styles.formOptions}>
            <label className={styles.rememberLabel}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
              />
              <span>Remember Me</span>
            </label>

            <Link
              href={`/forgot-password?role=${variant}`}
              className={styles.forgotLink}
            >
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className={styles.loginButton}>
            <span>Sign In</span>
            <span className={styles.buttonArrow}>→</span>
          </button>

          {notice && (
            <div className={styles.noticeMessage} role="status">
              <AlertCircle size={15} />
              <span>{notice}</span>
            </div>
          )}
        </form>

        {showRegister && (
          <div className={styles.registerSection}>
            New to Cyrasoft?
            <Link href="/register"> Register Now</Link>
          </div>
        )}

        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={15} />
          Back to Home
        </Link>
      </section>

      <footer className={styles.loginFooter}>
        © 2026 Cyrasoft Pvt. Ltd. All rights reserved.
      </footer>
    </main>
  );
}
