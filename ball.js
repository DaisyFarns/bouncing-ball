const canvas = document.getElementById("ballFrame");

let canvas_pos = {
  x: canvas.getBoundingClientRect().x,
  y: canvas.getBoundingClientRect().y,
}

console.log(canvas_pos);

let elasticityInput ={
  slider: document.getElementById("elasticitySlider"),
    text: document.getElementById("elasticityValueText")
}

let frictionInput ={
  slider: document.getElementById("frictionSlider"),
    text: document.getElementById("frictionValueText")
}

let gravityInput ={
  slider: document.getElementById("gravitySlider"),
    text: document.getElementById("gravityValueText")
}

// Set default slider values

const slider_defaults = {
  elasticity: 70,
  friction: 70,
  gravity: 100
}

elasticityInput.slider.value = slider_defaults.elasticity;
frictionInput.slider.value = slider_defaults.friction;
gravityInput.slider.value = slider_defaults.gravity;

let context = canvas.getContext("2d");

const default_gravity = 0.15;

let mouse_info = {
  x: 0,
  y: 0,
  left_button_down: false,
  movementX: 0,
  movementY: 0,
}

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

    handleMouseMovements();
  }
}

// When slider changes, run this function

elasticityInput.slider.oninput = function() {
  console.log("elasticity:", elasticityInput.slider.value);
  ball.elasticity = elasticityInput.slider.value / 100;
  elasticityInput.text.textContent = `Elasticity: ${ball.elasticity}`;
  adjust_text(elasticityInput.text, ball.elasticity);
}

frictionInput.slider.oninput = function() {
  console.log("friction:", frictionInput.slider.value);
  ball.friction = frictionInput.slider.value / 100;
  frictionInput.text.textContent = `Friction: ${ball.friction}`;
  adjust_text(frictionInput.text, ball.friction);
}

gravityInput.slider.oninput = function() {
  let new_gravity = default_gravity * gravityInput.slider.value / 100;
  console.log(`Gravity: ${new_gravity}`);
  ball.gravity_acceliration = new_gravity;
  gravityInput.text.textContent = `Gravity ${
    Math.round(100 * ball.gravity_acceliration / default_gravity)
  }%`
}


// Sets text colour to orange when value is 1, and dark red when more than
// that
function adjust_text(text, value) {
  if (value < 1) {
    text.style.color = "black";
    console.log("black");
  } else if (value === 1) {
    console.log("orange");
    text.style.color = "#C78100";
  } else if (value > 1) {
    text.style.color = "#C00000"
    console.log("red");
  } else {
    console.warn("Incorrect value:", value);
  }
}

// Set defaults

elasticityInput.slider.oninput();
frictionInput.slider.oninput();
gravityInput.slider.oninput();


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
  context.strokeStyle = ball.colour;
  context.fillStyle = ball.colour;
  context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2, false);
  // context.stroke();
  context.fill();

  // console.log("Next Frame");

  ball.move();
}


function handleMouse(event) {
  // console.log(event.clientX, event.clientY);
  // console.log(event.movementY, event.movementY);

  // MouseEvent.buttons % 2 === 1 when the left mouse button is pressed
  mouse_info.left_button_down = left_button = event.buttons % 2 === 1;
  mouse_info.x = event.x;
  mouse_info.y = event.y;
  mouse_info.movementX = event.movementX;
  mouse_info.movementY = event.movementY;
}

function handleMouseMovements() {
 
  let correct_x = Math.abs(mouse_info.x - ball.x - canvas_pos.x) < ball.radius;
  let correct_y = Math.abs(mouse_info.y - ball.y - canvas_pos.y) < ball.radius;

  // console.log(correct_x, correct_y, event.buttons);

  if (
      ((correct_x && correct_y) || ball.beingDragged)
      &&
      mouse_info.left_button_down
  ) {
    console.log("Dragged!");

    ball.x = mouse_info.x - canvas_pos.x;
    ball.y = mouse_info.y - canvas_pos.y;
    ball.xVelocity = mouse_info.movementX;
    ball.yVelocity = mouse_info.movementY;
    ball.beingDragged = true;

  } else if (!mouse_info.left_button_down) {
    ball.beingDragged = false;
  } else {

  }
  
}

animate();
