import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  FaBookOpen,
  FaUsers,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";

import { getCourses, getStudents } from "../services/api";

function Dashboard() {

  const navigate = useNavigate();

  const [coursesCount, setCoursesCount] = useState(0);
  const [studentsCount, setStudentsCount] = useState(0);

  useEffect(() => {

    async function loadData() {

      const courses = await getCourses();
      const students = await getStudents();

      setCoursesCount(courses.length);
      setStudentsCount(students.length);
    }

    loadData();

  }, []);

  function handleLogout() {

    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  }

  return (
    <div>

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-10">

        <div>
          <h1 className="text-4xl font-bold text-blue-900">
            Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Welcome back, Admin 👋
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 duration-300"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Courses */}

        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">

          <FaBookOpen className="text-5xl text-blue-600 mb-5" />

          <h2 className="text-3xl font-bold mb-2">
            {coursesCount} Courses
          </h2>

          <p className="text-gray-600">
            Total courses available
          </p>

        </div>

        {/* Students */}

        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">

          <FaUsers className="text-5xl text-green-600 mb-5" />

          <h2 className="text-3xl font-bold mb-2">
            {studentsCount} Students
          </h2>

          <p className="text-gray-600">
            Registered students
          </p>

        </div>

        {/* Analytics */}

        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">

          <FaChartBar className="text-5xl text-purple-600 mb-5" />

          <h2 className="text-3xl font-bold mb-2">
            System Analytics
          </h2>

          <p className="text-gray-600">
            Educational platform overview
          </p>

        </div>

      </div>

      {/* Extra Info Section */}

      <div className="bg-white mt-10 p-8 rounded-2xl shadow-md">

        <h2 className="text-2xl font-bold text-blue-900 mb-4">
          Dashboard Overview
        </h2>

        <p className="text-gray-600 leading-8">
          This dashboard allows the administrator to monitor
          courses, students, and the overall educational system.
          The statistics displayed above are dynamically fetched
          from JSON data using the Fetch API.
        </p>

      </div>

    </div>
  );
}

export default Dashboard;