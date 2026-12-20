function Fail({ student, grade }) {
  return (
    <div>
      <h2>{student.name}</h2>
      <p>Marks: {student.marks}</p>
      <p>Grade: {grade}</p>
      <h3>Result: Fail</h3>
    </div>
  );
}

export default Fail;
