async function chainedPromisesAsync() {
  const firstPromise = await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("1 second");
    }, 1000);
  });
  

  const secondPromise = await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("2 seconds");
    }, 2000);
  });
  

  const thirdPromise = await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("3 seconds");
    }, 3000);
  });
  
  console.log(firstPromise, secondPromise, thirdPromise);
}

chainedPromisesAsync();