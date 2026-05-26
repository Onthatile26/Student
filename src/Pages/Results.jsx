import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

import emailjs from "@emailjs/browser";

import {
  Trophy,
  CheckCircle,
  AlertTriangle,
  Mail,
} from "lucide-react";

function Results() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const results = [
    {
      module: "Web Development",
      mark: 92,
      suppDate: "",
    },
    {
      module: "Database Systems",
      mark: 78,
      suppDate: "",
    },
    {
      module: "Networking",
      mark: 45,
      suppDate: "15 June 2026",
    },
    {
      module: "Artificial Intelligence",
      mark: 88,
      suppDate: "",
    },
    {
      module: "Cyber Security",
      mark: 39,
      suppDate: "20 June 2026",
    },
  ];

  const getStatus = (mark) => {

    if (mark >= 75) {
      return "Distinction";
    }

    if (mark >= 50) {
      return "Pass";
    }

    return "Supplementary";
  };

  const getColor = (mark) => {

    if (mark >= 75) {
      return "text-green-600";
    }

    if (mark >= 50) {
      return "text-blue-600";
    }

    return "text-red-600";
  };

  const sendEmail = () => {

    let fullResults = "";

    results.forEach((result) => {

      fullResults +=
        "Module: " +
        result.module +
        "\n";

      fullResults +=
        "Mark: " +
        result.mark +
        "%\n";

      fullResults +=
        "Status: " +
        getStatus(result.mark) +
        "\n";

      if (result.mark < 50) {

        fullResults +=
          "Supplementary Date: " +
          result.suppDate +
          "\n";

      }

      fullResults += "\n";

    });

    const templateParams = {

      student_name: user?.name,

      student_email: user?.email,

      results: fullResults,

    };

    emailjs.send(

      "service_123abc",

      "template_123abc",

      templateParams,

      "123456abcdef"

    )

    .then(() => {

      alert("Email Sent Successfully");

    })

    .catch((error) => {

      console.log(error);

      alert("Failed To Send Email");

    });

  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-6">

          {/* RESULTS TABLE */}

          <div className="bg-white p-8 rounded-2xl shadow-md">

            <div className="flex justify-between items-center mb-8">

              <h1 className="text-4xl font-bold text-blue-900 flex items-center gap-3">

                <Trophy size={40} />

                My Results

              </h1>

              <button
                onClick={sendEmail}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 flex items-center gap-2"
              >

                <Mail size={20} />

                Send Email

              </button>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="bg-blue-900 text-white">

                    <th className="p-4 text-left">
                      Module
                    </th>

                    <th className="p-4 text-left">
                      Mark
                    </th>

                    <th className="p-4 text-left">
                      Status
                    </th>

                    <th className="p-4 text-left">
                      Supplementary Date
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {results.map((result, index) => (

                    <tr
                      key={index}
                      className="border-b"
                    >

                      <td className="p-4">
                        {result.module}
                      </td>

                      <td className="p-4 font-bold">
                        {result.mark}%
                      </td>

                      <td
                        className={`p-4 font-bold flex items-center gap-2 ${getColor(result.mark)}`}
                      >

                        {result.mark >= 75 && (
                          <Trophy size={20} />
                        )}

                        {result.mark >= 50 &&
                          result.mark < 75 && (
                          <CheckCircle size={20} />
                        )}

                        {result.mark < 50 && (
                          <AlertTriangle size={20} />
                        )}

                        {getStatus(result.mark)}

                      </td>

                      <td className="p-4">

                        {result.mark < 50
                          ? result.suppDate
                          : "-"}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* SUMMARY CARDS */}

          <div className="grid md:grid-cols-3 gap-6 mt-10">

            {/* PASSED */}

            <div className="bg-green-500 text-white p-6 rounded-2xl shadow-md">

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-bold">
                    Passed
                  </h2>

                  <p className="text-5xl font-bold mt-4">

                    {
                      results.filter(
                        (result) => result.mark >= 50
                      ).length
                    }

                  </p>

                </div>

                <CheckCircle size={50} />

              </div>

            </div>

            {/* DISTINCTIONS */}

            <div className="bg-blue-500 text-white p-6 rounded-2xl shadow-md">

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-bold">
                    Distinctions
                  </h2>

                  <p className="text-5xl font-bold mt-4">

                    {
                      results.filter(
                        (result) => result.mark >= 75
                      ).length
                    }

                  </p>

                </div>

                <Trophy size={50} />

              </div>

            </div>

            {/* SUPPLEMENTARY */}

            <div className="bg-red-500 text-white p-6 rounded-2xl shadow-md">

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-bold">
                    Supplementary
                  </h2>

                  <p className="text-5xl font-bold mt-4">

                    {
                      results.filter(
                        (result) => result.mark < 50
                      ).length
                    }

                  </p>

                </div>

                <AlertTriangle size={50} />

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Results;