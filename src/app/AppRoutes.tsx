import { Navigate, Route, Routes } from "react-router-dom";
import { DocumentationLayout } from "../layouts/DocumentationLayout";
import { OverviewPage } from "../pages/OverviewPage";
import { BrandingPage } from "../pages/BrandingPage";
import { FoundationsPage } from "../pages/FoundationsPage";
import { TokensPage } from "../pages/TokensPage";
import { ComponentLibraryPage } from "../pages/components/ComponentLibraryPage";
import { PatternsPage } from "../pages/PatternsPage";
import { GuidelinesPage } from "../pages/GuidelinesPage";
import { DevelopersPage } from "../pages/DevelopersPage";
import { TemplatesPage } from "../pages/TemplatesPage";

export function AppRoutes() {
  return <Routes><Route element={<DocumentationLayout />}>
    <Route index element={<OverviewPage />} />
    <Route path="branding" element={<BrandingPage />} />
    <Route path="foundations" element={<FoundationsPage />} />
    <Route path="tokens" element={<TokensPage />} />
    <Route path="components" element={<Navigate to="/components/button" replace />} />
    <Route path="components/:componentId" element={<ComponentLibraryPage />} />
    <Route path="patterns" element={<Navigate to="/patterns/searchable-directory" replace />} />
    <Route path="patterns/:patternId" element={<PatternsPage />} />
    <Route path="templates" element={<Navigate to="/templates/admin-dashboard" replace />} />
    <Route path="templates/:templateId" element={<TemplatesPage />} />
    <Route path="guidelines" element={<GuidelinesPage />} />
    <Route path="developers" element={<DevelopersPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>;
}
