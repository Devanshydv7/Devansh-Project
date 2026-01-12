import { NavLink } from "react-router-dom";
import {
  FiUser,
  FiLock,
  FiBell,
  FiTruck,
  FiCalendar,
  FiCreditCard,
  FiFileText,
  FiTag,
  FiLogOut,
} from "react-icons/fi";

const menu = [
  { name: "My Profile", path: "/settings/profile", icon: <FiUser /> },
  { name: "Password & Security", path: "/settings/security", icon: <FiLock /> },
  { name: "Notifications", path: "/settings/notifications", icon: <FiBell /> },
  { name: "My Listings", path: "/settings/listings", icon: <FiTruck /> },
  { name: "Appointment", path: "/settings/appointment", icon: <FiCalendar /> },
  { name: "Subscription", path: "/settings/subscription", icon: <FiCreditCard /> },
  { name: "Transactions", path: "/settings/transactions", icon: <FiFileText /> },
  { name: "Offers Mode", path: "/settings/offers", icon: <FiTag /> },
];

function Sidebar() {
  return (
    <div className="space-y-1">
      {menu.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 text-sm font-medium
            ${
              isActive
                ? "text-blue-600 border-l-4 border-blue-600 bg-blue-50"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          {item.icon}
          {item.name}
        </NavLink>
      ))}

    
      <button className="flex items-center gap-3 px-4 py-3 text-red-600 mt-6">
        <FiLogOut />
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
