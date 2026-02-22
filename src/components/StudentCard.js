import React from "react";

function StudentCard({ student, buttonText, onClick }) {
  return (
    <div className="card">
      <div className="student-info">
        <h3>{student.name}</h3>
        <p>{student.roll}</p>
      </div>

      <button onClick={onClick}>{buttonText}</button>
    </div>
  );
}

export default StudentCard;