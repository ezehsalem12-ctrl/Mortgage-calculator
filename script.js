const mortgageRequired = document.getElementById("mortgageRequired");
const repaymentPeriod = document.getElementById("repaymentPeriod");
const interestRate = document.getElementById("interestRate");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

// declare a function and add event listener to it
calculateBtn.addEventListener("click", function () {
  const principal = parseFloat(mortgageRequired.value);

  const months = parseFloat(repaymentPeriod.value) * 12;

  const monthlyRate = parseFloat(interestRate.value) / 100 / 12;

  //   clear previous error style
  result.classList.remove("error");

  //   check if input are valid numbers
  if (isNaN(principal) || isNaN(months) || isNaN(monthlyRate)) {
    result.textContent = "please fill in all fields correctly.";
    result.classList.add("error");
    return;
  }

  //   check if any number is less than 0 or equal to 0
  if (principal <= 0 || months <= 0 || monthlyRate <= 0) {
    result.textContent = "All numbers must be greater than 0.";
    result.classList.add("error");
    return;
  }
  //   remove error styling if calculation is valid
  result.classList.remove("error");
  const monthlyPayment =
    (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

  result.textContent = "Monthly payment: $" + monthlyPayment.toFixed(2);
});
