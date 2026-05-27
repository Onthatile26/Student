import { useState } from "react";

import Navbar from "../Components/Layout/Navbar";

import Sidebar from "../Components/Layout/Sidebar";

import profileImage from "../assets/Images/dee.jpg";

import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Calendar,
  BookOpen,
  IdCard,
  Save,
  School,
} from "lucide-react";

function Profile() {

  /* CURRENT USER */

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  /* STATES */

  const [studentNumber, setStudentNumber] =
    useState(
      currentUser?.studentNumber || ""
    );

  const [phone, setPhone] =
    useState(
      currentUser?.phone || ""
    );

  const [address, setAddress] =
    useState(
      currentUser?.address || ""
    );

  const [qualification, setQualification] =
    useState(
      currentUser?.qualification || ""
    );

  const [yearLevel, setYearLevel] =
    useState(
      currentUser?.yearLevel || ""
    );

  const [gender, setGender] =
    useState(
      currentUser?.gender || ""
    );

  const [dob, setDob] =
    useState(
      currentUser?.dob || ""
    );

  const [campus, setCampus] =
    useState(
      currentUser?.campus || ""
    );

  const [message, setMessage] =
    useState("");

  /* SAVE PROFILE */

  const saveProfile = () => {

    const updatedUser = {

      ...currentUser,

      studentNumber,

      phone,

      address,

      qualification,

      yearLevel,

      gender,

      dob,

      campus,

    };

    /* UPDATE CURRENT USER */

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );

    /* UPDATE USERS ARRAY */

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const updatedUsers =
      users.map((user) =>

        user.email === currentUser.email
          ? updatedUser
          : user

      );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    setMessage(
      "Profile Updated Successfully"
    );

  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="lg:ml-64 w-full min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-6 pt-24 lg:pt-6">

          {/* PROFILE CARD */}

          {/* Removed shadow-md */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100">

            {/* TOP */}

            <div className="flex flex-col md:flex-row items-center gap-8 border-b pb-8">

              <img
                src={profileImage}
                alt=""
                className="w-40 h-40 rounded-3xl object-cover"
              />

              <div>

                <h1 className="text-4xl font-bold">

                  {currentUser?.name}

                </h1>

                <p className="text-gray-500 mt-2">

                  Student Profile

                </p>

                <p className="text-gray-500 mt-2">

                  {currentUser?.email}

                </p>

              </div>

            </div>

            {/* MESSAGE */}

            {message && (

              <div className="bg-green-100 text-green-700 p-4 rounded-xl mt-6 text-center">

                {message}

              </div>

            )}

            {/* FORM */}

            <div className="grid md:grid-cols-2 gap-6 mt-10">

              {/* FULL NAME */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <User size={20} />

                  Full Name

                </label>

                <input
                  type="text"
                  value={currentUser?.name}
                  className="w-full border p-4 rounded-xl bg-gray-100"
                  disabled
                />

              </div>

              {/* EMAIL */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <Mail size={20} />

                  Email Address

                </label>

                <input
                  type="text"
                  value={currentUser?.email}
                  className="w-full border p-4 rounded-xl bg-gray-100"
                  disabled
                />

              </div>

              {/* STUDENT NUMBER */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <IdCard size={20} />

                  Student Number

                </label>

                <input
                  type="text"
                  placeholder="Enter Student Number"
                  value={studentNumber}
                  onChange={(e) =>
                    setStudentNumber(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* PHONE */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <Phone size={20} />

                  Phone Number

                </label>

                <input
                  type="text"
                  placeholder="Enter Phone Number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value)
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* ADDRESS */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <MapPin size={20} />

                  Address

                </label>

                <input
                  type="text"
                  placeholder="Enter Address"
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* QUALIFICATION */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <GraduationCap size={20} />

                  Qualification

                </label>

                <input
                  type="text"
                  placeholder="Enter Qualification"
                  value={qualification}
                  onChange={(e) =>
                    setQualification(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* YEAR LEVEL */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <Calendar size={20} />

                  Year Level

                </label>

                <input
                  type="text"
                  placeholder="Enter Year Level"
                  value={yearLevel}
                  onChange={(e) =>
                    setYearLevel(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* GENDER */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <User size={20} />

                  Gender

                </label>

                <input
                  type="text"
                  placeholder="Enter Gender"
                  value={gender}
                  onChange={(e) =>
                    setGender(e.target.value)
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* DATE OF BIRTH */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <Calendar size={20} />

                  Date Of Birth

                </label>

                <input
                  type="date"
                  value={dob}
                  onChange={(e) =>
                    setDob(e.target.value)
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* CAMPUS */}

              <div>

                <label className="font-semibold flex items-center gap-2 mb-2">

                  <School size={20} />

                  Campus

                </label>

                <input
                  type="text"
                  placeholder="Enter Campus"
                  value={campus}
                  onChange={(e) =>
                    setCampus(e.target.value)
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

            </div>

            {/* SAVE BUTTON */}

            <button
              onClick={saveProfile}
              className="mt-10 bg-blue-700 text-white px-8 py-4 rounded-xl flex items-center gap-2"
            >

              <Save size={20} />

              Save Profile

            </button>

          </div>

          {/* MODULES */}

          {/* Removed shadow-md */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 mt-10">

            <h2 className="text-3xl font-bold flex items-center gap-3 mb-8">

              <BookOpen size={30} />

              Registered Modules

            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div className="border p-5 rounded-2xl font-semibold">

                Web Development

              </div>

              <div className="border p-5 rounded-2xl font-semibold">

                Database Systems

              </div>

              <div className="border p-5 rounded-2xl font-semibold">

                Networking

              </div>

              <div className="border p-5 rounded-2xl font-semibold">

                Cyber Security

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;