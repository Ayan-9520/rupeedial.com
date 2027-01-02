// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
import ChatBot from "./components/ChatBot";
import LoanMISDashboard from "./components/LoanMISDashboard";
import Newsletter from "./components/Newsletter";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Msme from "./pages/MsmeLoan";
import Mudra from "./pages/MudraLoan";
import HomeLoan from "./pages/HomeLoan";
import Lap from "./pages/LapLoan";

import Personal from "./pages/Personal";
import CreditCards from "./pages/CreditCards";
import AutoLoan from "./pages/AutoLoan";
import MachineryLoan from "./pages/machineryLoan";
import EducationLoan from "./pages/EducationLoan";
import Expert from "./pages/Expert";
import Eligibility from "./pages/CheckEligibility";
import LearnEarn from "./pages/LearnEarn";
import Insurance from "./pages/Insurance";
import Career from "./pages/Career";
import Contact from "./pages/Contact";
import Community from "./pages/Community";
import BNPLPartnersPage from "./pages/BNPLPartnersPage";
import BnplEligibility from "./pages/BnplEligibility";
import PartnerLogin from "./pages/PartnerLogin";
import Login from "./pages/Login";
import LeadBoard from "./pages/LeadBoard";
import Pricing from "./pages/Pricing";
import PlanDetail from "./pages/PlanDetail";
import PartnerDemo from "./pages/PartnerDemo";
import DigitalPartner from "./pages/DigitalPartner";
import PartnerBenefits from "./pages/PartnerBenefits";
import AgencyEnterprise from "./pages/AgencyEnterprise";
import PartnerPublicProfile from "./pages/PartnerPublicProfile";
import PrivacyPolicy from "./pages/privacy-policy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundPolicy from "./pages/RefundPolicy";
import LeadForm from "./pages/LeadForm";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/layout/ScrollToTop";
import LoanProductPage from "./components/loans/LoanProductPage";
import { loanProductRoutes } from "./data/loanProductPages";
import { isProHost } from "./lib/partnerUrl";
import ContestsPage from "./pages/Contests";
import {
  ContestAnnouncementStrip,
  ContestFeedProvider,
  ContestFloatingTrophy,
  ContestPopup,
  useContestFeed,
} from "./components/contest/ContestPromo";

// BLOG PAGES

import BlogProduct from "./pages/blog/BlogProduct";
import BlogPost from "./pages/blog/BlogPost";
function MarketingLayout() {
  return (
    <ContestFeedProvider>
      <MarketingChrome />
    </ContestFeedProvider>
  );
}

function MarketingChrome() {
  const feed = useContestFeed();
  const stripOn = feed.published > 0;
  return (
    <div className={`min-h-screen bg-white flex flex-col ${stripOn ? "contest-strip-on" : ""}`}>
      <ContestAnnouncementStrip feed={feed} />
      <Header stripOffset={stripOn} />
      <ScrollToTop />
      <div className="flex-1 pt-[var(--header-h)]">
        <Outlet />
      </div>
      <ContestPopup feed={feed} />
      <ContestFloatingTrophy feed={feed} />
      <ChatBot />
      <div className="mt-8">
        <Newsletter />
      </div>
      <Footer contestsVisible={stripOn} />
    </div>
  );
}


const App: React.FC = () => {
  if (isProHost()) {
    return (
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Expert />} />
          <Route path="/:slug" element={<PartnerPublicProfile />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/p/:slug" element={<PartnerPublicProfile />} />
        <Route element={<MarketingLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/msme-loan" element={<Msme />} />
            <Route path="/mudra-loan" element={<Mudra />} />
            <Route path="/home-loan" element={<HomeLoan />} />
            <Route path="/lap-loan" element={<Lap />} />
           
            <Route path="/personal-loan" element={<Personal />} />
            <Route path="/credit-cards" element={<CreditCards />} />
            <Route path="/credit-card/:slug" element={<Navigate to="/credit-cards" replace />} />
            <Route path="/auto-loan" element={<AutoLoan />} />
            <Route path="/machinery-loan" element={<MachineryLoan />} />
            {loanProductRoutes.map(({ path, config }) => (
              <Route
                key={path}
                path={path}
                element={<LoanProductPage config={config} />}
              />
            ))}
             <Route path="/education-loan" element={<EducationLoan />} />
             <Route path="/expert" element={<Expert />} />
               <Route path="/check-eligibility" element={<Eligibility />} />
               <Route path="/learn&earn" element={<LearnEarn />} />
               <Route path="/learn&Earn" element={<Navigate to="/learn&earn" replace />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/community" element={<Community />} />
            <Route path="/partner-login" element={<PartnerLogin />} />
            <Route path="/become-partner" element={<PartnerLogin />} />
            <Route path="/contests" element={<ContestsPage />} />
            <Route path="/contests/:slug" element={<ContestsPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/leadboard" element={<LeadBoard />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/pricing/:planId" element={<PlanDetail />} />
            <Route path="/partners" element={<PartnerBenefits />} />
            <Route path="/partners/demo" element={<PartnerDemo />} />
            <Route path="/partners/digital" element={<DigitalPartner />} />
            <Route path="/partners/agency" element={<AgencyEnterprise />} />
            <Route path="/demo" element={<Navigate to="/partners/demo" replace />} />
           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
           <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/lead-form" element={<LeadForm />} />
    <Route path="/bnpl-partners" element={<BNPLPartnersPage />} />
    <Route path="/bnpl-eligibility" element={<BnplEligibility />} />
{/* ================= BLOG ROUTES ================= */}

{/* BLOG ROUTES */}
<Route path="/blog/post/:slug" element={<BlogPost />} />

<Route path="/blog/:product/:category" element={<BlogProduct />} />
<Route path="/blog/:product" element={<BlogProduct />} />

<Route path="/blog" element={<Navigate to="/blog/auto-loan" replace />} />


<Route path="/mis" element={<LoanMISDashboard />} />
            <Route path="/check-loan-eligibility" element={<Navigate to="/check-eligibility" replace />} />
            <Route path="/lap" element={<Navigate to="/lap-loan" replace />} />
            <Route path="/car-loan" element={<Navigate to="/auto-loan" replace />} />
            <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
