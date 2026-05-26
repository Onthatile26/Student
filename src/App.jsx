import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

/* AUTH */

import Login from "./Components/Auth/Login";

/* PAGES */

import Register from "./Pages/Register";

import Dashboard from "./Pages/Dashboard";

import Courses from "./Pages/Courses";

import Results from "./Pages/Results";

import Assessments from "./Pages/Assessments";

import Profile from "./Pages/Profile";

import Timetable from "./Pages/Timetable";

import Fees from "./Pages/Fees";

import Exams from "./Pages/Exams";

import Queries from "./Pages/Queries";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* REGISTER */}

        <Route
          path="/register"
          element={<Register />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* COURSES */}

        <Route
          path="/courses"
          element={<Courses />}
        />

        {/* RESULTS */}

        <Route
          path="/results"
          element={<Results />}
        />

        {/* ASSESSMENTS */}

        <Route
          path="/assessments"
          element={<Assessments />}
        />

        {/* PROFILE */}

        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* TIMETABLE */}

        <Route
          path="/timetable"
          element={<Timetable />}
        />

        {/* FEES */}

        <Route
          path="/fees"
          element={<Fees />}
        />

        {/* EXAMS */}

        <Route
          path="/exams"
          element={<Exams />}
        />

        {/* QUERIES */}

        <Route
          path="/queries"
          element={<Queries />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;