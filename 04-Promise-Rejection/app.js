function promiseRejection() {

    new Promise ((resolve, reject) => {
        setTimeout(()=> {
          reject(new Error("Something goes wrong"))
        }, 1000);
    })

    .catch((error) => {console.log(error)});
}

promiseRejection();