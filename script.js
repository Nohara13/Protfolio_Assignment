// Select the required HTML elements.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Handle the form submission.
contactForm.addEventListener("submit", async function (event) {
  // Prevent the webpage from reloading.
  event.preventDefault();

  // Collect the information entered in the form.
  const formData = new FormData(contactForm);

  // Basic feedback while sending.
  formStatus.style.color = "#9fb3c8";
  formStatus.innerText = "Sending your message...";

  try {
    // Send the form information to FormSubmit.
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json"
      }
    });

    // Display a confirmation message after successful submission.
    if (response.ok) {
      formStatus.style.color = "#2fbf9f";
      formStatus.innerText = "Thank you! Your message has been sent.";
      // Clear the form fields.
      contactForm.reset();
    } else {
      formStatus.style.color = "#e06666";
      formStatus.innerText = "Something went wrong. Please try again.";
    }
  } catch (error) {
    formStatus.style.color = "#e06666";
    formStatus.innerText = "Network error. Please check your connection.";
  }
});

// Smooth scroll for navigation links.
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (event) {
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      event.preventDefault();
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
