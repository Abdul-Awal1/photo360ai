export default {
  namePatternCheckChatBot: /^[a-zA-Z ,.'-]+$/,
  emailPatternCheckChatBot: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  passwordPatternCheckChatBot:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[A-Za-z\d\W_]{6,}$/,

  // passwordPatternCheckChatBot: /^.{6,}$/,
};
export const APP_NAME = "Reply Master AI Bot";
export const API_VERSION = "v1.0";
export const DASHBOARD_TITLE = "Superadmin Control Panel";
export const CONTACT_EMAIL = "support@replymaster.ai";
