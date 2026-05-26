import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  /* STATES */

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  /* LOGIN */

  const handleLogin = (e) => {

    e.preventDefault();

    /* GET USERS */

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    console.log(users);

    /* FIND USER */

    const foundUser =
      users.find(

        (user) =>

          user.email.trim() ===
            email.trim() &&

          user.password.trim() ===
            password.trim()

      );

    console.log(foundUser);

    /* LOGIN */

    if (foundUser) {

      localStorage.setItem(
        "currentUser",
        JSON.stringify(foundUser)
      );

      alert(
        "Login Successful"
      );

      navigate("/dashboard");

    } else {

      alert(
        "Invalid Email Or Password"
      );

    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">

        {/* TITLE */}

        <h1 className="text-4xl font-bold text-center mb-8">

          Student Login

        </h1>

        {/* FORM */}

        <form
          onSubmit={handleLogin}
          className="space-y-6"
        >

          {/* EMAIL */}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          {/* PASSWORD */}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          {/* BUTTON */}

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-4 rounded-xl"
          >

            Login

          </button>

        </form>

        {/* REGISTER */}

        <div className="text-center mt-6">

          <Link
            to="/register"
            className="text-blue-700 font-bold"
          >

            Register Here

          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;