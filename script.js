/*
  Kaliro Taste Restaurant
  ICT 2102 - Client-side JavaScript practical assignment
  Group 3: Restaurant
*/

// 1. Variables, constants and an array of menu objects
const restaurantName = "Kaliro Taste Restaurant";
const currency = "UGX";
const menuItems = [
  { name: "Matooke & beef", price: 35000, description: "Matooke with beef stew" },
  { name: "Chicken luwombo", price: 55000, description: "Chicken and vegetables steamed in banana leaf" },
  { name: "Fish & matooke", price: 45000, description: "Fish stew with matooke and vegetables" },
  { name: "Ugandan rolex", price: 20000, description: "Egg and vegetables rolled in chapati" },
  { name: "Katogo", price: 25000, description: "Matooke and potatoes in a hearty stew" },
  { name: "Soft drinks", price: 20000, description: "Soda, water or juice" },
  { name: "Beer", price: 30000, description: "Local or imported bottle" },
  { name: "Wine", price: 45000, description: "Glass of house wine" },
  { name: "Spirits / cocktails", price: 60000, description: "Selected spirits or mixed drinks" }
];

const orderForm = document.getElementById("order-form");
const menuSelect = document.getElementById("menu-item");
const quantityInput = document.getElementById("quantity");
const orderPreview = document.getElementById("order-preview");
const menuTableBody = document.querySelector(".price-table tbody");
const menuToggle = document.getElementById("menu-toggle");
const mainNavigation = document.getElementById("main-navigation");

// 2. Format an amount in Ugandan shillings
function formatMoney(amount) {
  return `${currency} ${Number(amount).toLocaleString("en-UG")}`;
}

// 3. Function with parameters and a returned calculation result
function calculateSubtotal(itemPrice, quantity) {
  return itemPrice * quantity;
}

// 4. Use a loop to display the menu items and prices in the existing price table
function displayMenu() {
  // Replace the sample static rows with rows generated from the JavaScript array.
  menuTableBody.replaceChildren();

  menuItems.forEach(function (item) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("th");
    nameCell.scope = "row";
    nameCell.textContent = item.name;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = item.description;

    const priceCell = document.createElement("td");
    priceCell.textContent = formatMoney(item.price);

    row.append(nameCell, descriptionCell, priceCell);
    menuTableBody.appendChild(row);
  });
}

// 5. Use a loop to add the available menu items to the order form
function populateMenuSelect() {
  menuItems.forEach(function (item) {
    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = `${item.name} — ${formatMoney(item.price)}`;
    menuSelect.appendChild(option);
  });
}

// 6. Find the selected menu object from the array
function getSelectedMenuItem() {
  return menuItems.find(function (item) {
    return item.name === menuSelect.value;
  });
}

// 7. DOM manipulation: show selected item, quantity and estimated total
function updateOrderPreview() {
  const selectedItem = getSelectedMenuItem();
  const quantity = Number(quantityInput.value);

  if (!selectedItem) {
    orderPreview.innerHTML =
      "<h3>Your order estimate</h3><p>Please select a food item.</p>";
    return;
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    orderPreview.innerHTML =
      "<h3>Your order estimate</h3><p class='form-note'>Enter a quantity greater than zero.</p>";
    return;
  }

  const subtotal = calculateSubtotal(selectedItem.price, quantity);
  orderPreview.innerHTML = `
    <h3>Order estimate</h3>
    <p><strong>Selected item:</strong> ${selectedItem.name}</p>
    <p><strong>Price per item:</strong> ${formatMoney(selectedItem.price)}</p>
    <p><strong>Quantity:</strong> ${quantity}</p>
    <p><strong>Estimated total:</strong> ${formatMoney(subtotal)}</p>
  `;
}

// 8. Read values from text fields, select boxes and selected checkboxes/radio buttons
function valuesFor(form, fieldName) {
  return Array.from(form.querySelectorAll(`[name="${fieldName}"]`))
    .filter(function (field) {
      return !["checkbox", "radio"].includes(field.type) || field.checked;
    })
    .map(function (field) {
      return field.value.trim();
    })
    .filter(Boolean)
    .join(", ");
}

// 9. Build the email message for the restaurant enquiry
function openEmailDraft(form, subject, extraLines = []) {
  const fieldNames = [...new Set(
    Array.from(form.elements)
      .map(function (field) { return field.name; })
      .filter(Boolean)
  )];

  const messageLines = fieldNames.map(function (fieldName) {
    return `${fieldName.replaceAll("_", " ")}: ${valuesFor(form, fieldName) || "Not provided"}`;
  });

  messageLines.push(...extraLines);
  const body = messageLines.join("\n");
  const mailto = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  form.querySelector(".form-note").textContent =
    "Your email app should open with the message. Review it and press Send to deliver your enquiry.";
  window.location.href = mailto;
}

// 10. Responsive mobile navigation: open and close the menu
menuToggle.addEventListener("click", function () {
  const isOpen = mainNavigation.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕ Close menu" : "☰ Menu";
});

// Close the mobile menu after a visitor chooses a navigation link
mainNavigation.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNavigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰ Menu";
  });
});

// 11. Click event: calculate the order total when the button is clicked
document.getElementById("calculate-order").addEventListener("click", updateOrderPreview);

// 12. Input and change events: update the order estimate as the visitor makes a choice
quantityInput.addEventListener("input", updateOrderPreview);
menuSelect.addEventListener("change", updateOrderPreview);

// 13. Form submit event and JavaScript validation for the order form
orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // HTML required/type/min attributes are checked as well as these JavaScript checks.
  if (!orderForm.reportValidity()) {
    return;
  }

  const customerName = orderForm.elements.name.value.trim();
  const selectedItem = getSelectedMenuItem();
  const quantity = Number(quantityInput.value);

  if (customerName === "") {
    orderForm.elements.name.setCustomValidity("Please enter your name.");
    orderForm.elements.name.reportValidity();
    orderForm.elements.name.setCustomValidity("");
    return;
  }

  if (!selectedItem) {
    menuSelect.setCustomValidity("Please select a menu item.");
    menuSelect.reportValidity();
    menuSelect.setCustomValidity("");
    return;
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    quantityInput.setCustomValidity("Quantity must be a whole number greater than zero.");
    quantityInput.reportValidity();
    quantityInput.setCustomValidity("");
    return;
  }

  // Comparison and arithmetic operators are used to calculate the total.
  const total = calculateSubtotal(selectedItem.price, quantity);
  const confirmation = `Thank you, ${customerName}. Your request for ${quantity} × ${selectedItem.name} has been prepared. Estimated total: ${formatMoney(total)}.`;
  orderPreview.innerHTML = `<h3>Order request prepared</h3><p>${confirmation}</p><p>Our team will follow up after receiving your email.</p>`;

  openEmailDraft(orderForm, "Kaliro Taste order or booking enquiry", [
    `Selected menu item: ${selectedItem.name}`,
    `Quantity: ${quantity}`,
    `Estimated total: ${formatMoney(total)}`
  ]);
});

// 14. Submit and validate the feedback form too
const feedbackForm = document.getElementById("feedback-form");
feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!feedbackForm.reportValidity()) {
    return;
  }

  const comments = feedbackForm.elements.comments.value.trim();
  const rating = feedbackForm.elements.rating.value;

  if (comments.length < 3 || rating === "") {
    feedbackForm.querySelector(".form-note").textContent =
      "Please choose a rating and enter a comment of at least three characters.";
    return;
  }

  openEmailDraft(feedbackForm, "Kaliro Taste website feedback");
});

// 15. Set the current year in the footer using the DOM
document.getElementById("year").textContent = new Date().getFullYear();

// 16. Run the page setup when the deferred script is loaded
displayMenu();
populateMenuSelect();
console.log(`${restaurantName}: JavaScript loaded successfully.`);
