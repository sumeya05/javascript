

function speedDetector(speed) {
  const speedLimit = 70;
  const kmPerDemeritPoint = 5;

  if (speed < speedLimit) {
    return "Ok";
  } else {
    const points = Math.floor((speed - speedLimit) / kmPerDemeritPoint);
    if (points > 12) {
      return `Points: ${points}. License suspended`;
    }
    return `Points: ${points}`;
  }
}

// Example usage:
const prompt = require("prompt-sync")();
const speed = parseFloat(prompt("Enter the car's speed (km/h): "));
console.log(speedDetector(speed));
