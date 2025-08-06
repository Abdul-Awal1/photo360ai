export default {
  namePatternCheckChatBot: /^[a-zA-Z ,.'-]+$/i,
  emailPatternCheckChatBot:
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  passwordPatternCheckChatBot:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!*?,!\"#$%&'()*+,\-.\/:;<=>?@[\\\]^_\\{|}~]).{8,}$/,
};
export const APP_NAME = "Reply Master AI Bot";
export const API_VERSION = "v1.0";
export const DASHBOARD_TITLE = "Superadmin Control Panel";
export const CONTACT_EMAIL = "support@replymaster.ai";
