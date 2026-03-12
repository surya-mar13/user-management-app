import { NavLink } from "react-router";

function Header() {
  return (
    <nav className="flex justify-between px-5 items-center bg-blue-500 py-5">
      <img
        className="rounded-full"
        width="80px"
        src="data:image/jpeg;base64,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"
        alt=""
      />

      <ul className="flex gap-6 text-2xl">
        <li>
          <NavLink
            to=""
            className={({ isActive }) =>
              isActive
                ? "bg-blue-800 text-lime-50 rounded-xl p-2 shadow"
                : ""
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/add-user"
            className={({ isActive }) =>
              isActive
                ? "bg-blue-800 text-lime-50 rounded-xl p-2 shadow"
                : ""
            }
          >
            AddUser
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/users-list"
            className={({ isActive }) =>
              isActive
                ? "bg-blue-800 text-lime-50 rounded-xl p-2 shadow"
                : ""
            }
          >
            UsersList
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Header;