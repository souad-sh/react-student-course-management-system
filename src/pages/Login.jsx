import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLock } from "react-icons/fa";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleLogin(e) {
    e.preventDefault();

    if (
      formData.username === "admin" &&
      formData.password === "1234"
    ) {

      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");

    } else {

      setError("Invalid username or password.");

    }
  }

  return (
    <div className="flex justify-center items-center min-h-[70vh]">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-md">

        <div className="text-center mb-8">

          <FaLock className="text-5xl text-blue-600 mx-auto mb-4" />

          <h1 className="text-4xl font-bold text-blue-900">
            Admin Login
          </h1>

          <p className="text-gray-600 mt-3">
            Login to access the dashboard
          </p>

        </div>

        {error && (
          <p className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
            {error}
          </p>
        )}

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>
            <label className="block font-semibold mb-2">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 duration-300"
          >
            Login
          </button>

        </form>

        <div className="mt-6 bg-gray-100 p-4 rounded-lg text-sm text-gray-600">
          <p><b>Username:</b> admin</p>
          <p><b>Password:</b> 1234</p>
        </div>

      </div>

    </div>
  );
}

export default Login;