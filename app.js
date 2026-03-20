function string_things() {
  // Comments

  // Printing
  console.log("awa!");

  x = "123" + "abc";
  x = x + 7;  // Automatic string conversion of 7

  console.log(x);

  // Getting the type of an object
  console.log(Object.prototype.toString.call(x));

  t = 5.1;

  // ` (backtick) characters can be used for string interpolation
  console.log(`Look at this number ${t}! WOW!`);

  console.log(`Third character of my name is ${"Daisy"[2]}`);

  // Strings have a .length attribute
  test = "basic string";
  console.log(`Last character of string: ${test[test.length - 1]}`);

  // Doesn't raise any errors

  a = test[20]; // Undefinied

  console.log(a);

  console.log("Nope! No error");
}

function message() {
  console.log("awawawa?");
}

function looping() {
  for (x = 0; x < 10; x++) {
    console.log("Waaa!");
    message();
  }
}

// Difference between null and undefined
// null is *intshinal*
// undefined is not, and is the absense

// Variables created by `let` and `consts`
function vars() {
  let a = 5;
  a += 1;

  let t = "aw";
  t += 1;

  console.log(a, t);
}

function semi_colon() {
  // Spans multiple lines
  console.log("awa"); console.log("hello!");

  x = "567";
}

function equailites() {
  console.log("5" == 5);  // True
  console.log("5" === 5); // False

  // === Checks for equal types. No type convertion
  // === is recommended
  // Not equaility as !== is also recommended
}

function ifs() {
  let x = 0;
  if (x === false) {
    console.log("X is false");
  } else {
    console.log("X is true");
  }

  let y = 7;
  if (y > 0) {
    console.log("y is greater than zero");
  } else if (y === 0) {
    console.log("y is zero!");
  } else {
    console.log("y is less than zero");
  }
}

function recersive_check(x) {
  if (x <= 0) {
    console.log("Hiii! x is zero or negitive")
  }

  recersive_check(x - 1);

  // This can cause an InternalError for too much recursion
}

function test_timeouts() {
  // The argument to the setTimeout function is a function, which takes zero
  // arguments as shown by ()
  setTimeout(() => {
    console.log("Printed after 3 seconds")
  }, 3000);
  console.log("Set up function, but thread still running");
}

// test_timeouts();

// console.log("Hello from app.js");
