import { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";

function AddCourse() {
  const [course, setCourse] = useState({
    title: "",
    instructor: "",
    duration: "",
    price: "",
    description: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setCourse({
      ...course,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      course.title === "" ||
      course.instructor === "" ||
      course.duration === "" ||
      course.price === "" ||
      course.description === ""
    ) {
      setError("All fields are required.");
      setSuccess("");
      return;
    }

    if (Number(course.price) <= 0) {
      setError("Price must be greater than 0.");
      setSuccess("");
      return;
    }

    console.log("New Course:", course);

    setSuccess("Course added successfully!");
    setError("");

    setCourse({
      title: "",
      instructor: "",
      duration: "",
      price: "",
      description: ""
    });
  }

  return (
    <div className="max-w-3xl mx-auto">

      <div className="mb-8 text-center">
        <FaPlusCircle className="text-5xl text-blue-600 mx-auto mb-4" />

        <h1 className="text-4xl font-bold text-blue-900">
          Add New Course
        </h1>

        <p className="text-gray-600 mt-3">
          Fill in the form below to add a new course.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-md p-8 space-y-5"
      >

        {error && (
          <p className="bg-red-100 text-red-700 p-4 rounded-lg">
            {error}
          </p>
        )}

        {success && (
          <p className="bg-green-100 text-green-700 p-4 rounded-lg">
            {success}
          </p>
        )}

        <div>
          <label className="block font-semibold mb-2">Course Title</label>
          <input
            type="text"
            name="title"
            value={course.title}
            onChange={handleChange}
            placeholder="Enter course title"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Instructor</label>
          <input
            type="text"
            name="instructor"
            value={course.instructor}
            onChange={handleChange}
            placeholder="Enter instructor name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Duration</label>
          <input
            type="text"
            name="duration"
            value={course.duration}
            onChange={handleChange}
            placeholder="Example: 30 Hours"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Price</label>
          <input
            type="number"
            name="price"
            value={course.price}
            onChange={handleChange}
            placeholder="Enter course price"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Description</label>
          <textarea
            name="description"
            value={course.description}
            onChange={handleChange}
            placeholder="Enter course description"
            rows="5"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 duration-300"
        >
          Add Course
        </button>

      </form>
    </div>
  );
}

export default AddCourse;