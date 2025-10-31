/*
 * script.js – Simple counter logic for the Counter App
 * ---------------------------------------------------
 * This script manages the counter state and updates the UI.
 * Data flow:
 *   User clicks a button → event listener triggers → state mutation (`count`)
 *   → `updateDisplay()` refreshes the DOM element with the new count.
 */

// Global counter state
let count = 0;

/**
 * Refreshes the displayed count in the UI.
 * It queries the DOM for the counter display element and sets its text content.
 */
function updateDisplay() {
    const display = document.getElementById('counter-display');
    if (display) {
        display.textContent = count;
    }
}

/**
 * Increments the counter and updates the display.
 */
function increment() {
    count += 1;
    updateDisplay();
}

/**
 * Decrements the counter and updates the display.
 */
function decrement() {
    count -= 1;
    updateDisplay();
}

/**
 * Resets the counter to zero and updates the display.
 */
function reset() {
    count = 0;
    updateDisplay();
}

// Attach event listeners once the DOM is fully loaded.
// This ensures that the button elements exist before we query them.
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('increment-btn')?.addEventListener('click', increment);
    document.getElementById('decrement-btn')?.addEventListener('click', decrement);
    document.getElementById('reset-btn')?.addEventListener('click', reset);
    // Initialize the counter display.
    updateDisplay();
});
