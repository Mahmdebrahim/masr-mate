import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useAuthStore } from "../shared/store/authStore";

// Layouts
import MainLayout from "../layouts/MainLayout";
import CompanionLayout from "../layouts/CompanionLayout";
import AdminLayout from "../layouts/AdminLayout";

// Common Pages
import PageNotFound from "../features/common/PageNotFound";
import Unauthorized from "../features/common/Unauthorized";
import Error500 from "../features/common/Error500";

// Main Pages
import HomePage from "../features/home/Home";
import CompanionsPage from "../features/companions/CompanionsPage";
import Contact from "../features/tripPlanner/Contactus/Contact";
import AboutPage from "../features/about us/AboutPage";

// Admin Pages
import UsersPage from "../features/admin/pages/UsersPage";
import AdminCompanionsPage from "../features/admin/pages/CompanionsPage";
import TourGuidesPage from "../features/admin/pages/TourGuidesPage";
import TouristsPage from "../features/admin/pages/TouristsPage";
import AdminDashboard from "../features/admin/pages/Dashboard";

// Auth Pages
import Login from "../features/auth/Login/Login";
import Register from "../features/auth/Register/Register";
import ResetPassword from "../features/auth/Reset/ResetPassword";
import ConfirmPass from "../features/auth/Reset/ConfirmPass";
import Confirmed from "../features/auth/Reset/Confirmed";
import VerifyCode from "../features/auth/Reset/VerifyCode";

// Ai Pages
import AI1 from "../features/tripPlanner/AIfeature1/AI1";
import AI2 from "../features/tripPlanner/AIfeature2/AI2";

// Profiles
import Profile from "../features/companionDashboard/Profile/Profile";
import ProfilePage from "../features/profiles/pages/ProfilePage";
import CompanionProfilePage from "../features/companions/companionProfile/pages/CompanionProfilePage";

// Payment
import Payment from "../features/payment/Payment/Payment";
import ConfirmedPayment from "../features/payment/ConfirmedPayment/ConfirmedPayment";

// Protected Route
function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, role } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }
  if (allowedRoles && !allowedRoles.includes(role?.toLowerCase())) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

function PublicRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  if (isAuthenticated()) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppRouter() {
  const { isAuthenticated, role } = useAuthStore();
  return (
    <BrowserRouter>
      <Routes>
        {/* ====================== AUTH ====================== */}
        <Route
          path="/auth/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/auth/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path="/auth/reset"
          element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          }
        />
        <Route
          path="/auth/verify"
          element={
            <PublicRoute>
              <VerifyCode />
            </PublicRoute>
          }
        />
        <Route
          path="/auth/confirm"
          element={
            <PublicRoute>
              <ConfirmPass />
            </PublicRoute>
          }
        />
        <Route path="/auth/confirmed" element={<Confirmed />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* ======== MAIN LAYOUT (Home, Companions, etc.)======= */}
        <Route path="/" element={<MainLayout />} errorElement={<Error500 />}>
          <Route index element={<HomePage />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="about" element={<AboutPage />} />

          <Route path="companions" element={<CompanionsPage />} />

          <Route
            path="profile"
            element={
              role === "Tourist" ? (
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              ) : (
                <Profile />
              )
            }
          />

          <Route path="companions/:id" element={<CompanionProfilePage />} />
          <Route path="trip-planner">
            <Route index element={<AI1 />} />
            <Route path="review" element={<AI2 />} />
          </Route>

          <Route
            path="payment/checkout/:bookingId"
            element={<Payment />}
            errorElement={<Error500 />}
          ></Route>
          <Route
            path="CofirmedPayment"
            element={<ConfirmedPayment />}
            errorElement={<Error500 />}
          ></Route>
        </Route>

        {/* =================== ADMIN DASHBOARD ===================*/}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="companions" element={<AdminCompanionsPage />} />
          <Route path="tour-guides" element={<TourGuidesPage />} />
          <Route path="tourists" element={<TouristsPage />} />
        </Route>

        {/* ====================== 404 ====================== */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
