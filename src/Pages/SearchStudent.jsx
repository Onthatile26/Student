import { useState } from "react";
import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

function SearchStudent() {

  const [search, setSearch] = useState("");

  const students = [
    "John Smith",
    "Sarah Johnson",
    "Mike Brown",
    "Linda James",
  ];

  const filteredStudents = students.filter((student) =>
    student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full min-h-screen">

        <Navbar />

        <div className="p-6">

          <h1 className="text-4xl font-bold mb-8">
            Search Student
          </h1>

          <input
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-3 rounded-lg mb-6"
          />

          <div className="grid gap-4">

            {filteredStudents.map((student, index) => (

              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-md"
              >

                {student}

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default SearchStudent;