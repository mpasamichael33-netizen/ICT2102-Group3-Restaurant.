
"use strict";

// ==========================================
// 1. VARIABLES, DATA TYPES AND MENU ITEMS
// ==========================================

const restaurantName = "Kaliro Taste Restaurant";
const currency = "UGX";

const menuItems = [
  {
    name: "Matooke & beef",
    description: "Matooke with beef stew",
    price: 35000,
    priceLabel: "35,000"
  },
  {
    name: "Chicken luwombo",
    description: "Chicken and vegetables steamed in banana leaf",
    price: 55000,
    priceLabel: "55,000"
  },
  {
    name: "Fish & matooke",
    description: "Fish stew with matooke and vegetables",
    price: 45000,
    priceLabel: "45,000"
  },
  {
    name: "Ugandan rolex",
    description: "Egg and vegetables rolled in chapati",
    price: 20000,
    priceLabel: "20,000"
  },
  {
    name: "Katogo",
    description: "Matooke and potatoes in stew",
    price: 25000,
    priceLabel: "25,000"
  },
  {
    name: "Soft drinks",
    description: "Soda, water or juice",
    price: 20000,
    priceLabel: "20,000"
  },
  {
    name: "Beer",
    description: "Local or imported bottle",
    price: 30000,
    priceLabel: "30,000"
  },
  {
    name: "Wine",
    description: "Glass of house wine",
    price: 45000,
    priceLabel: "45,000"
  },
  {
    name: "Spirits / cocktails",
    description: "Selected spirits or mixed drinks",
    price: 60000,
    priceLabel: "60,000–100,000"
  }
];

// ==========================================
// 2. FUNCTIONS
// ==========================================

// Function to format money
function formatMoney(amount) {
  return currency + " " + amount.toLocaleString("en-UG");
}

// Function with parameters to calculate total price
function calculateSubtotal(itemPrice, quantity) {
  return itemPrice * quantity;
}

// Function to display menu items using a loop
function displayMenu() {
  const tableBody = document.querySelector(".price-table tbody");

  if (!tableBody) return;

  tableBody.replaceChildren();

  menuItems.forEach(function(item) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("th");
    nameCell.scope = "row";
    nameCell.textContent = item.name;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = item.description;

    const priceCell = document.createElement("td");
    priceCell.textContent = item.priceLabel;

    row.append(nameCell, descriptionCell, priceCell);
    tableBody.appendChild(row);
  });
}

// Function to fill the food selection list
function populateMenuSelect() {
  const menuSelect = document.getElementById("menu-item");

  if (!menuSelect) return;

  menuItems.forEach(function(item, index) {
    const option = document.createElement("option");

    option.value = String(index);
    option.textContent = item.name + " - " + item.priceLabel + " UGX";

    menuSelect.appendChild(option);
  });
}

// Function to get selected menu item
function getSelectedMenuItem() {
  const menuSelect = document.getElementById("menu-item");

  if (!menuSelect || menuSelect.value === "") {
    return null;
  }

  const index = Number(menuSelect.value);

  if (!Number.isInteger(index) ||
      index < 0 ||
      index >= menuItems.length) {
    return null;
  }

  return menuItems[index];
}

// ==========================================
// 3. DOM MANIPULATION AND ORDER CALCULATION
// ==========================================

function updateOrderPreview() {
  const preview = document.getElementById("order-preview");
  const quantityInput = document.getElementById("quantity");

  if (!preview || !quantityInput) return;

  const selectedItem = getSelectedMenuItem();
  const quantity = Number(quantityInput.value);

  // Conditional statements
  if (!selectedItem) {
    preview.textContent =
      "Please select a food item to calculate your order.";
    return;
  }

  if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 100) {
    preview.textContent =
      "Please enter a quantity between 1 and 100.";
    return;
  }

  const total = calculateSubtotal(selectedItem.price, quantity);

  preview.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = "Your order estimate";

  const itemText = document.createElement("p");
  itemText.textContent = "Selected item: " + selectedItem.name;

  const priceText = document.createElement("p");
  priceText.textContent =
    "Price per item: " + formatMoney(selectedItem.price);

  const quantityText = document.createElement("p");
  quantityText.textContent = "Quantity: " + quantity;

  const totalText = document.createElement("h3");
  totalText.textContent = "Estimated total: " + formatMoney(total);

  preview.append(
    heading,
    itemText,
    priceText,
    quantityText,
    totalText
  );
}

// ==========================================
// 4. MOBILE NAVIGATION
// ==========================================

function setupMobileNavigation() {
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("main-navigation");

  if (!menuButton || !navigation) return;

  // Click event
  menuButton.addEventListener("click", function() {
    const isOpen = navigation.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
  });

  // Close menu after clicking a navigation link
  navigation.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰ Menu";
    });
  });
}

// ==========================================
// 5. FORM DATA AND EMAIL FUNCTION
// ==========================================

function getFormValues(form) {
  const values = {};

  const formData = new FormData(form);

  for (const [key, value] of formData.entries()) {
    if (values[key]) {
      if (!Array.isArray(values[key])) {
        values[key] = [values[key]];
      }

      values[key].push(value);
    } else {
      values[key] = value;
    }
  }

  return values;
}

function openEmailDraft(emailAddress, subject, message) {
  const mailtoLink =
    "mailto:" + emailAddress +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(message);

  window.location.href = mailtoLink;
}

// ==========================================
// 6. ORDER FORM VALIDATION AND SUBMISSION
// ==========================================

function setupOrderForm() {
  const orderForm = document.getElementById("order-form");

  if (!orderForm) return;

  orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Check required HTML form fields
    if (!orderForm.checkValidity()) {
      orderForm.reportValidity();
      return;
    }

    const name = orderForm.elements["name"].value.trim();
    const email = orderForm.elements["email"].value.trim();
    const phone = orderForm.elements["phone"].value.trim();

    const selectedItem = getSelectedMenuItem();
    const quantity = Number(
      document.getElementById("quantity").value
    );

    // Validate customer name
    if (name.length < 2) {
      alert("Please enter a valid customer name.");
      return;
    }

    // Validate food selection
    if (!selectedItem) {
      alert("Please select a food item.");
      return;
    }

    // Validate quantity
    if (!Number.isInteger(quantity) ||
        quantity <= 0 ||
        quantity > 100) {
      alert("Quantity must be between 1 and 100.");
      return;
    }

    const total = calculateSubtotal(
      selectedItem.price,
      quantity
    );

    const values = getFormValues(orderForm);

    const message =
      "NEW ORDER / BOOKING ENQUIRY\n\n" +
      "Restaurant: " + restaurantName + "\n" +
      "Customer name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Phone: " + phone + "\n" +
      "Request: " + values.request + "\n" +
      "Food item: " + selectedItem.name + "\n" +
      "Quantity: " + quantity + "\n" +
      "Price per item: " + formatMoney(selectedItem.price) + "\n" +
      "Estimated total: " + formatMoney(total) + "\n" +
      "Service: " + (values.service || "Not selected") + "\n" +
      "Food preferences: " + (values.preference || "None") + "\n" +
      "Preferred date: " + (values.date || "Not specified") + "\n" +
      "Additional details: " + (values.details || "None");

    const note = orderForm.querySelector(".form-note");

    if (note) {
      note.textContent =
        "Your order summary is ready. Your email application will open.";
    }

    // Open email application
    openEmailDraft(
      orderForm.dataset.mailto,
      "Restaurant Order / Booking Enquiry",
      message
    );

    // Display order confirmation
    alert(
      "Thank you, " + name + "!\n\n" +
      "Your order summary has been prepared.\n" +
      "Estimated total: " + formatMoney(total) +
      "\n\nPlease send the email to complete your enquiry."
    );
  });
}

// ==========================================
// 7. FEEDBACK FORM VALIDATION
// ==========================================

function setupFeedbackForm() {
  const feedbackForm = document.getElementById("feedback-form");

  if (!feedbackForm) return;

  feedbackForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!feedbackForm.checkValidity()) {
      feedbackForm.reportValidity();
      return;
    }

    const values = getFormValues(feedbackForm);

    const message =
      "RESTAURANT WEBSITE FEEDBACK\n\n" +
      "Name: " + (values.name || "Anonymous") + "\n" +
      "Rating: " + values.rating + "\n" +
      "Topics: " + (values.topic || "Not specified") + "\n" +
      "Comments: " + values.comments + "\n" +
      "Wants follow-up: " + (values.followup || "No") + "\n" +
      "Contact: " + (values.contact || "Not provided");

    const note = feedbackForm.querySelector(".form-note");

    if (note) {
      note.textContent =
        "Thank you for your feedback. Your email application will open.";
    }

    openEmailDraft(
      feedbackForm.dataset.mailto,
      "Kaliro Taste Restaurant Feedback",
      message
    );
  });
}

// ==========================================
// 8. INPUT AND CHANGE EVENTS
// ==========================================

function setupOrderEvents() {
  const menuSelect = document.getElementById("menu-item");
  const quantityInput = document.getElementById("quantity");
  const calculateButton = document.getElementById("calculate-order");

  // Change event
  if (menuSelect) {
    menuSelect.addEventListener("change", updateOrderPreview);
  }

  // Input event
  if (quantityInput) {
    quantityInput.addEventListener("input", updateOrderPreview);
  }

  // Click event
  if (calculateButton) {
    calculateButton.addEventListener("click", updateOrderPreview);
  }
}

// ==========================================
// 9. FOOTER YEAR
// ==========================================

function updateFooterYear() {
  const yearElement = document.getElementById("year");

  if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.textContent = currentYear;
  }
}

// ==========================================
// 10. INITIALISE THE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

  displayMenu();

  populateMenuSelect();

  setupMobileNavigation();

  setupOrderEvents();

  setupOrderForm();

  setupFeedbackForm();

  updateFooterYear();

  console.log(
    restaurantName + ": JavaScript loaded successfully."
  );

});
