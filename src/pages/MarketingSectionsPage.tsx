import { Navigate, useParams } from "react-router-dom";

export function MarketingSectionsPage() {
  const { sectionId } = useParams();
  return <Navigate to={`/patterns/${sectionId}`} replace />;
}
