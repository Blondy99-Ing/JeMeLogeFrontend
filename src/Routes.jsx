import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PropertyDetails from './pages/property-details';
import Messages from './pages/messages';
import PropertySearch from './pages/property-search';
import UserDashboard from './pages/user-dashboard';
import PropertyManagement from './pages/property-management';
import SavedProperties from './pages/saved-properties';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Messages />} />
        <Route path="/property-details" element={<PropertyDetails />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/property-search" element={<PropertySearch />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/property-management" element={<PropertyManagement />} />
        <Route path="/saved-properties" element={<SavedProperties />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
