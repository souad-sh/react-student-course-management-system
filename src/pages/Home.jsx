import { useEffect, useState } from "react";

import {
  FaBookOpen,
  FaUsers,
  FaChartLine
} from "react-icons/fa";

import { getCourses, getStudents } from "../services/api";

function Home() {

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

  return (

    <div>

      {/* Hero Section */}

      <div className="text-center mb-14">

        <h1 className="text-5xl font-bold text-blue-900 mb-5">
          Student Course Management System
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Manage students, courses, enrollments,
          and educational data through a modern
          professional dashboard.
        </p>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Courses */}

        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">

          <FaBookOpen className="text-5xl text-blue-600 mb-5" />

          <h2 className="text-3xl font-bold mb-2">
            {coursesCount}
          </h2>

          <p className="text-gray-600 text-lg">
            Available Courses
          </p>

        </div>

        {/* Students */}

        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">

          <FaUsers className="text-5xl text-green-600 mb-5" />

          <h2 className="text-3xl font-bold mb-2">
            {studentsCount}
          </h2>

          <p className="text-gray-600 text-lg">
            Registered Students
          </p>

        </div>

        {/* Dashboard */}

        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">

          <FaChartLine className="text-5xl text-purple-600 mb-5" />

          <h2 className="text-3xl font-bold mb-2">
            Admin Dashboard
          </h2>

          <p className="text-gray-600 text-lg">
            Manage the whole educational system
          </p>

        </div>

      </div>

    </div>
  );
}

export default Home;