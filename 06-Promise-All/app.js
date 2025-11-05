function allPromise() {
    let firstPromise = new Promise ((resolve, reject) => {
          
        setTimeout(()=> {
            resolve("1 second");
        }, 1000)
          
    })

     let secondPromise = new Promise ((resolve, reject) => {
          
        setTimeout(()=> {
            resolve("2 seconds");
        }, 2000)
          
    })

     let thirdPromise = new Promise ((resolve, reject) => {
          
        setTimeout(()=> {
            resolve("3 seconds");
        }, 3000)
          
    });

    Promise.all([firstPromise, secondPromise, thirdPromise])
    .then((result) => console.log(result))
}

allPromise();