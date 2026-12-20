import Pass from "./Pass";
import Fail from "./Fail";

function Result({ student }) {
  let grade;

  if (student.marks >= 90) {
    grade = "A";
  } else if (student.marks >= 80) {
    grade = "B";
  } else if (student.marks >= 70) {
    grade = "C";
  } else if (student.marks >= 60) {
    grade = "D";
  } else if (student.marks >= 50) {
    grade = "E";
  } else {
    grade = "F";
  }

  return (
    <div>
      {student.marks >= 50 ? (
        <Pass student={student} grade={grade} />
      ) : (
        <Fail student={student} grade={grade} />
      )}
      <hr />
    </div>
  );
}

export default Result;
