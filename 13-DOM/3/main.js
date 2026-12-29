"use strict";

const output = document.getElementById("output");
const hoverBox = document.getElementById("hover-box");
const propBtn = document.getElementById("prop-btn");
const listenerBtn = document.getElementById("listener-btn");

// Helper function to update the UI text
const logEvent = (message) => {
  output.textContent = message;
};

// --- Event: mouseenter (and mouseleave to reset) ---
hoverBox.addEventListener("mouseenter", () => {
  hoverBox.classList.add("active");
  logEvent("Mouse entered the box!");
});

hoverBox.addEventListener("mouseleave", () => {
  hoverBox.classList.remove("active");
  logEvent("Mouse left the box.");
});

// --- 1. Inline HTML Event Handler ---
function handleInline() {
  logEvent("Triggered via HTML onclick attribute");
}

// --- 2. DOM Property Event Handler ---
propBtn.onclick = function () {
  logEvent("Triggered via element.onclick property");
};

// --- 3. addEventListener (Recommended) ---
listenerBtn.addEventListener("click", () => {
  logEvent("Triggered via addEventListener");
});

// Demonstrates that addEventListener allows multiple handlers
listenerBtn.addEventListener("click", () => {
  console.log("Second listener executed on the same button!");
});
