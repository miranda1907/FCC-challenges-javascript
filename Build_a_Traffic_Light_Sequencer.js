const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 }
  ]
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 }
  ]
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 }
  ]
};

const config4 = {
  fault: false,
  phases: []
};

function runSequence(config, cycles) {

  if (config['phases'].length === 0) {
        console.log('No phases found')
        return
  }

  if  (config.fault === true) {
      console.log("Faulted phase!")
      return
  }     

   let i = 0; 

   while (i < cycles) {

      for (let line of config.phases) {
        if (line.duration <= 0) {
          console.log('Invalid phase detected')
          
        } else {
          console.log(`Switching to ${line.color} for ${line.duration} s`)
          
        }    
      }
   i++ 
   }
}

function generateTimeline(config, cycles){
  const durationArray = []

  let time = 0;

  for (let i = 0; i < cycles; i++) {
    
    for (let line of config.phases) {
      time += line.duration
      durationArray.push(time)
    } 
   }
  return durationArray
}

console.log(runSequence(config1, 1))
console.log(runSequence(config1, 2))
console.log(runSequence(config2, 1))
console.log(runSequence(config3, 2))
console.log(runSequence(config4, 5))

console.log(generateTimeline(config1, 1))
console.log(generateTimeline(config1, 2))
console.log(generateTimeline(config2, 2))
console.log(generateTimeline(config3, 1))
console.log(generateTimeline(config4, 1))
