import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { DocumentationLayout } from "../layouts/DocumentationLayout";

const OverviewPage = lazy(() => import("../pages/OverviewPage").then((module) => ({ default: module.OverviewPage })));
const BrandingPage = lazy(() => import("../pages/BrandingPage").then((module) => ({ default: module.BrandingPage })));
const FoundationsPage = lazy(() => import("../pages/FoundationsPage").then((module) => ({ default: module.FoundationsPage })));
const TokensPage = lazy(() => import("../pages/TokensPage").then((module) => ({ default: module.TokensPage })));
const ComponentOverviewPage = lazy(() => import("../pages/components/ComponentOverviewPage").then((module) => ({ default: module.ComponentOverviewPage })));
const ComponentLibraryPage = lazy(() => import("../pages/components/ComponentLibraryPage").then((module) => ({ default: module.ComponentLibraryPage })));
const PatternsPage = lazy(() => import("../pages/PatternsPage").then((module) => ({ default: module.PatternsPage })));
const PatternsIndexPage = lazy(() => import("../pages/PatternsIndexPage").then((module) => ({ default: module.PatternsIndexPage })));
const GuidelinesPage = lazy(() => import("../pages/GuidelinesPage").then((module) => ({ default: module.GuidelinesPage })));
const DevelopersPage = lazy(() => import("../pages/DevelopersPage").then((module) => ({ default: module.DevelopersPage })));
const TemplatesPage = lazy(() => import("../pages/TemplatesPage").then((module) => ({ default: module.TemplatesPage })));
const TemplatesIndexPage = lazy(() => import("../pages/TemplatesIndexPage").then((module) => ({ default: module.TemplatesIndexPage })));
const MarketingSectionsPage = lazy(() => import("../pages/MarketingSectionsPage").then((module) => ({ default: module.MarketingSectionsPage })));
const SectionsIndexPage = lazy(() => import("../pages/SectionsIndexPage").then((module) => ({ default: module.SectionsIndexPage })));

function RouteLoading() {
  return <div role="status" aria-live="polite" className="mx-auto flex min-h-40 max-w-[1120px] items-center justify-center px-6 text-sm text-foreground-secondary">Loading page…</div>;
}

export function AppRoutes() {
  return <Suspense fallback={<RouteLoading />}>
    <Routes><Route element={<DocumentationLayout />}>
      <Route index element={<OverviewPage />} />
      <Route path="branding" element={<BrandingPage />} />
      <Route path="foundations" element={<FoundationsPage />} />
      <Route path="tokens" element={<TokensPage />} />
      <Route path="components" element={<ComponentOverviewPage />} />
      <Route path="components/:componentId" element={<ComponentLibraryPage />} />
      <Route path="patterns" element={<PatternsIndexPage />} />
      <Route path="patterns/:patternId" element={<PatternsPage />} />
      <Route path="templates" element={<TemplatesIndexPage />} />
      <Route path="templates/:templateId" element={<TemplatesPage />} />
      <Route path="sections" element={<SectionsIndexPage />} />
      <Route path="sections/:sectionId" element={<MarketingSectionsPage />} />
      <Route path="guidelines" element={<GuidelinesPage />} />
      <Route path="developers" element={<DevelopersPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route></Routes>
  </Suspense>;
}
