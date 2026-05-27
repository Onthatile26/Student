import { useState, useEffect } from "react";

import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

function Courses() {

  const availableCourses = [
    "Web Development",
    "Database Systems",
    "Networking",
    "Cyber Security",
    "Artificial Intelligence",
    "Software Engineering",
    "Cloud Computing",
    "Mobile App Development",
  ];

  const [selectedCourses, setSelectedCourses] = useState([]);

  useEffect(() => {

    const savedCourses =
      JSON.parse(localStorage.getItem("courses")) || [];

    setSelectedCourses(savedCourses);

  }, []);

  const handleSelectCourse = (e) => {

    const course = e.target.value;

    if (
      course !== "" &&
      !selectedCourses.includes(course)
    ) {

      const updatedCourses = [
        ...selectedCourses,
        course,
      ];

      setSelectedCourses(updatedCourses);

      localStorage.setItem(
        "courses",
        JSON.stringify(updatedCourses)
      );
    }
  };

  const removeCourse = (courseToRemove) => {

    const updatedCourses =
      selectedCourses.filter(
        (course) => course !== courseToRemove
      );

    setSelectedCourses(updatedCourses);

    localStorage.setItem(
      "courses",
      JSON.stringify(updatedCourses)
    );
  };

  return (
    <div className="flex">

      {/* KEEP OLD BLUE SIDEBAR */}
      <Sidebar />

      {/* REMOVE EMPTY SPACE ON MOBILE */}
      <div className="w-full lg:ml-64 min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-4 lg:p-6 pt-24 lg:pt-6">

          {/* COURSE REGISTRATION */}

          <div className="bg-white p-6 lg:p-8 rounded-2xl border border-gray-100">

            <h1 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8">
              Course Registration
            </h1>

            {/* SELECT COURSES */}

            <select
              onChange={handleSelectCourse}
              className="w-full border p-4 rounded-xl text-lg"
            >

              <option value="">
                Select Course
              </option>

              {availableCourses.map((course, index) => (

                <option
                  key={index}
                  value={course}
                >

                  {course}

                </option>

              ))}

            </select>

          </div>

          {/* REGISTERED COURSES */}

          <div className="bg-white p-6 lg:p-8 rounded-2xl border border-gray-100 mt-10">

            <h2 className="text-2xl lg:text-3xl font-bold text-blue-900 mb-6">
              My Registered Courses
            </h2>

            {selectedCourses.length > 0 ? (

              <div className="grid md:grid-cols-2 gap-4">

                {selectedCourses.map((course, index) => (

                  <div
                    key={index}
                    className="bg-blue-100 p-4 rounded-xl flex justify-between items-center"
                  >

                    <span className="font-medium">
                      {course}
                    </span>

                    <button
                      onClick={() =>
                        removeCourse(course)
                      }
                      className="bg-red-500 text-white px-3 py-1 rounded-lg"
                    >
                      Remove
                    </button>

                  </div>

                ))}

              </div>

            ) : (

              <p className="text-gray-500">
                No courses selected yet.
              </p>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Courses;