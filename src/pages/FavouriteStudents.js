import React, { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";

function FavouriteStudents() {

  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div className="container">
      <h1>Favourite Students</h1>

      {favourites.length === 0 ? (
        <p className="empty">No favourite students added yet</p>
      ) : (
        favourites.map(student => (
          <StudentCard
            key={student.id}
            student={student}
            buttonText="Remove"
            onClick={() => removeFavourite(student.id)}
          />
        ))
      )}
    </div>
  );
}

export default FavouriteStudents;