const canvas = document.getElementById("ballFrame");

let elasticitySlider = document.getElementById("elasticitySlider");
let frictionSlider = document.getElementById("frictionSlider");
let gravitySlider = document.getElementById("gravitySlider");

console.info(elasticitySlider);
console.info(frictionSlider);
console.info(gravitySlider);

// Set default slider values

const slider_defaults = {
  elasticity: 70,
  friction: 70,
  gravity: 100
}

elasticitySlider.value = slider_defaults.elasticity;
frictionSlider.value = slider_defaults.friction;
gravitySlider.value = slider_defaults.gravity;

let context = canvas.getContext("2d");

const default_gravity = 0.15;

let ball = {
  x: 40,
  y: 100,
  xVelocity: 5,
  yVelocity: -6,
  colour: "red",
  radius: 10,
  beingDragged: false,
  gravity_acceliration: 0.15,

  elasticity: 0.7,
  friction: 0.7,

  move() {

    if (!this.beingDragged) {
      this.x += this.xVelocity;
      this.y += this.yVelocity;
    }    

    const hit_left = (this.x - this.radius < 0);
    const hit_right = (this.x + this.radius > canvas.width);
    const hit_top = (this.y - this.radius < 0);
    const hit_bottom = (this.y + this.radius > canvas.height);

    if (hit_left || hit_right) {
      this.xVelocity *= -1 * this.elasticity;
      this.yVelocity *= this.friction;

      if (hit_left) this.x = 0 + this.radius;
      else if (hit_right) this.x = canvas.width- this.radius;
    }

    if (hit_bottom || hit_top) {
      this.yVelocity *= -1 * this.elasticity;
      this.xVelocity *= this.friction;

      if (hit_top) this.y = 0 + this.radius;
      if (hit_bottom) this.y = canvas.height - this.radius;
    }

    if (!this.beingDragged)
    this.yVelocity += this.gravity_acceliration;

    // console.log(this.x, this.y);
    // console.log(this.xVelocity, this.yVelocity);
  }
}

// When slider changes, run this function
elasticitySlider.oninput = function() {
  console.log("elasticity:", elasticitySlider.value);
  ball.elasticity = elasticitySlider.value / 100;
}

frictionSlider.oninput = function() {
  console.log("friction:", frictionSlider.value);
  ball.friction = frictionSlider.value / 100;
}

gravitySlider.oninput = function() {
  let new_gravity = default_gravity * gravitySlider.value / 100;
  console.log(`Gravity: ${new_gravity}`);
  ball.gravity_acceliration = new_gravity;
}

// Set defaults

elasticitySlider.oninput();
frictionSlider.oninput();
gravitySlider.oninput();


console.log(canvas.width, canvas.height);

// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
//
// Mouse events reading
// https://developer.mozilla.org/en-US/docs/Web/API/Element/mousemove_event
addEventListener("mousemove", handleMouse);
addEventListener("mousedown", handleMouse);
addEventListener("mouseup", handleMouse);

// All possible events
// https://tutorial.eyehunts.com/js/javascript-event-listeners-list/

function animate() {
  requestAnimationFrame(animate);

  context.clearRect(0, 0, canvas.width, canvas.height);

  context.beginPath();
  context.strokeStyle = "red";
  context.fillStyle = "red";
  context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2, false);
  // context.stroke();
  context.fill();

  // console.log("Next Frame");

  ball.move();
}

function handleMouse(event) {
  // console.log(event.clientX, event.clientY);
  // console.log(event.movementY, event.movementY);

  const offset = -ball.radius;

  let correct_x = Math.abs(event.clientX + offset - ball.x) < ball.radius;
  let correct_y = Math.abs(event.clientY + offset - ball.y) < ball.radius;

  // console.log(correct_x, correct_y, event.buttons);
  
  // MouseEvent.buttons % 2 == 1 when the left mouse button is pressed
  const left_button = event.buttons % 2 === 1;

  if (((correct_x && correct_y) || ball.beingDragged) && left_button) {
    // console.log("Dragged!");

    ball.x = event.clientX + offset;
    ball.y = event.clientY + offset;
    ball.xVelocity = event.movementX;
    ball.yVelocity = event.movementY;
    ball.beingDragged = true;

  } else if (event.buttons % 2 === 0) {
    ball.beingDragged = false;
  }
}

animate();
