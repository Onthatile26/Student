import { useState } from "react";

import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  ClipboardList,
  User,
  CalendarDays,
  Wallet,
  FileText,
  MessageSquare,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import profile from "../../assets/Images/dee.jpg";

function Sidebar() {

  const navigate = useNavigate();

  const [open, setOpen] =
    useState(false);

  /* CURRENT USER */

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  /* LOGOUT */

  const handleLogout = () => {

    localStorage.removeItem(
      "currentUser"
    );

    navigate("/");

  };

  return (
    <>

      {/* MOBILE TOP BAR */}

      <div className="lg:hidden fixed top-0 left-0 right-0 bg-blue-900 text-white h-16 flex items-center px-4 z-50">

        <button
          onClick={() =>
            setOpen(!open)
          }
        >

          {open ? (
            <X size={30} />
          ) : (
            <Menu size={30} />
          )}

        </button>

      </div>

      {/* SIDEBAR */}

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-blue-900 text-white z-40 transform transition-transform duration-300

        ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }

        lg:translate-x-0`}
      >

        {/* PROFILE */}

        <div className="p-5 border-b border-blue-700 mt-16 lg:mt-0">

          <div className="flex items-center gap-3">

            <img
              src={profile}
              alt=""
              className="w-14 h-14 rounded-full object-cover"
            />

            <div>

              <h2 className="font-bold text-lg">

                {currentUser?.name}

              </h2>

              <p className="text-green-400 text-sm">

                ● Online

              </p>

            </div>

          </div>

        </div>

        {/* MENU */}

        <div className="mt-6 flex flex-col">

          <Link
            to="/dashboard"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <LayoutDashboard size={20} />

            Dashboard

          </Link>

          <Link
            to="/courses"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <BookOpen size={20} />

            Courses

          </Link>

          <Link
            to="/results"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <Trophy size={20} />

            Results

          </Link>

          <Link
            to="/assessments"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <ClipboardList size={20} />

            Assessments

          </Link>

          <Link
            to="/timetable"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <CalendarDays size={20} />

            Timetable

          </Link>

          <Link
            to="/fees"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <Wallet size={20} />

            Fees

          </Link>

          <Link
            to="/exams"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <FileText size={20} />

            Exams

          </Link>

          <Link
            to="/queries"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <MessageSquare size={20} />

            Queries

          </Link>

          <Link
            to="/profile"
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3"
          >

            <User size={20} />

            Profile

          </Link>

          {/* LOGOUT */}

          <button
            onClick={handleLogout}
            className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3 text-left"
          >

            <LogOut size={20} />

            Logout

          </button>

        </div>

      </div>

    </>
  );
}

export default Sidebar;