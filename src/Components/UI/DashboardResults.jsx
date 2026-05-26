function DashboardResults() {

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
    <div className="bg-white p-6 rounded-2xl shadow-md h-full">

      <h2 className="text-2xl font-bold mb-6 text-blue-900">
        Latest Results
      </h2>

      <div className="space-y-5">

        {results.map((result, index) => (

          <div
            key={index}
            className="flex justify-between border-b pb-3"
          >

            <span className="font-medium">
              {result.subject}
            </span>

            <span className="font-bold text-green-600">
              {result.mark}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default DashboardResults;