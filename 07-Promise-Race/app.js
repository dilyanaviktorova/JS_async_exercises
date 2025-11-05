function racePromise() {
    
    let firstPromise = new Promise((resolve, reject) => {

        setTimeout(()=>{
           resolve("first Promise")
        }, 5000)
    });

    let secondPromise = new Promise((resolve, reject) => {

        setTimeout(()=>{
           resolve("second Promise")
        }, 1000)
    });

    let thirdPromise = new Promise((resolve, reject) => {

        setTimeout(()=>{
           resolve("third Promise")
        }, 2000)
    });

    Promise.race([firstPromise, secondPromise, thirdPromise]) 
    .then((result) => {
        console.log(`The ${result} was the fastest one`);
    })
}

racePromise();