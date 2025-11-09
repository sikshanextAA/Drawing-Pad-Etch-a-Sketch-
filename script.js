// --- DOM Elements ---
const canvas = document.getElementById('drawing-canvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('color-picker');
const penSizeSlider = document.getElementById('pen-size');
const penSizeDisplay = document.getElementById('pen-size-display');
const eraserBtn = document.getElementById('eraser-btn');
const clearBtn = document.getElementById('clear-btn');

// --- Canvas Setup ---
// Set canvas dimensions
canvas.width = 800;
canvas.height = 600;

// Default context settings
ctx.strokeStyle = '#000000'; // Default color
ctx.lineWidth = 5;          // Default size
ctx.lineCap = 'round';      // Makes the lines smoother
ctx.lineJoin = 'round';

// --- State Variables ---
let isDrawing = false;
let isErasing = false;
let lastX = 0;
let lastY = 0;
let lastColor = '#000000'; // Store color when switching to eraser

// --- Drawing Function ---

/**
 * Draws a line from (lastX, lastY) to the current mouse position.
 * @param {MouseEvent} e - The mouse event.
 */
function draw(e) {
    if (!isDrawing) return; // Stop the function if mouse is not down

    // Set the color and line width from the current context state
    ctx.beginPath();
    // Start from
    ctx.moveTo(lastX, lastY);
    // Go to
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();

    // Update the last position
    [lastX, lastY] = [e.offsetX, e.offsetY];
}

// --- Event Handlers ---

// Start drawing
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
});

// Draw while moving
canvas.addEventListener('mousemove', draw);

// Stop drawing
canvas.addEventListener('mouseup', () => isDrawing = false);
canvas.addEventListener('mouseout', () => isDrawing = false); // Stop if mouse leaves canvas

// --- Toolbar Controls ---

// Change Color
colorPicker.addEventListener('change', (e) => {
    lastColor = e.target.value;
    ctx.strokeStyle = e.target.value;
    // Deactivate eraser when a new color is chosen
    isErasing = false;
    eraserBtn.classList.remove('active');
});

// Change Pen Size
penSizeSlider.addEventListener('input', (e) => {
    const size = e.target.value;
    ctx.lineWidth = size;
    penSizeDisplay.textContent = size;
});

// Clear Canvas
clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Toggle Eraser
eraserBtn.addEventListener('click', () => {
    isErasing = !isErasing;
    eraserBtn.classList.toggle('active');

    if (isErasing) {
        // Save the current color before switching to white
        lastColor = ctx.strokeStyle;
        ctx.strokeStyle = '#ffffff'; // Eraser is just drawing in white
    } else {
        // Switch back to the last used color
        ctx.strokeStyle = lastColor;
    }
});