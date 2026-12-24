
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserPlus,
  Mail,
  Phone,
  Building2,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import styles from "./RegisterForm.module.css";

const initialForm = {
  name: "",
  email: "",
  mobile: "",
  department: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setNotice("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (
      form.mobile.trim() &&
      !/^[+]?[0-9\s()-]{10,15}$/.test(form.mobile)
    ) {
      newErrors.mobile = "Please enter a valid mobile number.";
    }

    if (!form.password) {
      newErrors.password = "Please create a password.";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      setNotice("");
      return;
    }

    setNotice(
      "Your details are valid. Account creation will be enabled when the backend is connected."
    );
  };

  return (
    <main className={styles.registerPage}>
      <div className={styles.backgroundImage} aria-hidden="true" />
      <div className={styles.backgroundOverlay} aria-hidden="true" />

      <div className={styles.pageContent}>
        <div className={styles.registerCard}>
          <div className={styles.topBar}>
            <Link href="/" className={styles.backLink}>
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            <span className={styles.secureTag}>
              <ShieldCheck size={14} />
              SECURE REGISTRATION
            </span>
          </div>

          <div className={styles.heading}>
            <div className={styles.logoIcon}>
              <UserPlus size={25} strokeWidth={1.8} />
            </div>

            <p className={styles.eyebrow}>CYRADESK USER PORTAL</p>

            <h1>Create Your Account</h1>

            <p className={styles.subtitle}>
              Join your organization's support portal. Create your
              account to raise and track IT support requests.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.sectionHeading}>
              <div className={styles.sectionIcon}>
                <UserPlus size={17} />
              </div>

              <div>
                <h2>Personal Details</h2>
                <p>Enter your basic information</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="name">
                  Full Name <span className={styles.required}>*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Enter your full name"
                  autoComplete="name"
                />

                {errors.name && (
                  <span className={styles.error}>{errors.name}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">
                  Email Address <span className={styles.required}>*</span>
                </label>

                <div className={styles.inputWithIcon}>
                  <Mail size={17} />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="name@company.com"
                    autoComplete="email"
                  />
                </div>

                {errors.email && (
                  <span className={styles.error}>{errors.email}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="mobile">
                  Mobile Number <span className={styles.optional}>Optional</span>
                </label>

                <div className={styles.inputWithIcon}>
                  <Phone size={17} />

                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    value={form.mobile}
                    onChange={updateField}
                    placeholder="Enter mobile number"
                    autoComplete="tel"
                  />
                </div>

                {errors.mobile && (
                  <span className={styles.error}>{errors.mobile}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="department">
                  Department <span className={styles.optional}>Optional</span>
                </label>

                <div className={styles.inputWithIcon}>
                  <Building2 size={17} />

                  <input
                    id="department"
                    name="department"
                    type="text"
                    value={form.department}
                    onChange={updateField}
                    placeholder="e.g. Human Resources"
                  />
                </div>
              </div>
            </div>

            <div className={styles.sectionDivider} />

            <div className={styles.sectionHeading}>
              <div className={styles.sectionIcon}>
                <LockKeyhole size={17} />
              </div>

              <div>
                <h2>Login Credentials</h2>
                <p>Create a secure password for your account</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="password">
                  Password <span className={styles.required}>*</span>
                </label>

                <div className={styles.passwordWrapper}>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={updateField}
                    placeholder="Create a password"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <span className={styles.fieldHint}>
                  Use at least 8 characters.
                </span>

                {errors.password && (
                  <span className={styles.error}>{errors.password}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword">
                  Confirm Password <span className={styles.required}>*</span>
                </label>

                <div className={styles.passwordWrapper}>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={form.confirmPassword}
                    onChange={updateField}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() =>
                      setShowConfirmPassword((value) => !value)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <span className={styles.error}>
                    {errors.confirmPassword}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.roleNote}>
              <ShieldCheck size={18} />
              <p>
                Your account will receive standard Employee / Requester
                access. Additional permissions are managed by your
                organization's administrator.
              </p>
            </div>

            {notice && (
              <div className={styles.successMessage}>
                <CheckCircle2 size={18} />
                <span>{notice}</span>
              </div>
            )}

            <button type="submit" className={styles.submitButton}>
              Create Account
              <UserPlus size={17} />
            </button>
          </form>

          <div className={styles.signInText}>
            Already have an account?{" "}
            <Link href="/login">Sign in</Link>
          </div>
        </div>

        <footer className={styles.footer}>
          © 2026 Cyrasoft Pvt. Ltd. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
