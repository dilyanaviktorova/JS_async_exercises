let stopWatchInterval;  
let saveTimeInterval;    
let elapsedTime = 0;   


function startStopWatch() {
    console.log("Stopwatch started");

   
    stopWatchInterval = setInterval(() => {
        elapsedTime++;
        console.log(`Elapsed time: ${elapsedTime} ${elapsedTime === 1 ? "second" : "seconds"}`);
    }, 1000);

    
    saveTimeInterval = setInterval(() => {
        saveElapsedTime(elapsedTime);
    }, 5000);
}


function stopStopWatch() {
    clearInterval(stopWatchInterval);  
    clearInterval(saveTimeInterval);   
    stopWatchInterval = null;
    saveTimeInterval = null;
    elapsedTime = 0;
    console.log("Stopwatch stopped");
}

function saveElapsedTime(time) {
    console.log(`Elapsed time saved: ${time}`);
}