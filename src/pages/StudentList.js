import React, { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";

const students = [
  { id: 1, name: "Geto", roll: "ECE101" },
  { id: 2, name: "Maki", roll: "ECE102" },
  { id: 3, name: "Gojo", roll: "ECE103" },
  { id: 4, name: "Zenin", roll: "ECE104" }
];

function StudentList() {

  const { addFavourite, favourites } = useContext(StudentContext);

  return (
    <div className="container">
      <h1>All Students</h1>

      {students.map(student => {
        const alreadyAdded = favourites.some(f => f.id === student.id);

        return (
          <StudentCard
            key={student.id}
            student={student}
            buttonText={alreadyAdded ? "Added ✓" : "Add to Favourite"}
            onClick={() => addFavourite(student)}
          />
        );
      })}
    </div>
  );
}

export default StudentList;