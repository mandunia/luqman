// 1. Select HTML elements from the page
const contactForm = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

// 2. Live character counter
messageInput.addEventListener("input", function () {
  charCount.textContent = `${messageInput.value.length} / 300 characters`;
});

// 3. Listen for when the user clicks "Send Message"
contactForm.addEventListener("submit", function (event) {
  // Prevent the browser from reloading the page
  event.preventDefault();

  // Read and trim extra spaces from input values
  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const purposeSelect = document.getElementById("purpose");
  const purposeText = purposeSelect.options[purposeSelect.selectedIndex].text;
  const message = messageInput.value.trim();

  // Clear previous message styling
  messageBox.className = "";

  // Check 1: Required fields must not be empty
  if (fullname === "" || email === "" || message === "") {
    messageBox.textContent = "Please fill in your full name, email, and message.";
    messageBox.className = "msg-error";
    return;
  }

  // Check 2: Basic email format validation
  if (!email.includes("@") || !email.includes(".")) {
    messageBox.textContent = "Please enter a valid email address (e.g., name@email.com).";
    messageBox.className = "msg-error";
    return;
  }

  // Check 3: Phone is optional, but if filled in it must use only
  // digits and hyphens, with at least 9 digits
  if (phone !== "") {
    const digitsOnly = phone.replaceAll("-", "");
    if (!/^[0-9]{9,}$/.test(digitsOnly)) {
      messageBox.textContent = "Please enter a valid phone number (e.g., 012-3456789).";
      messageBox.className = "msg-error";
      return;
    }
  }

  // Check 4: Minimum message length
  if (message.length < 10) {
    messageBox.textContent = "Your message must be at least 10 characters long.";
    messageBox.className = "msg-error";
    return;
  }

  // Success: Show confirmation message and clear the form
  messageBox.textContent = `Thank you, ${fullname}! Your "${purposeText}" message has been received.`;
  messageBox.className = "msg-success";
  contactForm.reset();
  charCount.textContent = "0 / 300 characters";
});

// 4. Clear the feedback message when clicking "Clear Form"
resetBtn.addEventListener("click", function () {
  messageBox.textContent = "";
  messageBox.className = "";
  charCount.textContent = "0 / 300 characters";
});
