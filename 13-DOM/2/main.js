"use strict";

const section2 = document.querySelector("#section-2");
const section3 = document.querySelector("#section-3");

const btnToS2 = document.querySelector("#btn-to-s2");
const btnToS3 = document.querySelector("#btn-to-s3");
const btnLog = document.querySelector("#btn-log");
const btnTop = document.querySelector("#btn-top");

// 1. Log coordinates and viewport size
btnLog.addEventListener("click", (e) => {
  // Position and size relative to the visible screen (viewport)
  const s2Coords = section2.getBoundingClientRect();
  console.log("getBoundingClientRect:", s2Coords);

  console.log("btn position:", e.target.getBoundingClientRect());

  // Total pixels scrolled from the top-left of the page
  // Deprecated Way
  console.log("pageXOffset / pageYOffset:", window.pageXOffset, window.pageYOffset);

  // New Way
  console.log("scrollX / scrollY:", window.scrollX, window.scrollY);

  // Visible viewport width and height (excluding scrollbars)
  console.log(
    "clientHeight / clientWidth:",
    document.documentElement.clientWidth,
    document.documentElement.clientHeight,
  );
});

// 2. Classic smooth scroll: scrollTo()
btnToS2.addEventListener("click", () => {
  const s2Coords = section2.getBoundingClientRect();

  // Add current scroll offset to get absolute position from the top of the document
  window.scrollTo({
    left: s2Coords.left + window.pageXOffset,
    top: s2Coords.top + window.pageYOffset,
    behavior: "smooth",
  });
});

// 3. Modern smooth scroll: scrollIntoView()
btnToS3.addEventListener("click", () => {
  // Browser handles the math automatically
  section3.scrollIntoView({ behavior: "smooth" });
});

// 4. Back to top
btnTop.addEventListener("click", () => {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: "smooth",
  });
});
