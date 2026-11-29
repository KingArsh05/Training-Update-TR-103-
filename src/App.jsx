import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { themeTokens } from "./theme/themeTokens";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Pages
import HomePage from "./pages/HomePage";
import DiaryArchivePage from "./pages/DiaryArchivePage";
import DiaryEntryPage from "./pages/DiaryEntryPage";
import JourneyPage from "./pages/JourneyPage";
import ContributionsPage from "./pages/ContributionsPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

function AppContent() {
  const { resolvedTheme } = useTheme();

  return (
    <div
      data-theme={resolvedTheme}
      className={`
        ${themeTokens}
        min-h-dvh
        flex
        flex-col
        font-sans
        bg-(--canvas)
        text-(color:--foreground)
        selection:bg-(--accent-surface)
        selection:text-(color:--accent)
        scheme-light
        data-[theme=dark]:scheme-dark
        transition-colors
        duration-150
      `}
    >
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/diary" element={<DiaryArchivePage />} />
          <Route path="/diary/:date" element={<DiaryEntryPage />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/contributions" element={<ContributionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
