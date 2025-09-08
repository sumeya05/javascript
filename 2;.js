2;
// using if statement, check if a grade is bwn A-E
// the marks shld btwm 0-100
const mark = 158;

if (mark >= 80 && mark <= 100) {
  console.log("Grade: A");
} else if (mark >= 70 && mark < 79) {
  console.log("Grade: B");
} else if (mark >= 60 && mark < 69) {
  console.log("Grade: C");
} else if (mark >= 50 && mark < 59) {
  console.log("Grade: D");
} else if (mark >= 0 && mark<40) {
  console.log("Grade: E");
} else {
  console.log("Invalid mark.");
}

