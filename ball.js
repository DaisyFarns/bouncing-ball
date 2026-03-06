const canvas = document.getElementById("ballFrame");

let context = canvas.getContext("2d");

console.log("Ball!");

let gravity_acceliration = 0.15

let ball = {
  x: 40,
  y: 100,
  xVelocity: 2.5,
  yVelocity: -6,
  colour: "red",
  radius: 10,
  beingDragged: false,

  elasticity: 0.9,
  friction: 0.9,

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
    this.yVelocity += gravity_acceliration;
  }
}

console.log(canvas.width, canvas.height);

addEventListener("mousemove", handleMouse);
addEventListener("mousedown", handleMouse);
addEventListener("mouseup", handleMouse);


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

  console.log(correct_x, correct_y, event.buttons);
  
  // Event.buttons % 2 == 1 when the left mouse button is pressed
  const left_button = event.buttons % 2 === 1;
  if (((correct_x && correct_y) || ball.beingDragged) && left_button) {
    console.log("Dragged!");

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
