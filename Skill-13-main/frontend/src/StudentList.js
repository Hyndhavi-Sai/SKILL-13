import axios from "axios";
import { useEffect, useState } from "react";

function StudentList({ refresh }) {
  const [students, setStudents] = useState([]);

  const fetchStudents = () => {
    axios.get("/students")
      .then(res => setStudents(res.data));
  };

  useEffect(() => {
    fetchStudents();
  }, [refresh]);

  const deleteStudent = (id) => {
    axios.delete(`/students/${id}`)
      .then(() => fetchStudents());
  };

  return (
    <div>
      {students.map(s => (
        <div key={s.id}>
          {s.name} - {s.course}
          <button onClick={() => deleteStudent(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;