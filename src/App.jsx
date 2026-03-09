import { useState, useEffect } from "react";
import * as XLSX from "xlsx";

function App() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  const addStudent = () => {

  if (!name || !email || !age) {
    alert("All fields are required");
    return;
  }
  const emailRegex = /^\S+@\S+\.\S+$/;

if (!emailRegex.test(email)) {
  alert("Please enter a valid email address");
  return;
}

  const newStudent = { name, email, age };

  if (editIndex !== null) {

    const updatedStudents = [...students];
    updatedStudents[editIndex] = newStudent;

    setStudents(updatedStudents);
    setEditIndex(null);

  } else {

    setStudents([...students, newStudent]);

  }

  setName("");
  setEmail("");
  setAge("");
};

const deleteStudent = (index) => {

  if (window.confirm("Are you sure you want to delete this student?")) {
    setStudents(students.filter((_, i) => i !== index));
  }

};

const editStudent = (index) => {

  const student = students[index];

  setName(student.name);
  setEmail(student.email);
  setAge(student.age);

  setEditIndex(index);

};

const downloadExcel = () => {

  const worksheet = XLSX.utils.json_to_sheet(students);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  XLSX.writeFile(workbook, "students.xlsx");

};

  return (
    <div className="container">
      <h1>Students Table</h1>

      <h3>Add Student</h3>

<div className="form-row">
  <input
    placeholder="Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />

  <input
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <input
    placeholder="Age"
    value={age}
    onChange={(e) => setAge(e.target.value)}
  />

  <button onClick={addStudent}>
    {editIndex !== null ? "Update Student" : "Add Student"}
  </button>
</div>

      <hr />
      <button onClick={downloadExcel}>
  Download Excel
</button>

<table className="table">

<thead>
<tr>
<th>Name</th>
<th>Email</th>
<th>Age</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{students.map((student, index) => (
<tr key={index}>

<td>{student.name}</td>
<td>{student.email}</td>
<td>{student.age}</td>

<td className="actions">
<button onClick={() => deleteStudent(index)}>Delete</button>
<button onClick={() => editStudent(index)}>Edit</button>
</td>

</tr>
))}

</tbody>

</table>

    </div>
  );
}

export default App;