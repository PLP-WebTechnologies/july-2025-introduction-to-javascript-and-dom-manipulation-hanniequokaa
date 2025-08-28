// VARIABLES
let yarnColors = ["Pink", "White", "Lavender", "Mint", "Sky Blue"]; // array
let favoriteStitch = "Double Crochet";
let isShopOpen = true; // boolean

// FUNCTION
function greetVisitor(name) {
    return `Hello ${name}! Welcome to Moraa's Crochet Page 🧶✨`;
}

// Calling the function and showing the greeting
let userName = prompt("What’s your name?");
if (userName) {
    alert(greetVisitor(userName));
}

// CONDITIONAL
if (isShopOpen) {
    console.log("Our crochet shop is open! Browse and enjoy 🛒");
} else {
    console.log("Sorry, we’re closed. Come back tomorrow!");
}

// LOOP
// Display available yarn colors in the console
console.log("Available yarn colors:");
for (let i = 0; i < yarnColors.length; i++) {
    console.log(`- ${yarnColors[i]}`);
}

// DOM MANIPULATION
yarnColors.forEach(color => {
    let li = document.createElement("li");
    li.textContent = color;
    colorsList.appendChild(li);
});

// Insert into an existing section (e.g., a div with id="yarn-section")
document.getElementById("yarn-section").appendChild(colorsList);

// EVENT LISTENER
document.getElementById("theme-btn").addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    alert("Theme switched! 🌓");
});
