import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { DocumentationLayout } from "../layouts/DocumentationLayout";

const OverviewPage = lazy(() => import("../pages/OverviewPage").then((module) => ({ default: module.OverviewPage })));
const BrandingPage = lazy(() => import("../pages/BrandingPage").then((module) => ({ default: module.BrandingPage })));
const FoundationsPage = lazy(() => import("../pages/FoundationsPage").then((module) => ({ default: module.FoundationsPage })));
const TokensPage = lazy(() => import("../pages/TokensPage").then((module) => ({ default: module.TokensPage })));
const ComponentOverviewPage = lazy(() => import("../pages/components/ComponentOverviewPage").then((module) => ({ default: module.ComponentOverviewPage })));
const ComponentLibraryPage = lazy(() => import("../pages/components/ComponentLibraryPage").then((module) => ({ default: module.ComponentLibraryPage })));
const GuidelinesPage = lazy(() => import("../pages/GuidelinesPage").then((module) => ({ default: module.GuidelinesPage })));
const DevelopersPage = lazy(() => import("../pages/DevelopersPage").then((module) => ({ default: module.DevelopersPage })));
const TemplatesPage = lazy(() => import("../pages/TemplatesPage").then((module) => ({ default: module.TemplatesPage })));
const TemplatesIndexPage = lazy(() => import("../pages/TemplatesIndexPage").then((module) => ({ default: module.TemplatesIndexPage })));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage").then((module) => ({ default: module.NotFoundPage })));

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
      <Route path="patterns/*" element={<Navigate to="/templates" replace />} />
      <Route path="templates" element={<TemplatesIndexPage />} />
      <Route path="templates/:templateId" element={<TemplatesPage />} />
      <Route path="sections/*" element={<Navigate to="/templates" replace />} />
      <Route path="guidelines" element={<GuidelinesPage />} />
      <Route path="developers" element={<DevelopersPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route></Routes>
  </Suspense>;
}
