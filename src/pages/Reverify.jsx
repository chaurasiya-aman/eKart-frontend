import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MailCheck, RefreshCw } from "lucide-react";
import "@/utils/Reverify.css";
import api from "@/api/axios";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { isEmailServiceUnavailable } from "@/utils/emailService";

export default function Reverify() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialEmail = location.state?.email || localStorage.getItem("userEmail") || "";
  const [email, setEmail] = useState(initialEmail);
  const [emailSent, setEmailSent] = useState(false);
  const [alreadyVerified, setAlreadyVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleResend = async () => {
    if (loading || !email.trim()) return;

    try {
      setLoading(true);
      setMessage("");
      setMessageType("");
      setEmailSent(false);
      setAlreadyVerified(false);
      const normalizedEmail = email.trim().toLowerCase();
      const response = await api.post(`/api/v1/user/reVerify`, {
        email: normalizedEmail,
      });

      if (
        !response.data.success ||
        response.data.code !== "EMAIL_VERIFICATION_SENT"
      ) {
        setMessage("We couldn't confirm that the verification email was sent. Please try again.");
        setMessageType("error");
        return;
      }

      localStorage.setItem("userEmail", normalizedEmail);
      setMessage(response.data.message || "Verification email sent successfully.");
      setMessageType("success");
      setEmailSent(true);
    } catch (error) {
      if (error?.response?.data?.code === "EMAIL_ALREADY_VERIFIED") {
        setAlreadyVerified(true);
        setMessage("Your email is already verified.");
        setMessageType("info");
        return;
      }

      if (isEmailServiceUnavailable(error)) {
        navigate("/login", { state: { openDemoLogin: true } });
        return;
      }

      setMessage(getErrorMessage(error, "We couldn't resend the verification email. Check your email address and try again."));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="reverify-page">
      <Card className="reverify-card">
        <CardHeader className="reverify-card-header">
          <div className="reverify-icon-wrap">
            <MailCheck className="reverify-icon" />
          </div>

          <CardTitle className="reverify-title">Re-verify Your Email</CardTitle>

          <CardDescription className="reverify-desc">
            If your verification link expired or wasn't used in time, request
            a fresh link for your registered email address.
          </CardDescription>
        </CardHeader>

        <CardContent className="reverify-card-content">
          <label className="reverify-email-label" htmlFor="reverify-email">
            Registered email address
          </label>
          <input
            id="reverify-email"
            className="reverify-email-input"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setMessage("");
              setMessageType("");
              setEmailSent(false);
              setAlreadyVerified(false);
            }}
            placeholder="you@example.com"
            disabled={loading}
          />
          {message && (
            <div
              className={`reverify-message reverify-message--${messageType}`}
              role={messageType === "error" ? "alert" : "status"}
            >
              {messageType === "success" ? <MailCheck size={16} /> : null}
              {message}
            </div>
          )}
        </CardContent>

        <CardFooter className="reverify-footer">
          <button
            className={`reverify-resend-btn ${loading ? "loading" : ""} ${emailSent ? "sent" : ""}`}
            type="button"
            onClick={handleResend}
            disabled={loading || emailSent || alreadyVerified || !email.trim()}
          >
            <RefreshCw
              className={`reverify-resend-icon ${loading ? "spin" : ""}`}
              size={16}
            />
            {loading
              ? "Sending..."
              : emailSent
                ? "Verification Email Sent"
                : alreadyVerified
                  ? "Email Already Verified"
                  : "Resend Verification Email"}
          </button>

          {alreadyVerified ? (
            <Link to="/login" className="reverify-back-link reverify-login-btn">
              Go to Login
            </Link>
          ) : null}

          {!alreadyVerified ? (
            <Link to="/login" className="reverify-back-link">
              Back to Login
            </Link>
          ) : null}
        </CardFooter>
      </Card>
    </div>
  );
}
