import { assets } from "../../assets/assets.js";
import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LogIn,
  LogInIcon,
  LogOut,
  Menu,
  UserCircleIcon,
  X,
} from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { useAuthStore } from "../../shared/store/authStore.js";
import { useFetch } from "../../hooks/useCustomQuery.js";

import { useProfile } from "../../features/profiles/hooks/useProfile";

export default function Navbar() {
  const { user, isAuthenticated, logout, role } = useAuthStore();

  const isTourist = role == "Tourist";
  const isAdmin = role == "Admin";

  let endpoint = "";
  if (role === "Companion") {
    endpoint = "/api/Profile/GetProfileCompanion";
  } else if (role === "Guide") {
    endpoint = "/api/Profile/GetProfileTour-guide";
  }

  const touristData = useProfile(isTourist);
  const ComanionOrGuideData = useFetch(["profile", role], endpoint);

  const activeQuery = isTourist ? touristData : ComanionOrGuideData;

  const { data, isLoading, isError, error } = activeQuery;

  // activeProfile = isTourist ? :

  const imageUrl = data?.imageUrl;
  const userName = data?.fullName || "User";

  console.log(data);

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // stop scrolling
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Companions", path: "/companions" },
    { name: "Trip Planner", path: "/trip-planner" },
    { name: "About", path: "/about" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <>
      {/* Navbar Container */}
      <nav className="sticky top-0 z-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 z-50"
          >
            <img
              src={assets.logo1}
              alt="Masr Mate Logo"
              className="w-12 h-12"
            />
            <span className="text-xl lg:text-2xl font-bold tracking-tight hidden md:block text-[#003366]">
              Masr Mate
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center border border-[#003366] rounded-full px-2 py-1.5 gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 xl:px-6 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ease-in-out whitespace-nowrap border ${
                    isActive
                      ? "bg-gray-50 border-[#003366] text-[#003366] shadow-sm"
                      : "bg-transparent border-transparent text-gray-600 hover:text-[#003366] hover:bg-gray-50"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="hidden lg:flex items-center gap-5">
            {isAuthenticated() ? (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={LogOut}
                  className="rounded-full whitespace-nowrap"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
                {isAdmin ? (
                  <Link className="text-[#003366] font-bold" to={"/admin"}>
                    Dashboard
                  </Link>
                ) : (
                  <Link to="/profile">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt="User"
                        className="w-10 h-10 rounded-full object-cover border border-gray-200"
                      />
                    ) : (
                      <UserCircleIcon className="w-10 h-10 text-gray-400" />
                    )}
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link to="/auth/login">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="rounded-full px-4 xl:px-8 whitespace-nowrap"
                    icon={LogInIcon}
                  >
                    Login
                  </Button>
                </Link>
                <Link to="/auth/register">
                  <Button
                    variant="primary"
                    size="sm"
                    className="rounded-full px-4 xl:px-8 whitespace-nowrap"
                  >
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#003366] transition-colors z-50 relative"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* 2. Sidebar Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-[320px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <img src={assets.logo1} alt="Logo" className="w-8 h-8" />
            <span className="font-bold text-lg text-[#003366]">Masr Mate</span>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 text-gray-500 hover:text-red-500 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Sidebar Links */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2 custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#003366] text-white shadow-md shadow-blue-900/20"
                    : "text-gray-600 hover:bg-gray-50 hover:text-[#003366]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Sidebar Footer (Auth Buttons) */}
        <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-3">
          {isAuthenticated() ? (
            <>
              <Link to={"/profile"}>
                <div className="flex items-center gap-3 mb-4 px-2">
                  {user?.image ? (
                    <img
                      src={user.image}
                      alt="User"
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                  ) : (
                    <UserCircleIcon className="w-12 h-12 text-gray-400" />
                  )}
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-sm font-bold text-gray-800 truncate">
                      {user?.fullName}
                    </span>
                    <span className="text-xs text-gray-500">My Account</span>
                  </div>
                </div>
              </Link>
              <Button
                variant="secondary"
                fullWidth
                icon={LogOut}
                onClick={handleLogout}
                className="justify-center border-gray-300"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/auth/login" onClick={() => setMenuOpen(false)}>
                <Button
                  variant="secondary"
                  fullWidth
                  icon={LogIn}
                  className="justify-center mb-2 border-gray-300"
                >
                  Login
                </Button>
              </Link>
              <Link to="/auth/register" onClick={() => setMenuOpen(false)}>
                <Button variant="primary" fullWidth className="justify-center">
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}
