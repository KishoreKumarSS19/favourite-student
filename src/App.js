import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";
import { StudentProvider } from "./context/StudentContext";
import "./App.css";

function App() {
  return (
    <StudentProvider>

      <nav className="nav">
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Students
        </NavLink>

        <NavLink
          to="/favourites"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Favourites
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/favourites" element={<FavouriteStudents />} />
      </Routes>

    </StudentProvider>
  );
}

export default App;