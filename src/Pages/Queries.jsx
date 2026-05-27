import { useState } from "react";

import Navbar from "../Components/Layout/Navbar";
import Sidebar from "../Components/Layout/Sidebar";

import {
  MessageSquare,
  Send,
} from "lucide-react";

function Queries() {

  const [query, setQuery] =
    useState("");

  const [message, setMessage] =
    useState("");

  const submitQuery = () => {

    setMessage(
      "Query Submitted Successfully"
    );

    setQuery("");

  };

  return (

    <div className="bg-gray-100 min-h-screen">

      {/* KEEP BLUE SIDEBAR */}
      <Sidebar />

      {/* REMOVE WHITE SIDEBAR SPACE */}
      <div className="w-full lg:pl-64">

        <Navbar />

        <div className="p-4 lg:p-6 pt-24">

          {/* QUERY CARD */}

          <div className="bg-white p-4 lg:p-8 rounded-3xl border border-gray-100">

            <h1 className="text-2xl lg:text-4xl font-bold flex items-center gap-3 mb-8">

              <MessageSquare size={35} />

              Student Queries

            </h1>

            {/* MESSAGE */}

            {message && (

              <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-6">

                {message}

              </div>

            )}

            {/* TEXTAREA */}

            <textarea
              value={query}
              onChange={(e) =>
                setQuery(e.target.value)
              }
              placeholder="Type your query here..."
              className="w-full border p-5 rounded-2xl h-40 outline-none resize-none"
            />

            {/* BUTTON */}

            <button
              onClick={submitQuery}
              className="mt-6 bg-blue-700 text-white px-8 py-4 rounded-xl flex items-center gap-2"
            >

              <Send size={20} />

              Submit Query

            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Queries;