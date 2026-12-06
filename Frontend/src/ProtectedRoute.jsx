import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute() {
    const { user, checking } = useAuth();

    if (checking) return <p className="text-center mt-10">Loading...</p>;
    return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;