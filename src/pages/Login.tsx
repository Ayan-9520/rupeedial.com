import { useEffect } from "react";
import { CRM_APP_URL } from "../data/partnerPlans";

/** Old /login bookmarks land on the CRM sign-in. The website has no second login. */
const LoginRedirect: React.FC = () => {
  useEffect(() => {
    window.location.replace(`${CRM_APP_URL}/auth`);
  }, []);

  return (
    <p className="px-6 py-16 text-center text-sm text-[#10662A]">Opening RupeeOne login…</p>
  );
};

export default LoginRedirect;
