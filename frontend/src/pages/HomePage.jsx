import React, { useState } from "react";
import { useChatStore } from "../store/useChatStore";
import SideBar from "../components/SideBar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";
import Navbar from "../components/Navbar";
import {
  LogOut,
  MessageCircle,
  MessageCircleIcon,
  MessageCircleMore,
  MessageCirclePlusIcon,
  MessageCircleX,
  Settings,
  User,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const HomePage = () => {
  const { selectedUser } = useChatStore();
  const { authUser, logout } = useAuthStore();

  return (
    <div className="h-screen bg-[#18191a] flex flex-col">
      <div className="py-2 px-3 items-center gap-10 flex-shrink-0">
        <Link
          to="/"
          className="flex items-center gap-2 hover:opacity-80 transition-all"
        >
          <MessageCircleIcon className="w-4 h-4 text-green-500" />
          <h1 className="text-md font-md text-white">Cloud</h1>
        </Link>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="w-full h-full">
          <div className="flex h-full overflow-hidden">
            <div className="flex flex-col justify-between items-center py-5">
              {/* Top navigation items */}
              <div className="flex flex-col items-center gap-3">
                <NavLink to="/profile">
                  {({ isActive }) => (
                    <div
                      className={`group btn btn-sm gap-2 transition-colors py-5 rounded-xl border-none shadow-none
                            ${
                              isActive
                                ? "bg-green-500"
                                : "bg-transparent hover:bg-green-500/90"
                            }`}
                    >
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
                <NavLink to="/settings">
                  {({ isActive }) => (
                    <div
                      className={`group btn btn-sm transition-colors py-5 rounded-xl border-none shadow-none 
                        ${
                          isActive
                            ? "bg-green-500"
                            : "bg-transparent hover:bg-green-500/90"
                        }`}
                    >
                      <Settings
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
              </div>

              {/* Bottom logout button */}
              <div className="flex flex-col items-center">
                <button
                  className="flex gap-2 px-2.5 py-2.5 rounded-xl hover:cursor-pointer items-center hover:bg-red-700 transition-transform"
                  onClick={logout}
                >
                  <LogOut className="size-5" />
                </button>
              </div>
            </div>
            <SideBar />
            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
