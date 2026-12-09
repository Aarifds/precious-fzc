import { createContext, useContext, useEffect, useState } from "react";

const CookieConsentContext = createContext(null);

const STORAGE_KEY = "pgt_cookie_consent";

export function CookieConsentProvider({ children }) {
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [cookiePrefs, setCookiePrefs] = useState({
    essential: true,
    preferences: false,
    analytics: false,
  });

  // Check Cookie Consent on Mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setCookieBannerVisible(true);
      } else {
        setCookiePrefs(JSON.parse(saved));
      }
    } catch {
      setCookieBannerVisible(true);
    }
  }, []);

  const handleCookieChoice = (mode) => {
    const nextPrefs =
      mode === "all"
        ? { essential: true, preferences: true, analytics: true }
        : { essential: true, preferences: false, analytics: false };
    setCookiePrefs(nextPrefs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPrefs));
    } catch {}
    setCookieBannerVisible(false);
    setCookieModalOpen(false);
  };

  const saveCustomCookiePrefs = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cookiePrefs));
    } catch {}
    setCookieBannerVisible(false);
    setCookieModalOpen(false);
  };

  const openPreferences = () => setCookieModalOpen(true);

  return (
    <CookieConsentContext.Provider
      value={{
        cookieBannerVisible,
        cookieModalOpen,
        cookiePrefs,
        setCookiePrefs,
        setCookieModalOpen,
        handleCookieChoice,
        saveCustomCookiePrefs,
        openPreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const value = useContext(CookieConsentContext);
  if (!value) {
    throw new Error("useCookieConsent must be used inside CookieConsentProvider");
  }
  return value;
}
