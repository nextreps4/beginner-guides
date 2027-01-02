import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import {
  getAuth,
  applyActionCode,
  checkActionCode,
  verifyPasswordResetCode,
  confirmPasswordReset
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";

// Read the action parameters, then strip them from the address bar at once so
// the one-time code is not kept in browser history or shared by accident.
// Nothing from the query string is logged, stored or sent anywhere except to
// Firebase Auth itself.
const params = new URLSearchParams(window.location.search);
const mode = params.get("mode") || "";
const actionCode = params.get("oobCode") || "";
const apiKey = params.get("apiKey") || "";
const continueUrlParam = params.get("continueUrl") || "";
const lang = params.get("lang") || "";
params.forEach((_value, key) => params.delete(key));
try {
  window.history.replaceState(null, "", window.location.pathname);
} catch (_error) {
  // The page still works if history replacement is unavailable.
}

const $ = (id) => document.getElementById(id);
const statusPanel = $("status");
const actionPanel = $("action-panel");
const resetForm = $("reset-form");
const resultPanel = $("result-panel");

const MODES = {
  verifyEmail: {
    operation: "VERIFY_EMAIL",
    title: "Verify your email",
    text: "Tap the button below to verify the email address on your NextReps account.",
    button: "Verify email",
    successTitle: "Email verified",
    successText: "Your email address is verified. You can now sign in to NextReps."
  },
  recoverEmail: {
    operation: "RECOVER_EMAIL",
    title: "Restore your email",
    text: "Tap the button below to restore the previous email address on your NextReps account.",
    button: "Restore email",
    successTitle: "Email restored",
    successText: "Your previous email address has been restored. If you did not ask for the original change, reset your password in the app straight away."
  },
  verifyAndChangeEmail: {
    operation: "VERIFY_AND_CHANGE_EMAIL",
    title: "Confirm your new email",
    text: "Tap the button below to confirm this as the new email address on your NextReps account.",
    button: "Confirm new email",
    successTitle: "Email updated",
    successText: "Your email address has been updated. Use the new address the next time you sign in to NextReps."
  },
  resetPassword: {
    operation: "PASSWORD_RESET",
    successTitle: "Password updated",
    successText: "Your password has been changed. Sign in to NextReps with your new password."
  }
};

function safeContinueUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch (_error) {
    return "";
  }
}
const continueUrl = safeContinueUrl(continueUrlParam);

function showOnly(panel) {
  [statusPanel, actionPanel, resetForm, resultPanel].forEach((item) => {
    item.hidden = item !== panel;
  });
}

function showResult({ ok, title, text }) {
  showOnly(resultPanel);
  const icon = $("result-icon");
  icon.textContent = ok ? "✓" : "!";
  icon.classList.toggle("error", !ok);
  $("result-title").textContent = title;
  $("result-text").textContent = text;
  const link = $("continue-link");
  if (ok && continueUrl) {
    link.href = continueUrl;
    link.hidden = false;
  } else {
    link.hidden = true;
    link.removeAttribute("href");
  }
  document.title = title + " | NextReps";
  $("result-title").focus();
}

function errorMessage(error) {
  const code = error && typeof error.code === "string" ? error.code : "";
  switch (code) {
    case "auth/expired-action-code":
      return "This link has expired. Ask NextReps to send a new one, then use the newest email.";
    case "auth/invalid-action-code":
      return "This link is invalid or has already been used. Ask NextReps to send a new one, then use the newest email.";
    case "auth/user-disabled":
      return "This account has been disabled. Contact NextReps support if you need help.";
    case "auth/user-not-found":
      return "We could not find the account for this link. Ask NextReps to send a new one.";
    case "auth/weak-password":
      return "That password is too weak. Choose a longer password and try again.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a few minutes, then open the link from your email again.";
    case "auth/network-request-failed":
      return "We could not reach the sign-in service. Check your connection, then open the link from your email again.";
    default:
      return "This link is invalid, has expired, or has already been used. Ask NextReps to send a new one, then use the newest email.";
  }
}

function showError(error) {
  showResult({
    ok: false,
    title: "This link can't be used",
    text: errorMessage(error)
  });
}

async function init() {
  const config = MODES[mode];
  const looksValid =
    Boolean(config) &&
    actionCode.length >= 10 &&
    actionCode.length <= 2048 &&
    /^[A-Za-z0-9_-]{10,200}$/.test(apiKey);
  if (!looksValid) {
    showError(null);
    return;
  }

  let auth;
  try {
    const app = initializeApp({ apiKey });
    auth = getAuth(app);
    if (/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(lang) && lang.length <= 35) {
      document.documentElement.lang = lang;
      auth.languageCode = lang;
    }
  } catch (_error) {
    showError(null);
    return;
  }

  if (mode === "resetPassword") {
    let email;
    try {
      email = await verifyPasswordResetCode(auth, actionCode);
    } catch (error) {
      showError(error);
      return;
    }
    showOnly(resetForm);
    document.title = "Choose a new password | NextReps";
    $("reset-email").textContent = email || "your account";
    $("reset-title").focus();

    const newPassword = $("new-password");
    const confirmPassword = $("confirm-password");
    const formError = $("form-error");
    const submitButton = $("reset-button");
    const toggle = $("toggle-password");
    toggle.addEventListener("click", () => {
      const showing = newPassword.type === "text";
      newPassword.type = showing ? "password" : "text";
      confirmPassword.type = showing ? "password" : "text";
      toggle.textContent = showing ? "Show" : "Hide";
      toggle.setAttribute("aria-pressed", String(!showing));
    });
    resetForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      formError.hidden = true;
      if (newPassword.value.length < 6) {
        formError.textContent = "Use at least 6 characters.";
        formError.hidden = false;
        newPassword.focus();
        return;
      }
      if (newPassword.value !== confirmPassword.value) {
        formError.textContent = "Those passwords do not match.";
        formError.hidden = false;
        confirmPassword.focus();
        return;
      }
      submitButton.disabled = true;
      submitButton.textContent = "Saving…";
      try {
        await confirmPasswordReset(auth, actionCode, newPassword.value);
        newPassword.value = "";
        confirmPassword.value = "";
        showResult({ ok: true, title: config.successTitle, text: config.successText });
      } catch (error) {
        const code = error && typeof error.code === "string" ? error.code : "";
        if (code === "auth/weak-password") {
          formError.textContent = errorMessage(error);
          formError.hidden = false;
          submitButton.disabled = false;
          submitButton.textContent = "Save new password";
        } else {
          showError(error);
        }
      }
    });
    return;
  }

  // Checking a code does not use it up. The change is only applied after the
  // person taps the button, so mail scanners that pre-open links cannot
  // consume the one-time code.
  let info;
  try {
    info = await checkActionCode(auth, actionCode);
  } catch (error) {
    showError(error);
    return;
  }
  if (info && info.operation && info.operation !== config.operation) {
    showError(null);
    return;
  }

  showOnly(actionPanel);
  document.title = config.title + " | NextReps";
  $("action-title").textContent = config.title;
  $("action-text").textContent = config.text;
  const emailBox = $("action-email");
  const shownEmail =
    info && info.data
      ? mode === "recoverEmail"
        ? info.data.email || info.data.previousEmail || ""
        : info.data.email || ""
      : "";
  if (shownEmail) {
    emailBox.textContent = shownEmail;
    emailBox.hidden = false;
  }
  const button = $("action-button");
  button.textContent = config.button;
  $("action-title").focus();
  button.addEventListener("click", async () => {
    button.disabled = true;
    button.textContent = "Working…";
    try {
      await applyActionCode(auth, actionCode);
      showResult({ ok: true, title: config.successTitle, text: config.successText });
    } catch (error) {
      showError(error);
    }
  });
}

init();
