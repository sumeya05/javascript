function calculateNetSalary(basicSalary, benefits) {
  const grossSalary = basicSalary + benefits;

  // NSSF - Assume 6% of gross (up to KES 18,000 per new rates)
  const nssfDeduction = Math.min(grossSalary * 0.06, 1080);

  // NHIF Deductions - Based on provided table
  const nhifDeduction = getNHIFDeduction(grossSalary);

  // PAYE Tax (Simplified 2021 KRA brackets)
  const payee = calculatePAYE(grossSalary - nssfDeduction);

  const netSalary = grossSalary - nssfDeduction - nhifDeduction - payee;

  return {
    grossSalary,
    nssfDeduction,
    nhifDeduction,
    payee,
    netSalary,
  };
}

function getNHIFDeduction(salary) {
  if (salary <= 5999) return 150;
  if (salary <= 7999) return 300;
  if (salary <= 11999) return 400;
  if (salary <= 14999) return 500;
  if (salary <= 19999) return 600;
  if (salary <= 24999) return 750;
  if (salary <= 29999) return 850;
  if (salary <= 34999) return 900;
  if (salary <= 39999) return 950;
  if (salary <= 44999) return 1000;
  if (salary <= 49999) return 1100;
  if (salary <= 59999) return 1200;
  if (salary <= 69999) return 1300;
  if (salary <= 79999) return 1400;
  if (salary <= 89999) return 1500;
  if (salary <= 99999) return 1600;
  return 1700;
}

function calculatePAYE(taxableIncome) {
  let tax = 0;

  if (taxableIncome <= 24000) {
    tax = taxableIncome * 0.1;
  } else if (taxableIncome <= 32333) {
    tax = 24000 * 0.1 + (taxableIncome - 24000) * 0.25;
  } else {
    tax = 24000 * 0.1 + 8333 * 0.25 + (taxableIncome - 32333) * 0.3;
  }

  return tax;
}

// Example usage:
const prompt = require("prompt-sync")();
const basicSalary = parseFloat(prompt("Enter basic salary: "));
const benefits = parseFloat(prompt("Enter benefits: "));

const result = calculateNetSalary(basicSalary, benefits);
console.log(result);
