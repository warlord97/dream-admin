import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-60 bg-gray-100 h-screen p-4">
      <ul className="space-y-4">
        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "font-bold text-blue-600" : "text-gray-700"
            }
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "font-bold text-blue-600" : "text-gray-700"
            }
          >
            Projects
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}
