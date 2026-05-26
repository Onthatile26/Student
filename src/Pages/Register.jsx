import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  /* STATES */

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  /* REGISTER */

  const handleRegister = (e) => {

    e.preventDefault();

    /* GET USERS */

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    /* CHECK IF USER EXISTS */

    const userExists =
      users.find(

        (user) =>

          user.email.trim() ===
          email.trim()

      );

    if (userExists) {

      alert(
        "Email Already Registered"
      );

      return;

    }

    /* CREATE NEW USER */

    const newUser = {

      name,

      email,

      password,

      studentNumber:
        "STU" +
        Math.floor(
          10000 + Math.random() * 90000
        ),

      icasNumber:
        "ICAS" +
        Math.floor(
          10000 + Math.random() * 90000
        ),

    };

    /* SAVE USER */

    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert(
      "Registration Successful"
    );

    navigate("/");

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">

        {/* TITLE */}

        <h1 className="text-4xl font-bold text-center mb-8">

          Student Registration

        </h1>

        {/* FORM */}

        <form
          onSubmit={handleRegister}
          className="space-y-6"
        >

          {/* NAME */}

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
            required
          />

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

            Register

          </button>

        </form>

        {/* LOGIN */}

        <div className="text-center mt-6">

          <Link
            to="/"
            className="text-blue-700 font-bold"
          >

            Login Here

          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;