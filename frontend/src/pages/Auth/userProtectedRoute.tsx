import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";
import UserNavigation from "@/components/systems/UserNavigation";

const UserProtectedRoute = () => {
  const { isAuthenticated, role, loading } = useAuthStore();

    if (!isAuthenticated) {
    toast.warning("Please sign in to access this page.");
    return <Navigate to="/auth/signin" replace />;
  }

  if (role !== "user") {
    toast.warning("Access denied. User role required.");
    return <Navigate to="/auth/signin" replace />;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="relative min-h-screen">
      <Outlet></Outlet>
      <UserNavigation />
    </div>
  )
};

export default UserProtectedRoute;
