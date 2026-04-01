// Get the button and title from the HTML
const button = document.getElementById('color-button');
const title = document.getElementById('main-title');

// List of colors
const colors = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#FFE933'];

// When the button is clicked
button.addEventListener('click', function() {
    // Pick a random color
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Change the title color
    title.style.color = randomColor;
    
    // Change the text
    title.innerText = "You clicked the button!";
});
add script.js
