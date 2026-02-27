import { useState, useEffect } from "react";
import "./App.css";
import "./welcome.css";

function App() {
  const [showHome, setShowHome] = useState(true);

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [python, setPython] = useState("");
  const [java, setJava] = useState("");
  const [html, setHtml] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/students");
    const data = await res.json();
    setStudents(data);
  };

  const addStudent = async () => {
    if (!name || !python || !java || !html) {
      alert("Please fill all fields");
      return;
    }

    const total = Number(python) + Number(java) + Number(html);
    const average = (total / 3).toFixed(2);
    const result = average >= 50 ? "Pass" : "Fail";

    const studentData = {
      name,
      python,
      java,
      html,
      total,
      average,
      result
    };

    await fetch("http://localhost:5000/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(studentData)
    });

    alert("Student saved!");
    fetchStudents();

    setName("");
    setPython("");
    setJava("");
    setHtml("");
  };

  // ✅ Welcome Page
  if (showHome) {
    return (
      <div className="welcome">
        <h1>Welcome to Student Result App 🎓</h1>
        <button onClick={() => setShowHome(false)}>
          Enter
        </button>
      </div>
    );
  }

  // ✅ Main Page
  return (
    <>
      <div className="container">
        <h2>Student Result</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Python Marks"
          value={python}
          onChange={(e) => setPython(e.target.value)}
        />

        <input
          type="number"
          placeholder="Java Marks"
          value={java}
          onChange={(e) => setJava(e.target.value)}
        />

        <input
          type="number"
          placeholder="HTML Marks"
          value={html}
          onChange={(e) => setHtml(e.target.value)}
        />

        <button onClick={addStudent}>Submit</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Total</th>
            <th>Average</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={index}>
              <td>{s.name}</td>
              <td>{s.total}</td>
              <td>{s.average}</td>
              <td style={{ color: s.result === "Pass" ? "green" : "red" }}>
                {s.result}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
