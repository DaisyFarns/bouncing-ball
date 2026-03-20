console.log("Hii from threads");

addEventListener("mousemove", handleMouseMovement);

let ab = new ArrayBuffer(4);
let semiphore = new Uint32Array(ab);

async function handleMouseMovement(event) {

  if (Atomics.load(semiphore, 0) !== 0) {
    console.log("Thread running");
    let new_value = Atomics.add(semiphore, 0, 1) + 1;

    while (true) {
      let promise  = new Promise((resolve) => {
        setTimeout(resolve, 50);
      })

      await promise
        .then();

      let semiphore_value = Atomics.load(semiphore, 0);

      if (Atomics.load(semiphore, 0) === 0) {
        // Loop can end, no more waiting threads
        break;
      }

      if (semiphore_value > new_value) {
        Atomics.sub(semiphore, 0, 1);
        return 
      }
      
    }

    console.log("Loop ended");
  }

  Atomics.store(semiphore, 0, 1);
  
  console.log("Starting!");

  counter = 0;
  while (true) {
    let promise  = new Promise((resolve) => {
      setTimeout(resolve, 50);
    })

    await promise
      .then();

    counter += 1;
    if (counter === 60) {
      break;
    }

    if (Atomics.load(semiphore, 0) === 2) {
      console.log("Thread killed");
      Atomics.store(semiphore, 0, 0);
      return
    }
    
  }

  console.log(event.x, event.y);

  Atomics.store(semiphore, 0, 0);
}
