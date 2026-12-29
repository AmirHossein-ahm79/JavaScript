// Select story chapters, header indicator, and background layer
const chapters = document.querySelectorAll(".chapter");
const activeLabel = document.getElementById("active-chapter");
const bgLayer = document.getElementById("bg-layer");

// 1. Define observer options
const options = {
  root: null, // Use the browser viewport
  threshold: 0.5, // Trigger when 50% of the element is visible
};

// 2. Define the callback function
const handleIntersection = (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Show the card with CSS animation
      entry.target.classList.add("is-visible");

      // Update header title and background photo from data attributes
      activeLabel.textContent = entry.target.dataset.title;
      if (entry.target.dataset.bg) {
        bgLayer.style.backgroundImage = `url("${entry.target.dataset.bg}")`;
      }
    } else {
      // Hide card when leaving viewport
      entry.target.classList.remove("is-visible");
    }
  });
};

// 3. Create and attach the observer
const storyObserver = new IntersectionObserver(handleIntersection, options);
chapters.forEach((chapter) => storyObserver.observe(chapter));
