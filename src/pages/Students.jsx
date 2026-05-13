import { useEffect, useState } from "react";
import { FaSearch, FaUserPlus } from "react-icons/fa";
import StudentCard from "../components/StudentCard";
import { getStudents } from "../services/api";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    major: "",
    age: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadStudents() {
      const data = await getStudents();
      setStudents(data);
    }

    loadStudents();
  }, []);

  function handleChange(e) {
    setNewStudent({
      ...newStudent,
      [e.target.name]: e.target.value
    });
  }

  function handleAddStudent(e) {
    e.preventDefault();

    if (
      newStudent.name === "" ||
      newStudent.email === "" ||
      newStudent.major === "" ||
      newStudent.age === ""
    ) {
      setError("All student fields are required.");
      setSuccess("");
      return;
    }

    const studentToAdd = {
      id: Date.now(),
      name: newStudent.name,
      email: newStudent.email,
      major: newStudent.major,
      age: Number(newStudent.age)
    };

    setStudents([...students, studentToAdd]);

    setNewStudent({
      name: "",
      email: "",
      major: "",
      age: ""
    });

    setError("");
    setSuccess("Student added successfully!");
  }

  function handleDeleteStudent(id) {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">
          Students
        </h1>

        <p className="text-gray-600 text-lg">
          View, search, add, and manage students in the system.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Add Student Form */}

        <form
          onSubmit={handleAddStudent}
          className="bg-white rounded-2xl shadow-md p-6 h-fit"
        >
          <div className="flex items-center gap-3 mb-6">
            <FaUserPlus className="text-3xl text-blue-600" />
            <h2 className="text-2xl font-bold text-blue-900">
              Add Student
            </h2>
          </div>

          {error && (
            <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
              {error}
            </p>
          )}

          {success && (
            <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
              {success}
            </p>
          )}

          <div className="space-y-4">
            <input
              type="text"
              name="name"
              value={newStudent.name}
              onChange={handleChange}
              placeholder="Student name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              name="email"
              value={newStudent.email}
              onChange={handleChange}
              placeholder="Student email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              name="major"
              value={newStudent.major}
              onChange={handleChange}
              placeholder="Major"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="number"
              name="age"
              value={newStudent.age}
              onChange={handleChange}
              placeholder="Age"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 duration-300"
            >
              Add Student
            </button>
          </div>
        </form>

        {/* Students List */}

        <div className="lg:col-span-2">

          <div className="bg-white rounded-2xl shadow-md p-5 mb-6 flex items-center gap-3">
            <FaSearch className="text-blue-600" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student by name..."
              className="w-full outline-none text-gray-700"
            />
          </div>

          {filteredStudents.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <p className="text-gray-600 text-xl">
                No students available.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onDelete={handleDeleteStudent}
                />
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Students;