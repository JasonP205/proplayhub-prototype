import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

const CSRProtectedRoute = () => {
  const { isAuthenticated, role, loading } = useAuthStore();

  if (!isAuthenticated) {
    toast.warning("Please sign in to access this page.");
    return <Navigate to="/auth/signin" replace />;
  }

  if (role !== "csr") {
    toast.warning("Access denied. CSR role required.");
    console.log(isAuthenticated, role);
    return <Navigate to="/auth/signin" replace />;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return <Outlet></Outlet>;
};

export default CSRProtectedRoute;
