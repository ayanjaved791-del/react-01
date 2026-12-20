function Pass({ student, grade }) {
  return (
    <div>
      <h2>{student.name}</h2>
      <p>Marks: {student.marks}</p>
      <p>Grade: {grade}</p>
      <h3>Result: Pass</h3>
    </div>
  );
}

export default Pass;
