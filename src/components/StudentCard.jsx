import { FaEnvelope, FaGraduationCap, FaUser, FaTrash } from "react-icons/fa";

function StudentCard({ student, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl duration-300 p-6 border border-gray-100">

      <div className="flex items-center gap-4 mb-5">
        <div className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center">
          <FaUser className="text-2xl" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-blue-900">
            {student.name}
          </h2>

          <p className="text-gray-500">
            {student.age} years old
          </p>
        </div>
      </div>

      <div className="space-y-3 text-gray-600 mb-6">
        <p className="flex items-center gap-2">
          <FaEnvelope className="text-blue-600" />
          {student.email}
        </p>

        <p className="flex items-center gap-2">
          <FaGraduationCap className="text-blue-600" />
          {student.major}
        </p>
      </div>

      <button
        onClick={() => onDelete(student.id)}
        className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 duration-300"
      >
        <FaTrash />
        Delete Student
      </button>
    </div>
  );
}

export default StudentCard;