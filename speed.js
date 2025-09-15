function speedDetector() {
    const speed = parseInt(prompt("Enter car speed (km/h):"));
    
    if (isNaN(speed) || speed < 0) {
        console.log("Invalid entry.");
        return;
    }

    const speedLimit = 70;
    const kmPerPoint = 5;

    if (speed <= speedLimit) {
        console.log("Ok");
    } else {
        const points = Math.floor((speed - speedLimit) / kmPerPoint);
        if (points > 12) {
            console.log("License suspended");
        } else {
            console.log("Points:", points);
        }
    }
}

speedDetector();
