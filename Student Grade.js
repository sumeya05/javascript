

function generateGrade(marks) {
  if (marks > 100 && marks < 0) {
    return "Invalid marks. Please enter a number between 0 and 100.";
  }

  if (marks > 79) return "A";
  if (marks >= 60) return "B";
  if (marks >= 49) return "C";
  if (marks >= 40) return "D";
  return "E";
}

// Example usage:
const prompt = require('prompt-sync')(); 
const marks = parseInt(prompt("Enter student marks (0-100): "));
console.log("Grade:", generateGrade(marks));



