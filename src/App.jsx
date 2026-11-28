import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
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

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col font-sans transition-colors duration-200 bg-[#FAFAF7] text-zinc-900 dark:bg-[#090D0B] dark:text-zinc-100 selection:bg-emerald-200 dark:selection:bg-emerald-900/60 selection:text-emerald-900 dark:selection:text-emerald-200">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/diary" element={<DiaryArchivePage />} />
              <Route path="/diary/:date" element={<DiaryEntryPage />} />
              <Route path="/journey" element={<JourneyPage />} />
              <Route path="/contributions" element={<ContributionsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
