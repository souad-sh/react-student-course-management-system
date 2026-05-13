import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import { getCourses } from "../services/api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch {
        setError("Failed to load courses.");
      }
    }

    loadCourses();
  }, []);

  function handleDelete(id) {
    const updatedCourses = courses.filter((course) => course.id !== id);
    setCourses(updatedCourses);
  }

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">
          Courses
        </h1>

        <p className="text-gray-600 text-lg">
          View and manage all available courses in the system.
        </p>
      </div>

      {error && (
        <p className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
          {error}
        </p>
      )}

      {courses.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow-md text-center">
          <p className="text-gray-600 text-xl">No courses available.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;