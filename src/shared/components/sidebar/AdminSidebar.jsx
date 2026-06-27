import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  UserRound,
  Users,
  UserCog,
  Map,
  LogOut,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { assets } from "../../../assets/assets";
import { useAuthStore } from "../../store/authStore";

const AdminSidebar = () => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const [isExpanded, setIsExpanded] = useState(true);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const sidebarLinks = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "All Users",
      path: "/admin/users",
      icon: <Users size={20} />,
    },
    {
      name: "Tourists",
      path: "/admin/tourists",
      icon: <UserRound size={20} />,
    },
    {
      name: "Companions",
      path: "/admin/companions",
      icon: <UserCog size={20} />,
    },
    {
      name: "Tour Guides",
      path: "/admin/tour-guides",
      icon: <Map size={20} />,
    },
  ];

  return (
    <aside
      className={`
        bg-white border-r border-gray-200 
        w-16 ${isExpanded ? "md:w-64" : "md:w-20"} 
        flex flex-col 
        transition-all duration-100
      `}
    >
      {/* Header & Logo */}
      <div className="flex items-center justify-between pt-3 px-2">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src={assets.logo1}
            alt="Masr Mate Logo"
            className={`shrink-0 transition-all duration-300 ${
              isExpanded
                ? "w-10 h-10 md:w-12 md:h-12"
                : "w-8 h-8 md:w-10 md:h-10"
            }`}
          />
          <span
            className={`hidden ${
              isExpanded ? "md:block" : ""
            } text-xl font-bold text-[#003366] whitespace-nowrap`}
          >
            Masr Mate
          </span>
        </Link>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="hidden md:flex items-center justify-center p-2 rounded-full cursor-pointer text-gray-600 transition-colors shrink-0"
          title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={18} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 pt-3">
        {sidebarLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-gray-700 transition-colors
               hover:bg-blue-50 hover:text-[#003366]
               ${
                 isActive
                   ? "bg-blue-50 border-r-4 border-[#003366] text-[#003366] font-medium"
                   : ""
               }`
            }
          >
            <span className="shrink-0">{item.icon}</span>
            <span
              className={`hidden ${isExpanded ? "md:block" : ""} whitespace-nowrap`}
            >
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className={`mb-5 flex items-center gap-2 cursor-pointer text-gray-800 hover:bg-gray-100 transition-colors rounded-lg
          ${
            isExpanded
              ? "ml-3 md:ml-6 px-3 py-2"
              : "mx-auto md:mx-0 p-2 justify-center"
          }`}
      >
        <LogOut size={20} />
        <span
          className={`hidden ${isExpanded ? "md:block" : ""} whitespace-nowrap`}
        >
          Logout
        </span>
      </button>
    </aside>
  );
};

export default AdminSidebar;
