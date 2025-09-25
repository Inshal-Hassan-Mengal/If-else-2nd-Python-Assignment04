var speed = 45;

if (speed < 30) {
  console.log("Too slow");
} else if (speed <= 60) {
  console.log("Safe speed");
} else if (speed <= 100) {
  console.log("Speeding");
} else {
  console.log("Dangerously fast");
}










var daysLate = 7;
var fine = 0;

if (daysLate === 0) {
  fine = 0;
} else if (daysLate <= 5) {
  fine = daysLate * 1;
} else if (daysLate <= 10) {
  fine = daysLate * 2;
} else {
  fine = daysLate * 5;
}

console.log("$" + fine);









var age = 20;
var hasTicket = true;

if (age >= 18 && hasTicket === true) {
  console.log("Allowed to enter");
} else {
  console.log("Not allowed to enter");
}





var battery = 55;

if (battery >= 80) {
  console.log("Fully charged");
} else if (battery >= 50) {
  console.log("Good battery");
} else if (battery >= 20) {
  console.log("Low battery");
} else {
  console.log("Charge now!");
}













var customerType = "Student";
var age = 25;

if (customerType === "Student") {
  console.log("20% discount");
} else if (age >= 60) {
  console.log("30% discount");
} else {
  console.log("No discount");
}







var temp = 15;

if (temp < 10) {
  console.log("Heavy jacket");
} else if (temp <= 20) {
  console.log("Sweater");
} else if (temp <= 30) {
  console.log("T-shirt");
} else {
  console.log("Light clothes");
}







var activityLevel = "Moderate";

if (activityLevel === "Sedentary") {
  console.log("2L");
} else if (activityLevel === "Moderate") {
  console.log("2.5L");
} else if (activityLevel === "Active") {
  console.log("3L+");
} else {
  console.log("Unknown activity level");
}











var mark1 = 45;
var mark2 = 70;
var mark3 = 38;

if (mark1 >= 40 && mark2 >= 40 && mark3 >= 40) {
  console.log("Pass");
} else {
  console.log("Fail");
}








var hour = 20;

if (hour >= 6 && hour <= 17) {
  console.log("Light Mode");
} else {
  console.log("Dark Mode");
}











var hour = 9;

if (hour >= 6 && hour <= 10) {
  console.log("Breakfast");
} else if (hour >= 12 && hour <= 14) {
  console.log("Lunch");
} else if (hour >= 18 && hour <= 21) {
  console.log("Dinner");
} else {
  console.log("Snack");
}
