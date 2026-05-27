import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

import {
  FileText,
} from "lucide-react";

function Exams() {

  const exams = [

    {
      module: "Web Development",
      date: "12 June 2026",
      venue: "Hall A",
    },

    {
      module: "Networking",
      date: "18 June 2026",
      venue: "Hall B",
    },

    {
      module: "Database Systems",
      date: "22 June 2026",
      venue: "Hall C",
    },

  ];

  return (

    <div className="bg-gray-100 min-h-screen">

      {/* KEEP BLUE SIDEBAR */}
      <Sidebar />

      {/* REMOVE WHITE SIDEBAR SPACE */}
      <div className="w-full lg:pl-64">

        <Navbar />

        <div className="p-4 lg:p-6 pt-24">

          {/* EXAM CARD */}

          <div className="bg-white p-4 lg:p-8 rounded-3xl border border-gray-100">

            <h1 className="text-2xl lg:text-4xl font-bold flex items-center gap-3 mb-8">

              <FileText size={35} />

              Exam Timetable

            </h1>

            <div className="space-y-6">

              {exams.map((exam, index) => (

                <div
                  key={index}
                  className="border border-gray-200 p-6 rounded-2xl"
                >

                  <h2 className="text-xl lg:text-2xl font-bold">

                    {exam.module}

                  </h2>

                  <p className="mt-3">

                    Exam Date:
                    {" "}
                    {exam.date}

                  </p>

                  <p className="mt-2">

                    Venue:
                    {" "}
                    {exam.venue}

                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Exams;