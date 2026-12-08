import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { demoAccounts } from "@/config/demoAccounts";
import "@/utils/DemoLoginPopup.css";

export default function DemoLoginPopup({
  open,
  mode = "email-service",
  onClose,
  onSelectDemo,
}) {
  const dialogRef = useRef(null);
  const isExploreMode = mode === "explore";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="demo-login-popup"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        dialogRef.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dialogRef.current?.close();
        }
      }}
      aria-labelledby="demo-login-title"
      aria-describedby="demo-login-description"
    >
      <div className="demo-login-popup__content">
        <button
          type="button"
          className="demo-login-popup__close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close demo login options"
        >
          <X aria-hidden="true" />
        </button>

        <div className="demo-login-popup__heading">
          <span className="demo-login-popup__eyebrow">eKart Demo Access</span>
          <h2 id="demo-login-title">
            {isExploreMode
              ? "Explore eKart Demo"
              : "Email Service Temporarily Unavailable"}
          </h2>
          <p id="demo-login-description">
            {isExploreMode
              ? "Choose a demo account to fill the sign-in form. You will still need to sign in manually."
              : "Our email service is temporarily unavailable. You can still explore eKart using one of the demo accounts below."}
          </p>
        </div>

        <div className="demo-login-popup__accounts">
          {demoAccounts.map((account) => (
            <section className="demo-login-popup__account" key={account.email}>
              <h3>{account.label}</h3>
              <dl>
                <div>
                  <dt>Email</dt>
                  <dd>{account.email}</dd>
                </div>
                <div>
                  <dt>Password</dt>
                  <dd>{account.password}</dd>
                </div>
              </dl>
              <button
                type="button"
                className="demo-login-popup__select"
                onClick={() => onSelectDemo(account)}
              >
                {account.buttonLabel}
              </button>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}
