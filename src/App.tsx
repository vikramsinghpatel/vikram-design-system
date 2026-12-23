import { ThemeProvider } from "./providers/ThemeProvider";
import { AppRoutes } from "./app/AppRoutes";

export default function App() {
  return <ThemeProvider><AppRoutes /></ThemeProvider>;
}
