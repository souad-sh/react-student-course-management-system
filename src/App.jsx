import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Students from "./pages/Students";
import AddCourse from "./pages/AddCourse";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CourseDetails from "./pages/CourseDetails";

import ProtectedRoute from "./routes/ProtectedRoute";


function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-10">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/courses" element={<Courses />} />

          <Route path="/courses/:id" element={<CourseDetails />} />

          <Route path="/students" element={<Students />} />

          <Route path="/add-course" element={<AddCourse />} />

          <Route path="/login" element={<Login />} />

          <Route
             path="/dashboard"
                 element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                 }
          />

        </Routes>

      </main>

      <Footer />

    </div>
  );
}

export default App;