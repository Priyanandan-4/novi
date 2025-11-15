// @ts-nocheck
"use client";

import Image from "next/image";
import { LogOut } from "lucide-react";
import logo from "@/public/images/greenlogo.svg";
import { useSelector } from "react-redux";

export default function Header() {
  const user = useSelector((state) => state.user);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    window.location.href = "/login";
  };

  return (
    <header className="w-full bg-white shadow-sm py-4 px-4 sm:px-6 md:px-10 flex items-center justify-between relative">

      {/* Center Logo */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-3">
        <Image src={logo} alt="NexLearn" width={50} sm={{ width: 70 }} height={50} sm={{ height: 70 }} />
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">NexLearn</h1>
          <p className="hidden sm:block text-xs text-gray-500 -mt-1">futuristic learning</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="ml-auto flex items-center gap-2 sm:gap-4 w-auto sm:w-auto">

        {/* Logged-in user mobile - hidden on small screens to avoid overlap */}
        {user?.mobile && (
          <p className="hidden sm:block text-sm text-gray-700 font-medium">
            {user.mobile}
          </p>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="bg-[#11729E] hover:bg-[#0e5f82] text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium"
        >
          <LogOut size={14} sm={{ size: 16 }} />
          <span className="hidden sm:inline">Logout</span>
          <span className="sm:hidden">Log out</span>
        </button>
      </div>
    </header>
  );
}