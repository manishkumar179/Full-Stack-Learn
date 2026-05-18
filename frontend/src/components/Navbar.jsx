import { Link, NavLink, useNavigate } from "react-router-dom";
import { NotebookPen } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className=" bg-violet-800 h-[50px] w-full p-8  text-white  flex items-center justify-between ">
      <div className="flex items-center gap-5 ">
        <NotebookPen/>
        <h1 className="text-xl font-bold">  LearnLog</h1>
      </div>

      <div className="flex gap-9">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "bg-blue-600 p-2 rounded "
              : "text-white border rounded p-2 "
          }
          to="/dashboard"
          end
        >
          Dashboard
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive
              ? "bg-blue-600 p-2 rounded "
              : "text-white border rounded p-2 "
          }
          to="/dashboard/entries"
        >
          Entries
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive
              ? "bg-blue-600 p-2 rounded "
              : "text-white border rounded p-2 "
          }
          to="/dashboard/profile"
        >
          Profile
        </NavLink>

        <button
          onClick={logoutHandler}
          className="bg-red-500 px-3 py-1 rounded active:scale-96 "
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
