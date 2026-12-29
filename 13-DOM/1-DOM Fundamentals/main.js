"use strict";

// Selecting Elements
// console.log(document.documentElement);
// console.log(document.head);
// console.log(document.body);

// console.log(document.getElementById("main-title"));
// console.log(document.querySelector(".subtitle"));
// console.log(document.querySelectorAll(".item"));

// const allButtons = document.getElementsByTagName("button");
// console.log(allButtons);

// console.log(document.getElementsByClassName("item"));

// Creating and Inserting Elements
// const msg = document.createElement("div");
// msg.classList.add("cookie-message");
// msg.textContent = "Cookies are used for Analytics.";
// msg.innerHTML = `Cookies are used for Analytics. <button class="btn btn-close-cookie ">Ok!</button>`;

// const container = document.querySelector(".container");

// container.prepend(msg);
// container.append(msg);
// container.append(msg.cloneNode(true));

// container.before(msg);
// container.after(msg);

// Delete Elements
// document.querySelector(".btn-close-cookie").addEventListener("click", function () {
//   msg.remove();
//   // msg.parentElement.removeChild(msg);
// });

// =========================================

// Styles

const container = document.querySelector(".container");
// container.style.backgroundColor = "lightseagreen";
// container.style.width = "400px";

// console.log(container.style.color);
// console.log(container.style.height);
// console.log(container.style.backgroundColor);

// console.log(getComputedStyle(container));
// console.log(getComputedStyle(container).color);
// console.log(getComputedStyle(container).height);

// container.style.height = Number.parseFloat(getComputedStyle(container).height) + 100 + "px";

// document.documentElement.style.setProperty('--primary-color', 'green')

// Attributes
// const avatar = document.getElementById("avatar");
// console.log(avatar.src);
// console.log(avatar.alt);
// console.log(avatar.className);

// avatar.alt = 'Profile Picture'

// Non-Standard Attribute
// console.log(avatar.quality);
// console.log(avatar.getAttribute('quality'));
// avatar.setAttribute('file-type', 'webp')

// console.log(avatar.src);
// console.log(avatar.getAttribute("src"));

// Data Attributes
// const card = document.querySelector(".card");
// console.log(card.dataset);
// console.log(card.dataset.role);
// console.log(card.dataset.userId);

// Classes
// console.log(card.classList);
// card.classList.add("highlight", "y");
// card.classList.add("hidden");
// card.classList.remove("highlight", "hidden");
// card.classList.toggle("highlight");
// card.classList.contains("highlight");

// It overwrites
// card.className = "card";
