function chainedPromises() {
    console.log("Start");
 
    setTimeout(() => {

            console.log("1");
            setTimeout(()=> {
                console.log("5");
                 setTimeout(()=> {
                    console.log("3");
                 }, 1000)
            },5000)
    }, 1000)

    
}

chainedPromises();