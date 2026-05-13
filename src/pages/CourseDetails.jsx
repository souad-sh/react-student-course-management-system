import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaBookOpen,
  FaUserTie,
  FaClock,
  FaDollarSign,
  FaUsers,
  FaInfoCircle
} from "react-icons/fa";
import { getCourses } from "../services/api";

function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCourse() {
      const data = await getCourses();
      const selectedCourse = data.find(
        (course) => course.id === Number(id)
      );

      if (selectedCourse) {
        setCourse(selectedCourse);
      } else {
        setError("Course not found.");
      }
    }

    loadCourse();
  }, [id]);

  if (error) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-md text-center">
        <p className="text-red-600 text-xl mb-5">{error}</p>

        <Link
          to="/courses"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 duration-300"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-md text-center">
        <p className="text-gray-600 text-xl">Loading course details...</p>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-8 hover:text-blue-800 duration-300"
      >
        <FaArrowLeft />
        Back to Courses
      </Link>

      <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
        <div className="flex justify-between items-start mb-8">
          <div>
            <FaBookOpen className="text-5xl text-blue-600 mb-4" />

            <h1 className="text-4xl font-bold text-blue-900">
              {course.title}
            </h1>
          </div>

          <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
            course.status === "Open"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}>
            {course.status}
          </span>
        </div>

        <p className="text-gray-600 text-lg leading-8 mb-8">
          {course.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-5 rounded-xl flex items-center gap-4">
            <FaUserTie className="text-3xl text-blue-600" />
            <div>
              <p className="text-gray-500">Instructor</p>
              <h3 className="text-xl font-semibold">{course.instructor}</h3>
            </div>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl flex items-center gap-4">
            <FaClock className="text-3xl text-blue-600" />
            <div>
              <p className="text-gray-500">Duration</p>
              <h3 className="text-xl font-semibold">{course.duration}</h3>
            </div>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl flex items-center gap-4">
            <FaDollarSign className="text-3xl text-blue-600" />
            <div>
              <p className="text-gray-500">Price</p>
              <h3 className="text-xl font-semibold">${course.price}</h3>
            </div>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl flex items-center gap-4">
            <FaUsers className="text-3xl text-blue-600" />
            <div>
              <p className="text-gray-500">Students Count</p>
              <h3 className="text-xl font-semibold">{course.studentsCount}</h3>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 p-5 rounded-xl flex gap-4">
          <FaInfoCircle className="text-2xl text-blue-600 mt-1" />

          <p className="text-gray-700">
            This page uses <b>useParams()</b> to read the course ID from the URL
            and display the selected course details.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;