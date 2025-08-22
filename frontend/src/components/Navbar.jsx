import { Link, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="bg-transparent fixed w-full top-3 h-10 z-50">
      <div className="mx-5 px-2 w-full">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-10">
            <Link
              to="/"
              className="flex items-center gap-2.5 hover:opacity-80 transition-all"
            >
              <h1 className="text-3xl font-bold text-green-500">Cloud</h1>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <NavLink to="/settings">
              {({ isActive }) => (
                <div
                  className={`group btn btn-sm gap-1 transition-colors mx-5 px-5 py-5 rounded-full border-none shadow-none 
                    ${
                      isActive
                        ? "bg-green-500"
                        : "bg-transparent hover:bg-green-500/90"
                    }`}
                >
                  <span
                    className={`hidden text-lg mr-1.5 font-normal sm:inline transition-colors
                      ${
                        isActive
                          ? "text-black"
                          : "text-black group-hover:text-black"
                      }`}
                  >
                    Settings
                  </span>
                  <Settings
                    className={`size-5 transition-colors 
                      ${
                        isActive
                          ? "text-black"
                          : "text-black group-hover:text-black"
                      }`}
                  />
                </div>
              )}
            </NavLink>

            {authUser && (
              <>
                <NavLink to="/profile">
                  {({ isActive }) => (
                    <div
                      className={`group btn btn-sm gap-2 transition-colors px-5 py-5 rounded-full border-none shadow-none
                        ${
                          isActive
                            ? "bg-green-500"
                            : "bg-transparent hover:bg-green-500/90"
                        }`}
                    >
                      {/* <span
                        className={`hidden text-lg mr-1.5 font-normal sm:inline transition-colors
                          ${
                            isActive
                              ? "text-black"
                              : "text-white group-hover:text-black"
                          }`}
                      >
                        Profile
                      </span> */}
                      <User
                        className={`size-5 transition-colors 
                          ${
                            isActive
                              ? "text-black"
                              : "text-white group-hover:text-black"
                          }`}
                      />
                    </div>
                  )}
                </NavLink>

                <button
                  className="flex gap-2 mr-7 px-5 py-1.5 rounded-full hover:cursor-pointer items-center hover:bg-red-700 transition-transform"
                  onClick={logout}
                >
                  <LogOut className="size-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
