import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";
import DashboardCards from "../Components/UI/DashboardCards";
import DashboardCourses from "../Components/UI/DashboardCourses";
import DashboardResults from "../Components/UI/DashboardResults";
import DashboardAssessments from "../Components/UI/DashboardAssessments";

function Dashboard() {

  /* CURRENT USER */

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  return (
    <div className="flex">

      <Sidebar />

      <div className="lg:ml-64 w-full min-h-screen bg-gray-50">

        <Navbar />

        <div className="p-6 pt-24 lg:pt-6">

          {/* WELCOME CARD */}

          <div className="bg-white p-8 rounded-3xl border border-gray-100 mb-10">

            <h1 className="text-4xl font-bold">

              Welcome,
              {" "}
              {currentUser?.name}

            </h1>

            <p className="text-gray-500 mt-4">

              Email:
              {" "}
              {currentUser?.email}

            </p>

            <p className="text-gray-500 mt-2">

              Student Number:
              {" "}
              {currentUser?.studentNumber}

            </p>

            <p className="text-gray-500 mt-2">

              ICAS Number:
              {" "}
              {currentUser?.icasNumber}

            </p>

          </div>

          {/* CARDS */}

          <DashboardCards />

          {/* TABLES */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10 items-start">

            <DashboardCourses />

            <DashboardResults />

          </div>

          {/* ASSESSMENTS */}

          <div className="mt-10">

            <DashboardAssessments />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;