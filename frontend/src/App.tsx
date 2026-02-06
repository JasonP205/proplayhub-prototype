import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { useDarkMode } from "./hooks/useDarkMode";
import AuthApp from "./components/auth/AuthApp";
import Splash from "./pages/Splash";
import UserHomePage from "./pages/users/UserHomePage";
import CsrHomePage from "./pages/csr/csrHomePage";
import UserProtectedRoute from "./pages/Auth/userProtectedRoute";
import CSRProtectedRoute from "./pages/Auth/csrProtectedRoute";
import UserProfile from "./pages/users/UserProfile";
import UserHistoryPage from "./pages/users/UserHistoryPage";
import UserStorePage from "./pages/users/UserStorePage";
import UserSupportPage from "./pages/users/UserSupportPage";
import { useEffect, useState } from "react";
import { useAuthStore } from "./store/useAuthStore";
import { ToastProvider, PLToaster } from "@/lib/pl-toast";

function App() {
  const { isAuthenticated, role } = useAuthStore();
  useDarkMode(); // Initialize dark mode
  const isMobile = () => window.innerWidth <= 768;
  const [mobile, setMobile] = useState(isMobile());
  useEffect(() => {
    const handleResize = () => setMobile(isMobile());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!mobile) {
    return (
      <div className="h-screen flex items-center justify-center text-center">
        <div className="max-w-md px-4 bg-white dark:bg-slate-800 py-8 rounded-lg shadow-lg">
          <h1 className="text-xl font-bold">Ứng dụng chỉ hỗ trợ Mobile 📱</h1>
          <p className="mt-2">
            Vui lòng mở trên điện thoại hoặc bật chế độ giả lập mobile
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster richColors position="top-right" closeButton />
      <ToastProvider>
        <PLToaster />
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  role === "csr" ? (
                    <Navigate to="/csr/home" replace />
                  ) : (
                    <Navigate to="/user/home" replace />
                  )
                ) : (
                  <Splash />
                )
              }
            />
            <Route path="/auth/*" element={<AuthApp />} />
            {/* Private */}
            <Route element={<UserProtectedRoute />}>
              <Route path="/user/home" element={<UserHomePage />} />
              <Route path="/user/support" element={<UserSupportPage />} />
              <Route path="/user/store" element={<UserStorePage />} />
              <Route path="/user/history" element={<UserHistoryPage />} />
              <Route path="/user/profile" element={<UserProfile />} />
            </Route>
            <Route element={<CSRProtectedRoute />}>
              <Route path="/csr/home" element={<CsrHomePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </>
  );
}

export default App;
