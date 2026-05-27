import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

function Assessments() {

  const assessments = [
    {
      title: "React Assignment",
      due: "20 May 2026",
      status: "Pending",
    },
    {
      title: "Database Project",
      due: "28 May 2026",
      status: "Submitted",
    },
  ];

  return (
    <div className="flex">

      {/* KEEP BLUE SIDEBAR */}
      <Sidebar />

      {/* REMOVE EMPTY WHITE SIDEBAR SPACE ON MOBILE */}
      <div className="w-full lg:ml-64 min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-4 lg:p-6 pt-24 lg:pt-6">

          <h1 className="text-3xl lg:text-4xl font-bold mb-8">
            Assessments
          </h1>

          <div className="grid gap-6">

            {assessments.map((assessment, index) => (

              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-gray-100"
              >

                <h2 className="text-2xl font-bold">
                  {assessment.title}
                </h2>

                <p className="mt-2">
                  Due: {assessment.due}
                </p>

                <p className="mt-2 text-indigo-600">
                  {assessment.status}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Assessments;