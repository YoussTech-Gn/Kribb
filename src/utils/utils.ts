import { Href, router } from "expo-router";

export const navigateAfterAuth = ({ decorateUrl, session }: any) => {
  if (session?.currentTask) return;
  router.push(decorateUrl("/") as Href);
};

export const errorSignInHandler = (errorSignIn: any, setError: any) => {
  switch (errorSignIn.code) {
    case "form_param_format_invalid":
      setError("email", {
        type: "custom",
        message: "Invalid Email format",
      });
      break;
    case "form_param_not_set":
      setError("password", {
        type: "custom",
        message: "Password is required",
      });
      break;
    case "form_password_not_set":
      setError("password", {
        type: "custom",
        message: "Password is required",
      });
      break;
    case "form_password_too_weak":
      setError("password", {
        type: "custom",
        message: errorSignIn.message,
      });
      break;
    case "form_identifier_not_found":
      setError("email", {
        type: "custom",
        message: "Account not found try sign up",
      });
      break;
    default:
      setError("email", { type: "custom", message: errorSignIn.message });
      setError("password", { type: "custom", message: errorSignIn.message });
      break;
  }
};
export const errorSignUPHandler = (errorSignUp: any, setError: any) => {
  switch (errorSignUp.code) {
    case "form_param_format_invalid":
      setError("email", {
        type: "custom",
        message: "Invalid Email format",
      });
      break;
    case "form_password_too_weak":
      setError("password", {
        type: "custom",
        message: errorSignUp.message,
      });
      break;
    case "form_identifier_exists":
      setError("email", {
        type: "custom",
        message: "This email is already in use",
      });
      break;
    case "form_password_pwned":
      setError("password", {
        type: "custom",
        message: "This password has been compromised, please use another one",
      });
      break;
    default:
      setError("email", { type: "custom", message: errorSignUp.message });
      setError("password", { type: "custom", message: errorSignUp.message });
      break;
  }
};

/**
 * دالة تنسيق العملة المعتمدة عالمياً
 * @param value المبلغ العددي
 * @param currency رمز العملة (مثلاً 'XOF' لـ F CFA أو 'INR' للروبية أو 'USD')
 * @param locale الإعداد المحلي (مثلاً 'fr-SN' للسنغال أو 'en-US')
 */
export const formatPrice = (
  value: number,
  currency: string = "XOF",
  locale: string = "fr-SN",
): string => {
  if (isNaN(value)) return "0";

  // استخدام المحرك القياسي للجافاسكريبت للتنسيق المالي المدمج
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
    notation: "compact", // يحول 1,000,000 تلقائياً إلى 1M أو 1 Mn حسب الدولة
    maximumFractionDigits: 1,
  }).format(value);
};
