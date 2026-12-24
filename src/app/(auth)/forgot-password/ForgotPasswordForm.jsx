
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  Mail,
  ShieldCheck,
  Headset,
  LockKeyhole,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import styles from "./ForgotPassword.module.css";

export default function ForgotPasswordForm({ variant = "user" }) {
  const isAdmin = variant === "admin";

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSubmitted(false);

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Frontend UI demonstration only.
    setSubmitted(true);
  };

  const themeClass = isAdmin
    ? styles.adminTheme
    : styles.userTheme;

  const loginPath = isAdmin
    ? "/admin/login"
    : "/login";

  return (
    <main className={`${styles.recoveryPage} ${themeClass}`}>

      <div className={styles.backgroundImage} aria-hidden="true" />
      <div className={styles.backgroundOverlay} aria-hidden="true" />

      <section className={styles.recoveryCard}>

        {/* BRAND HEADER */}

        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            {isAdmin ? (
              <ShieldCheck size={23} strokeWidth={1.8} />
            ) : (
              <Headset size={23} strokeWidth={1.8} />
            )}
          </div>

          <div className={styles.brandText}>
            <span className={styles.brandName}>
              CYRASOFT
            </span>

            <span className={styles.brandCaption}>
              TICKETING PORTAL
            </span>
          </div>
        </div>

        <div className={styles.divider} />

        {!submitted ? (
          <>
            {/* RECOVERY HEADER */}

            <div className={styles.headingSection}>

              <div className={styles.recoveryIcon}>
                <LockKeyhole
                  size={27}
                  strokeWidth={1.7}
                />
              </div>

              <span className={styles.eyebrow}>
                ACCOUNT SECURITY
              </span>

              <h1>Forgot Password?</h1>

              <p>
                Reset your account password to regain
                access to the Cyrasoft ticketing portal.
                Enter the email address associated with
                your account below.
              </p>

            </div>

            {/* RECOVERY FORM */}

            <form
              className={styles.recoveryForm}
              onSubmit={handleSubmit}
              noValidate
            >

              <div className={styles.formGroup}>

                <label htmlFor="recovery-email">
                  Registered Email Address
                </label>

                <div
                  className={`${styles.inputWrapper} ${
                    error ? styles.inputError : ""
                  }`}
                >

                  <Mail
                    size={18}
                    className={styles.inputIcon}
                  />

                  <input
                    id="recovery-email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                      error ? "recovery-email-error" : undefined
                    }
                  />

                </div>

                {error && (
                  <span
                    className={styles.errorMessage}
                    id="recovery-email-error"
                    role="alert"
                  >
                    <AlertCircle size={14} />
                    {error}
                  </span>
                )}

                <span className={styles.fieldHint}>
                  Enter the email address you use to sign in.
                </span>

              </div>

              <button
                type="submit"
                className={styles.submitButton}
              >
                <span>Continue</span>
                <ArrowRight size={17} />
              </button>

            </form>
          </>
        ) : (

          /* SUCCESS STATE */

          <div className={styles.successSection}>

            <div className={styles.successIconWrapper}>
              <CheckCircle2 size={32} />
            </div>

            <span className={styles.eyebrow}>
              REQUEST RECEIVED
            </span>

            <h1>Request Submitted</h1>

            <p>
              Your recovery request has been accepted
              in this interface demonstration.
            </p>

            <div className={styles.emailPreview}>
              <Mail size={17} />
              <span>{email}</span>
            </div>

            <p className={styles.demoNotice}>
              Email delivery and password recovery
              are not connected yet.
            </p>

            <button
              type="button"
              className={styles.submitButton}
              onClick={() => setSubmitted(false)}
            >
              Try Another Email
            </button>

          </div>
        )}

        {/* BOTTOM SECTION */}

        <div className={styles.bottomSection}>

          <Link href={loginPath} className={styles.backLink}>
            <ArrowLeft size={15} />
            Back to {isAdmin ? "Admin Login" : "User Login"}
          </Link>

          <div className={styles.securityNote}>
            <ShieldCheck size={15} />
            <span>Secure account access</span>
          </div>

        </div>

      </section>

      <footer className={styles.recoveryFooter}>
        © 2026 Cyrasoft Pvt. Ltd. All rights reserved.
      </footer>

    </main>
  );
}
