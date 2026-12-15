import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MainSections from "./components/MainSections";
import ServicesPage from "./components/ServicesPage";
import NewsPage from "./components/NewsPage";
import NewsDetailPage from "./components/NewsDetailPage";
import PartnerPage from "./components/PartnerPage";
import AboutUsPage from "./components/AboutUsPage";
import ContactUsPage from "./components/ContactUsPage";
import PrivacyPolicyPage from "./components/PrivacyPolicyPage";
import TermsOfServicePage from "./components/TermsOfServicePage";
import AdminLoginPage from "./components/AdminLoginPage";
import AdminDashboard from "./components/AdminDashboard";
import AbcHomeyDetails from "./components/AbcHomeyDetails";
import CookieConsentBanner from "./components/CookieConsentBanner";
import Footer from "./components/Footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [previousPage, setPreviousPage] = useState("home");
  const [selectedNews, setSelectedNews] = useState(null);
  const [adminUser, setAdminUser] = useState("Admin");

  // เข้าหน้าแอดมินเมื่อ URL ลงท้ายด้วย #admin (ไม่มีปุ่มบนหน้าเว็บ)
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#admin") {
        setCurrentPage("admin-login");
        window.history.replaceState(null, "", window.location.pathname);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  // เลื่อนกลับขึ้นบนสุดเสมอหลังเปลี่ยนหน้าหรือเปิดข่าวใหม่
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [currentPage, selectedNews]);

  const navItems = [
    { label: "หน้าแรก", href: "#top", id: "home" },
    { label: "บริการ", href: "#services", id: "services" },
    { label: "ข่าวสาร", href: "#news", id: "news" },
    { label: "พันธมิตร", href: "#partner", id: "partner" },
    { label: "เกี่ยวกับเรา", href: "#about", id: "about" },
    { label: "ติดต่อเรา", href: "#contact", id: "contact" },
  ];

  const handleOpenAbcHomeyDetails = () => {
    setPreviousPage(currentPage);
    setCurrentPage("abc-homey-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenNewsDetail = (articleItem) => {
    setPreviousPage(currentPage);
    setSelectedNews(articleItem);
    setCurrentPage("news-detail");
  };

  const handleBackFromDetails = () => {
    setCurrentPage(previousPage || "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoginSuccess = ({ username }) => {
    if (username && username.trim()) {
      setAdminUser(username.trim());
    }
    setCurrentPage("admin-dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ออกจากระบบแล้วกลับหน้าแรกของบริษัท
  const handleLogout = () => {
    setCurrentPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackHome = () => {
    setCurrentPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigate = (e, href, id) => {
    if (e && e.preventDefault) e.preventDefault();

    if (id === "admin-login" || href === "#admin-login") {
      setCurrentPage("admin-login");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "contact" || href === "#contact") {
      setCurrentPage("contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "services" || href === "#services") {
      setCurrentPage("services");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "news" || href === "#news") {
      setCurrentPage("news");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "partner" || href === "#partner") {
      setCurrentPage("partner");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "about" || href === "#about") {
      setCurrentPage("about");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "privacy" || href === "#privacy") {
      setCurrentPage("privacy");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "terms" || href === "#terms") {
      setCurrentPage("terms");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "home" || href === "#top") {
      setCurrentPage("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!href) return;

    if (currentPage !== "home") {
      setCurrentPage("home");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (currentPage === "admin-login") {
    return (
      <div data-no-translate="true">
        <AdminLoginPage
          onBackHome={handleBackHome}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    );
  }

  if (currentPage === "admin-dashboard") {
    return (
      <div data-no-translate="true">
        <AdminDashboard adminUser={adminUser} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div
      id="top"
      className="bg-white font-sans text-neutral-800 antialiased selection:bg-[#8e1b24] selection:text-white flex flex-col min-h-screen"
    >
      {currentPage !== "abc-homey-detail" && (
        <Navbar
          navItems={navItems}
          activePage={currentPage === "news-detail" ? "news" : currentPage}
          onNavigate={handleNavigate}
        />
      )}

      <div className="flex-grow">
        {currentPage === "home" && (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <MainSections
              onNavigate={handleNavigate}
              onOpenDetails={handleOpenAbcHomeyDetails}
              onOpenNewsDetail={handleOpenNewsDetail}
            />
          </>
        )}

        {currentPage === "services" && (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenDetails={handleOpenAbcHomeyDetails}
          />
        )}

        {currentPage === "abc-homey-detail" && (
          <AbcHomeyDetails
            onBack={handleBackFromDetails}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === "news" && (
          <NewsPage onOpenNewsDetail={handleOpenNewsDetail} />
        )}

        {currentPage === "news-detail" && (
          <NewsDetailPage
            article={selectedNews}
            onBack={handleBackFromDetails}
            onSelectArticle={(item) => {
              setSelectedNews(item);
            }}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === "partner" && (
          <PartnerPage onNavigate={handleNavigate} />
        )}

        {currentPage === "about" && <AboutUsPage />}

        {currentPage === "contact" && <ContactUsPage />}

        {currentPage === "privacy" && <PrivacyPolicyPage />}

        {currentPage === "terms" && <TermsOfServicePage />}
      </div>

      <CookieConsentBanner
        activePage={currentPage}
        onNavigate={handleNavigate}
      />

      <Footer
        activePage={currentPage === "news-detail" ? "news" : currentPage}
        onNavigate={handleNavigate}
      />
    </div>
  );
}