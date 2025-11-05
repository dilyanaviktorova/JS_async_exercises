function saveRemainingTime(time) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Remaining time saved: ${time} seconds`);
            resolve();
        }, 1000);
    });
}

async function startCountdown() {
    const userInput = prompt("Enter the number of seconds for the countdown:");
    let timeLeft = parseInt(userInput);

    if (isNaN(timeLeft) || timeLeft <= 0) {
        console.log("Please enter a valid number of seconds.");
        return;
    }

    console.log(`Countdown started from ${timeLeft} seconds`);

    const countdownInterval = setInterval(async () => {
        timeLeft--;
        if (timeLeft >= 0) {
            console.log(`Time left: ${timeLeft} seconds`);
        }
        if (timeLeft === 0) {
            clearInterval(countdownInterval);
            console.log("Countdown finished");
            await saveRemainingTime(0);
        }
    }, 1000);

}