import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

import {
  CalendarDays,
} from "lucide-react";

function Timetable() {

  const timetable = [

    {
      day: "Monday",
      module: "Web Development",
      time: "08:00 - 10:00",
      venue: "Lab 1",
    },

    {
      day: "Tuesday",
      module: "Networking",
      time: "10:00 - 12:00",
      venue: "Room 202",
    },

    {
      day: "Wednesday",
      module: "Database Systems",
      time: "09:00 - 11:00",
      venue: "Lab 3",
    },

    {
      day: "Thursday",
      module: "Cyber Security",
      time: "13:00 - 15:00",
      venue: "Lab 5",
    },

  ];

  return (
    <div className="flex">

      {/* KEEP BLUE SIDEBAR */}
      <Sidebar />

      {/* REMOVE WHITE SIDEBAR SPACE ON MOBILE */}
      <div className="w-full lg:ml-64 min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-4 lg:p-6 pt-24 lg:pt-6">

          {/* TIMETABLE CARD */}

          <div className="bg-white p-4 lg:p-8 rounded-3xl border border-gray-100">

            <h1 className="text-2xl lg:text-4xl font-bold flex items-center gap-3 mb-8">

              <CalendarDays size={35} />

              Student Timetable

            </h1>

            {/* RESPONSIVE TABLE */}

            <div className="w-full overflow-x-auto">

              <table className="min-w-[700px] w-full">

                <thead>

                  <tr className="bg-blue-700 text-white">

                    <th className="p-4 text-left whitespace-nowrap">
                      Day
                    </th>

                    <th className="p-4 text-left whitespace-nowrap">
                      Module
                    </th>

                    <th className="p-4 text-left whitespace-nowrap">
                      Time
                    </th>

                    <th className="p-4 text-left whitespace-nowrap">
                      Venue
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {timetable.map((item, index) => (

                    <tr
                      key={index}
                      className="border-b"
                    >

                      <td className="p-4 whitespace-nowrap">
                        {item.day}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {item.module}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {item.time}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {item.venue}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Timetable;