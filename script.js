const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
    });
  });
}

const countdown = document.querySelector(".countdown");
if (countdown) {
  const targetDate = new Date(countdown.dataset.date);
  const timeParts = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
  };

  function updateCountdown() {
    const remaining = targetDate.getTime() - Date.now();
    if (remaining <= 0) {
      Object.values(timeParts).forEach((part) => { part.textContent = "00"; });
      countdown.setAttribute("aria-label", "The next workshop is starting now");
      return;
    }

    const seconds = Math.floor(remaining / 1000);
    const values = {
      days: Math.floor(seconds / 86400),
      hours: Math.floor((seconds % 86400) / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
    };

    Object.entries(values).forEach(([unit, value]) => {
      timeParts[unit].textContent = String(value).padStart(2, "0");
    });
    countdown.setAttribute("aria-label", `${values.days} days, ${values.hours} hours, ${values.minutes} minutes, and ${values.seconds} seconds until the next workshop`);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}

const form = document.getElementById("registration-form");
if (form) {
  const fields = {
    name: document.getElementById("student-name"),
    email: document.getElementById("student-email"),
    department: document.getElementById("student-department"),
    workshop: document.getElementById("student-workshop"),
  };
  const message = document.getElementById("form-message");

  function setError(fieldName, errorText) {
    const field = fields[fieldName];
    const error = document.getElementById(`${fieldName}-error`);
    field.setAttribute("aria-invalid", String(Boolean(errorText)));
    field.setAttribute("aria-describedby", error.id);
    error.textContent = errorText;
  }

  function validateForm() {
    let isValid = true;
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const department = fields.department.value.trim();

    const errors = {
      name: name.length < 2 ? "Please enter your name (at least 2 characters)." : "",
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address." : "",
      department: department.length === 0 ? "Please enter your department." : "",
      workshop: fields.workshop.value === "" ? "Please choose a workshop." : "",
    };

    Object.entries(errors).forEach(([fieldName, errorText]) => {
      setError(fieldName, errorText);
      if (errorText) isValid = false;
    });

    return isValid;
  }

  Object.entries(fields).forEach(([fieldName, field]) => {
    field.addEventListener("input", () => {
      setError(fieldName, "");
      message.textContent = "";
      message.classList.remove("error-message");
    });
    field.addEventListener("change", () => {
      setError(fieldName, "");
      message.textContent = "";
      message.classList.remove("error-message");
    });
  });

  document.querySelectorAll("[data-workshop]").forEach((link) => {
    link.addEventListener("click", () => {
      fields.workshop.value = link.dataset.workshop;
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "";
    message.classList.remove("error-message");

    if (!validateForm()) {
      const firstInvalidField = form.querySelector('[aria-invalid="true"]');
      firstInvalidField.focus();
      message.textContent = "Please check the highlighted fields and try again.";
      message.classList.add("error-message");
      return;
    }

    message.textContent = "Thanks, " + fields.name.value.trim() + "! Your registration details are ready. Please contact the Student Activities Office to confirm your seat.";
    form.reset();
    Object.keys(fields).forEach((fieldName) => setError(fieldName, ""));
  });
}
