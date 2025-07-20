import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import UserRegistrationLogin from "pages/user-registration-login";
import PerformanceAnalyticsDashboard from "pages/performance-analytics-dashboard";
import TranslationHistoryConversations from "pages/translation-history-conversations";
import RealTimeTranslationInterface from "pages/real-time-translation-interface";
import SettingsPersonalization from "pages/settings-personalization";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<RealTimeTranslationInterface />} />
        <Route path="/user-registration-login" element={<UserRegistrationLogin />} />
        <Route path="/performance-analytics-dashboard" element={<PerformanceAnalyticsDashboard />} />
        <Route path="/translation-history-conversations" element={<TranslationHistoryConversations />} />
        <Route path="/real-time-translation-interface" element={<RealTimeTranslationInterface />} />
        <Route path="/settings-personalization" element={<SettingsPersonalization />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;