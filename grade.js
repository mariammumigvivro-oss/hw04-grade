// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
}
// continue the chain here
 else if (score >= 85) {
  grade = "B";
} else if (score >= 60) {
  grade = "C";
} else if (score >= 51) {
  grade = "D";
} else if (score >= 50) {
  grade = "E";
} else {
  grade = "F";
}
const result = score >= 51 ? "passed" : "not passed";


switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;

  case "B":
    console.log("Good job!");
    break;

  case "C":
    console.log("Well done!");
    break;

  case "D":
    console.log("You passed!");
    break;

  case "E":
    console.log("You failed.");
    break;

  case "F":
    console.log("You failed.");
    break;

  default:
    console.log("Unknown grade.");
}
console.log(result);
console.log("Grade:", grade);