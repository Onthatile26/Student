function DashboardCourses() {

  const courses =
    JSON.parse(localStorage.getItem("courses")) || [];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md h-full">

      <h2 className="text-2xl font-bold mb-6 text-blue-900">
        My Courses
      </h2>

      <div className="space-y-4">

        {courses.length > 0 ? (

          courses.map((course, index) => (

            <div
              key={index}
              className="bg-blue-100 p-4 rounded-xl"
            >

              {course}

            </div>

          ))

        ) : (

          <p className="text-gray-500">
            No courses selected yet.
          </p>

        )}

      </div>

    </div>
  );
}

export default DashboardCourses;