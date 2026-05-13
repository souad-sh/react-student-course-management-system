import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaGraduationCap, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-600 duration-300";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <FaGraduationCap className="text-3xl text-blue-600" />
          <h1 className="text-3xl font-bold text-blue-600">
            EduManage
          </h1>
        </NavLink>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li><NavLink to="/" className={linkStyle}>Home</NavLink></li>
          <li><NavLink to="/courses" className={linkStyle}>Courses</NavLink></li>
          <li><NavLink to="/students" className={linkStyle}>Students</NavLink></li>
          <li><NavLink to="/add-course" className={linkStyle}>Add Course</NavLink></li>
          <li><NavLink to="/dashboard" className={linkStyle}>Dashboard</NavLink></li>
          <li><NavLink to="/login" className={linkStyle}>Login</NavLink></li>
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl text-blue-600"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <ul className="md:hidden bg-white px-6 pb-5 space-y-4 text-lg font-medium shadow-md">
          <li><NavLink onClick={() => setIsOpen(false)} to="/" className={linkStyle}>Home</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/courses" className={linkStyle}>Courses</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/students" className={linkStyle}>Students</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/add-course" className={linkStyle}>Add Course</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/dashboard" className={linkStyle}>Dashboard</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/login" className={linkStyle}>Login</NavLink></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;