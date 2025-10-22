function calculateFactorial() {
  let input = document.getElementById("numberInput").value;
  let output = document.getElementById("output");

  if (input === "" || input < 0) {
    output.textContent = "Please enter a valid non-negative number.";
    return;
  }

  let result = 1;
  for (let i = 1; i <= input; i++) {
    result *= i;
  }

  output.textContent = `${input}! = ${result}`;
}