var num1 = Number(prompt("Enter your first number:"));
var num2 = Number(prompt("Enter your second number:"));

var sum = num1 + num2;
var difference = num1 - num2;
var product = num1 * num2;
var quotient = num2 !== 0 ? num1 / num2 : "Cannot divide by zero!";

alert("Addition: " + sum);
alert("Subtraction: " + difference);
alert("Multiplication: " + product);
alert("Division: " + quotient);


function calculate(operation) {
  let num1 = Number(document.getElementById("num1").value);
  let num2 = Number(document.getElementById("num2").value);
  let result = "";

  if (operation === "add") {
    result = num1 + num2;
  } else if (operation === "subtract") {
    result = num1 - num2;
  } else if (operation === "multiply") {
    result = num1 * num2;
  } else if (operation === "divide") {
    result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero!";
  }

  document.getElementById("result").innerText = "Result: " + result;
}
