function DashboardAssessments() {

  const assessments =
    JSON.parse(localStorage.getItem("assessments")) || [];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      <h2 className="text-2xl font-bold mb-6 text-blue-900">
        Upcoming Assessments
      </h2>

      <div className="space-y-5">

        {assessments.length > 0 ? (

          assessments.map((assessment, index) => (

            <div
              key={index}
              className="border p-4 rounded-xl"
            >

              <h3 className="text-xl font-bold">
                {assessment.title}
              </h3>

              <p className="text-gray-500 mt-2">
                Due Date: {assessment.dueDate}
              </p>

            </div>

          ))

        ) : (

          <p className="text-gray-500">
            No assessments added yet.
          </p>

        )}

      </div>

    </div>
  );
}

export default DashboardAssessments;