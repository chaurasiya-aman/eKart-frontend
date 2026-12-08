export const isEmailServiceUnavailable = (error) =>
  error?.response?.data?.code === "EMAIL_SERVICE_UNAVAILABLE";

export const isEmailWorkflowError = (error) =>
  [
    "EMAIL_SERVICE_UNAVAILABLE",
    "EMAIL_SEND_FAILED",
    "OTP_SEND_FAILED",
  ].includes(error?.response?.data?.code);
