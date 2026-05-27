import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

function Attendance() {

  const students = [
    {
      id: 1,
      name: "John Smith",
      status: "Present",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      status: "Absent",
    },
  ];

  return (
    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full min-h-screen">

        <Navbar />

        <div className="p-6">

          <h1 className="text-4xl font-bold mb-8">
            Attendance
          </h1>

          {/* Removed shadow-md */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

            <table className="w-full">

              <thead className="bg-indigo-600 text-white">

                <tr>

                  <th className="p-4 text-left">
                    Student
                  </th>

                  <th className="p-4 text-left">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {students.map((student) => (

                  <tr key={student.id} className="border-b">

                    <td className="p-4">
                      {student.name}
                    </td>

                    <td className="p-4">
                      {student.status}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Attendance;