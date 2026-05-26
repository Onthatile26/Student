import {
  BookOpen,
  ClipboardList,
  FileBarChart,
  UserCheck,
} from "lucide-react";

function DashboardCards() {

  const courses =
    JSON.parse(localStorage.getItem("courses")) || [];

  const assessments =
    JSON.parse(localStorage.getItem("assessments")) || [];

  const results = [
    {
      subject: "Mathematics",
      mark: "85%",
    },
    {
      subject: "Programming",
      mark: "92%",
    },
    {
      subject: "Networking",
      mark: "78%",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

      {/* COURSES */}

      <div className="bg-blue-700 text-white p-6 rounded-2xl shadow-md">

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-lg">
              Courses
            </h2>

            <p className="text-5xl font-bold mt-4">
              {courses.length}
            </p>

          </div>

          <BookOpen size={50} />

        </div>

      </div>

      {/* ASSESSMENTS */}

      <div className="bg-blue-700 text-white p-6 rounded-2xl shadow-md">

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-lg">
              Assessments
            </h2>

            <p className="text-5xl font-bold mt-4">
              {assessments.length}
            </p>

          </div>

          <ClipboardList size={50} />

        </div>

      </div>

      {/* RESULTS */}

      <div className="bg-blue-700 text-white p-6 rounded-2xl shadow-md">

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-lg">
              Results
            </h2>

            <p className="text-5xl font-bold mt-4">
              {results.length}
            </p>

          </div>

          <FileBarChart size={50} />

        </div>

      </div>

      {/* ATTENDANCE */}

      <div className="bg-blue-700 text-white p-6 rounded-2xl shadow-md">

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-lg">
              Attendance
            </h2>

            <p className="text-5xl font-bold mt-4">
              95%
            </p>

          </div>

          <UserCheck size={50} />

        </div>

      </div>

    </div>
  );
}

export default DashboardCards;