import { Link } from "react-router-dom";
import { FaClock, FaUserTie, FaDollarSign, FaTrash, FaEye } from "react-icons/fa";

function CourseCard({ course, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl duration-300 p-6 border border-gray-100">

      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-blue-900">
          {course.title}
        </h2>

        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
          course.status === "Open"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}>
          {course.status}
        </span>
      </div>

      <div className="space-y-3 text-gray-600 mb-6">
        <p className="flex items-center gap-2">
          <FaUserTie className="text-blue-600" />
          {course.instructor}
        </p>

        <p className="flex items-center gap-2">
          <FaClock className="text-blue-600" />
          {course.duration}
        </p>

        <p className="flex items-center gap-2">
          <FaDollarSign className="text-blue-600" />
          {course.price}
        </p>
      </div>

      <div className="flex gap-3">
        <Link
          to={`/courses/${course.id}`}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 duration-300"
        >
          <FaEye />
          View Details
        </Link>

        <button
          onClick={() => onDelete(course.id)}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 duration-300"
        >
          <FaTrash />
          Delete
        </button>
      </div>

    </div>
  );
}

export default CourseCard;