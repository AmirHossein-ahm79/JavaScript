"use strict";

// Initial data
const products = [
  { id: 1, name: "Wireless Headphones", price: 129.99 },
  { id: 2, name: "Running Shoes", price: 79.5 },
  { id: 3, name: "Travel Backpack", price: 249.0 },
  { id: 4, name: "Smart Watch", price: 199.99 },
  { id: 5, name: "Laptop Stand", price: 49.99 },
];

let orders = [
  {
    id: 1001,
    customer: "Alice Brown",
    productId: 1,
    amount: 129.99,
    status: "pending",
    quantity: 1,
  },
  {
    id: 1002,
    customer: "John Doe",
    productId: 2,
    amount: 79.5,
    status: "delivered",
    quantity: 1,
  },
  {
    id: 1003,
    customer: "Sarah Smith",
    productId: 3,
    amount: 249.0,
    status: "processing",
    quantity: 1,
  },
  {
    id: 1004,
    customer: "Mike Johnson",
    productId: 4,
    amount: 199.99,
    status: "delivered",
    quantity: 1,
  },
  {
    id: 1005,
    customer: "Emma Wilson",
    productId: 5,
    amount: 49.99,
    status: "pending",
    quantity: 1,
  },
  {
    id: 1006,
    customer: "David Miller",
    productId: 1,
    amount: 259.98,
    status: "processing",
    quantity: 2,
  },
];

// DOM elements
const ordersList = document.querySelector("#orders-list");
const totalOrders = document.querySelector("#total-orders");
const totalSales = document.querySelector("#total-sales");
const productsSold = document.querySelector("#products-sold");
const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");
const sortButton = document.querySelector("#sort-button");
const orderForm = document.querySelector("#order-form");
const customerInput = document.querySelector("#customer-input");
const productSelect = document.querySelector("#product-select");
const quantityInput = document.querySelector("#quantity-input");
const amountInput = document.querySelector("#amount-input");
const emptyMessage = document.querySelector("#empty-message");
const ordersCount = document.querySelector("#orders-count");
const formMessage = document.querySelector("#form-message");

let isSortedAscending = false;

const getProduct = (productId) => products.find((product) => product.id === productId);

const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// Build the product select options from the products array.
const renderProductOptions = function () {
  const options = products.map(
    (product) => `<option value="${product.id}">${product.name}</option>`,
  );
  productSelect.insertAdjacentHTML("beforeend", options.join(""));
};

const updateSummary = function () {
  const sales = orders.reduce((total, order) => total + order.amount, 0);
  const sold = orders.reduce((total, order) => total + order.quantity, 0);

  totalOrders.textContent = orders.length;
  totalSales.textContent = `$${sales}`;
  productsSold.textContent = sold;
};

const renderOrders = function (ordersToRender) {
  ordersList.innerHTML = "";

  // some() checks whether at least one order exists in the current result.
  const hasOrders = ordersToRender.some((order) => order.id);
  emptyMessage.hidden = hasOrders;

  ordersToRender.forEach((order) => {
    const product = getProduct(order.productId);
    const html = `
      <tr>
        <td>#${order.id}</td>
        <td><span class="customer-cell"><span class="customer-initials">${getInitials(order.customer)}</span>${order.customer}</span></td>
        <td>${product.name}</td>
        <td>${order.quantity}</td>
        <td class="amount-cell">$${order.amount}</td>
        <td><span class="status status-${order.status}">${order.status}</span></td>
        <td><button class="delete-button" data-id="${order.id}" aria-label="Delete order ${order.id}"><i class="bxf bx-trash-1"></i></button></td>
      </tr>`;
    ordersList.insertAdjacentHTML("beforeend", html);
  });

  ordersCount.textContent = `Showing ${ordersToRender.length} of ${orders.length} orders`;
};

const updateOrdersView = function () {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedStatus = statusFilter.value;

  let visibleOrders = orders.filter((order) => {
    const product = getProduct(order.productId);
    const matchesSearch =
      order.customer.toLowerCase().includes(searchTerm) ||
      product.name.toLowerCase().includes(searchTerm) ||
      String(order.id).includes(searchTerm);
    const matchesStatus = selectedStatus === "all" || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  // Sort a copy; do not mutate the original orders array.
  if (isSortedAscending) {
    visibleOrders = visibleOrders.slice().sort((a, b) => a.amount - b.amount);
  }

  renderOrders(visibleOrders);
};

const updateUI = function () {
  updateSummary();
  updateOrdersView();
};

// Add order
orderForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const customer = customerInput.value.trim();
  const productId = Number(productSelect.value);
  const selectedProduct = products.find((product) => product.id === productId);
  const quantity = Number(quantityInput.value);
  const enteredAmount = amountInput.value.trim();
  const unitPrice = enteredAmount === "" ? selectedProduct?.price : Number(enteredAmount);

  if (
    !customer ||
    !selectedProduct ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    !Number.isFinite(unitPrice) ||
    unitPrice <= 0
  ) {
    formMessage.textContent = "Please complete all fields with valid values.";
    return;
  }

  const newOrder = {
    id: orders.length ? Math.max(...orders.map((order) => order.id)) + 1 : 1001,
    customer,
    productId,
    amount: unitPrice * quantity,
    status: "pending",
    quantity,
  };

  orders.unshift(newOrder);
  orderForm.reset();
  customerInput.blur();
  formMessage.textContent = "Order added successfully.";

  isSortedAscending = false;
  sortButton.textContent = "↕";
  updateUI();
});

// Search and status filter
searchInput.addEventListener("input", updateOrdersView);
statusFilter.addEventListener("change", updateOrdersView);

// Toggle sorting by order amount
sortButton.addEventListener("click", function () {
  isSortedAscending = !isSortedAscending;
  sortButton.innerHTML = isSortedAscending
    ? `<i class="bxf bx-chevron-up"></i>`
    : `<i class="bxf bx-chevrons-up-down"></i>`;
  updateOrdersView();
});

// Event delegation: remove the selected order.
ordersList.addEventListener("click", function (e) {
  const deleteButton = e.target.closest(".delete-button");
  if (!deleteButton) return;

  const orderId = Number(deleteButton.dataset.id);
  const orderIndex = orders.findIndex((order) => order.id === orderId);

  if (orderIndex !== -1) {
    orders.splice(orderIndex, 1);
    updateUI();
  }
});

// First render
renderProductOptions();
updateUI();

// ----------------------------------------------
// Explanations

// Array Methods

// SLICE (Start, End)
// const numbers = [10, 20, 30, 40, 50];

// console.log(numbers.slice(1));
// console.log(numbers.slice(1, 3));
// console.log(numbers.slice(-2));
// console.log(numbers.slice(0, -2));
// console.log(numbers.slice());
// console.log([...numbers]);

// SPLICE (Start, deleteCount, item1, item2,...)
// console.log(numbers.splice(2));
// console.log(numbers.splice(-1));
// console.log(numbers.splice(2, 2));
// Add New Elements
// numbers.splice(1, 0, 11, 12, 13)
// Replace Some Elements
// console.log(numbers.splice(-2, 1, 41));
// console.log(numbers.splice(1, 2, 21, 31));
// console.log(numbers);

// JOIN (Separator)
// const skills = ["HTML", "CSS", "JavaScript", "Python"];
// console.log(skills.join(' | '));

// REVERSE
// const letters = ["a", "b", "c", "d", "e"];
// const reversed = letters.reverse();
// console.log(letters);
// console.log(reversed);

// CONCAT: Array1.concat(Array2, Arrat3, ...)
// const classA = ["Ali", "Sara", "Reza"];
// const classB = ["John", "Mike", "David"];
// const allStudents = classA.concat(classB);
// Or
// const allStudents = [...classA, ...classB];
// console.log(allStudents);

// AT: (index)
// const fruits = ["Apple", "Banana", "Orange", "Mango"];
// console.log(fruits.at(0));
// console.log(fruits.at(-1));

// Other Ways
// console.log(fruits[0]);
// console.log(fruits[fruits.length - 1]);

// forEach: (callback(element, index, array ))
// const fruits = ["Apple", "Banana", "Orange", "Mango"];
// fruits.forEach(function (fruit, index) {
//   console.log(index, fruit);
// });

// With (for of) loop
// for (const [index, fruit] of fruits.entries()) {
//   console.log(index, fruit);
// }

/*
- forEach() runs a function for each array element.
- forEach() does not change the original array by itself.
- You cannot use break or continue inside forEach().
- forEach() Also works on sets and maps
*/
