import { ErrorBoundary } from "./components/ErrorBoundary";
import { ThemeProvider } from "./providers/ThemeProvider";
import { AppRoutes } from "./app/AppRoutes";

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AppRoutes />
      </ThemeProvider>
    </ErrorBoundary>
  );
}
