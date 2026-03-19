// Get the canvas from HTML
const canvas = document.getElementById("canvas");

// Get drawing area (2D)
const ctx = canvas.getContext("2d");

// Set canvas size to full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Letters used in the rain
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789";

// Turn string into array
const letterArray = letters.split("");

// Size of each letter
const fontSize = 16;

// Number of columns based on screen width
const columns = canvas.width / fontSize;

// Array to store drop positions
const drops = [];

// Start all drops at top
for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

// Function to animate the rain
function draw() {

    // Dark background with slight transparency
    // This creates the trail effect
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Set text color and style
    ctx.fillStyle = "green";
    ctx.font = fontSize + "px Arial";

    // Loop through each column
    for (let i = 0; i < drops.length; i++) {

        // Pick random letter
        const text = letterArray[Math.floor(Math.random() * letterArray.length)];

        // Draw letter on screen
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop when it reaches bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
            drops[i] = 0;
        }

        // Move drop down
        drops[i]++;
    }

    // Repeat animation smoothly
    requestAnimationFrame(draw);
}

// Start animation
draw();

// When window is resized
window.addEventListener("resize", function () {

    // Update canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Recalculate columns
    let newColumns = canvas.width / fontSize;

    // Reset drops array
    drops.length = 0;
    for (let i = 0; i < newColumns; i++) {
        drops[i] = 1;
    }
});