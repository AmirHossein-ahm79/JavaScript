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
const ordersList = document.querySelector(".orders-list");
const totalOrders = document.querySelector(".total-orders");
const totalSales = document.querySelector(".total-sales");
const productsSold = document.querySelector(".products-sold");
const searchInput = document.querySelector(".search-input");
const statusFilter = document.querySelector(".status-filter");
const sortButton = document.querySelector(".sort-button");
const orderForm = document.querySelector(".order-form");
const customerInput = document.querySelector("#customer-input");
const productSelect = document.querySelector("#product-select");
const quantityInput = document.querySelector("#quantity-input");
const amountInput = document.querySelector("#amount-input");
const emptyMessage = document.querySelector(".empty-message");
const ordersCount = document.querySelector(".orders-count");
const formMessage = document.querySelector(".form-message");

let isSortedAscending = false;

const getProduct = (productId) => products.find((product) => product.id === productId);
const getUserName = (userName) =>
  userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const getRandomStatus = () => {
  const allStatus = ["pending", "delivered", "processing"];
  const getRandInt = () => Math.floor(Math.random() * allStatus.length);
  return allStatus[getRandInt()];
};

const updateSummary = function () {
  totalOrders.textContent = orders.length;
  totalSales.textContent = `$${orders.reduce((total, order) => total + order.amount, 0).toFixed(2)}`;
  productsSold.textContent = orders.reduce((total, order) => total + order.quantity, 0);
};

const defineDeleteOrderListeners = function () {
  ordersList.querySelectorAll(".delete-button").forEach((btn) => {
    btn.addEventListener("click", function () {
      const orderId = Number(this.dataset.id);
      const orderIndex = orders.findIndex((order) => order.id === orderId);

      if (orderIndex !== -1) {
        orders.splice(orderIndex, 1);
        updateUI();
      }
    });
  });
};

const renderOrders = function (ordersToRender) {
  ordersList.innerHTML = "";

  // checks whether at least one order exists in the current result.
  const hasOrders = ordersToRender.some((order) => order.id);
  emptyMessage.hidden = hasOrders;

  ordersToRender.forEach((order) => {
    const product = getProduct(order.productId);
    const html = `
      <tr>
      <td>#${order.id}</td>
      <td>
        <span class="customer-cell"
          ><span class="customer-username">${getUserName(order.customer)}</span
          >${order.customer}</span
        >
      </td>
      <td>${product.name}</td>
      <td>${order.quantity}</td>
      <td class="amount-cell">$${order.amount}</td>
      <td><span class="status status-${order.status}">${order.status}</span></td>
      <td>
        <button class="delete-button" data-id="${order.id}" aria-label="Delete order ${order.id}">
          <i class="bxf bx-trash-1"></i>
        </button>
      </td>
    </tr>`;

    ordersList.insertAdjacentHTML("beforeend", html);
  });

  defineDeleteOrderListeners();
  ordersCount.textContent = `Showing ${ordersToRender.length} of ${orders.length} orders`;
};

const renderProductOptions = function () {
  const options = products.map((product) => `<option value=${product.id}>${product.name}</option>`);
  productSelect.insertAdjacentHTML("beforeend", options.join(""));
};

// Add order
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const customer = customerInput.value.trim();
  const productId = Number(productSelect.value);
  const selectedProduct = getProduct(productId);
  const quantity = Number(quantityInput.value);
  const unitPrice = Number(amountInput.value) || selectedProduct.price;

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
    amount: Number((quantity * unitPrice).toFixed(2)),
    status: getRandomStatus(),
    quantity,
  };

  orders.unshift(newOrder);
  orderForm.reset();
  customerInput.blur();
  productSelect.blur();
  quantityInput.blur();
  amountInput.blur();
  formMessage.textContent = "Order added successfully.";

  // reset search, and any sort to see the new order on top
  isSortedAscending = false;
  sortButton.innerHTML = `<i class="bxf bx-chevrons-up-down"></i>`;
  searchInput.value = "";
  statusFilter.value = "all";
  updateUI();
});

// Search orders based on status
const searchOrders = function (searchTerm, status) {
  const matchedOrders = orders.filter((order) => {
    const product = getProduct(order.productId);
    const isMatchSearch =
      order.customer.toLowerCase().includes(searchTerm) ||
      product.name.toLowerCase().includes(searchTerm) ||
      String(order.id).includes(searchTerm);

    const isMatchStatus = status === "all" || order.status === status;
    return isMatchSearch && isMatchStatus;
  });

  return matchedOrders;
};

// Sort orders based on amount
const sortOrders = (orders) => orders.sort((a, b) => a.amount - b.amount);

const updateOrdersView = function (sort = false) {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;
  let matchedOrders = searchOrders(searchTerm, selectedStatus);
  matchedOrders = sort ? sortOrders(matchedOrders) : matchedOrders;
  renderOrders(matchedOrders);
};

const updateUI = function () {
  updateSummary();
  updateOrdersView(isSortedAscending);
};

// Search and Status filter
searchInput.addEventListener("input", () => updateOrdersView(isSortedAscending));
statusFilter.addEventListener("change", () => updateOrdersView(isSortedAscending));

// Toggle sorting by amount
sortButton.addEventListener("click", () => {
  isSortedAscending = !isSortedAscending;
  sortButton.innerHTML = isSortedAscending
    ? `<i class="bxf bx-chevron-up"></i>`
    : `<i class="bxf bx-chevrons-up-down"></i>`;
  updateOrdersView(isSortedAscending);
});

// First Render
renderProductOptions();
updateUI();
