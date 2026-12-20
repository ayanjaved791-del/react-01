import Result from "./components/Result";

function App() {
  const students = [
    { id: 1, name: "Ali", marks: 95 },
    { id: 2, name: "Ahmed", marks: 85 },
    { id: 3, name: "Ayan", marks: 75 },
    { id: 4, name: "Usman", marks: 65 },
    { id: 5, name: "Bilal", marks: 55 },
    { id: 6, name: "Hamza", marks: 35 }
  ];

  return (
    <div>
      <h1>Students Result</h1>
      {students.map((student) => (
        <Result key={student.id} student={student} />
      ))}
    </div>
  );
}

export default App;
