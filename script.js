/* =========================================================
   1) Doctor appointment form validation
   ========================================================= */
const form = document.getElementById("appointmentForm");
const successMessage = document.getElementById("successMessage");

// every field, the rule that validates it and the error message it shows
const rules = [
  {
    input: "firstName",
    error: "firstNameError",
    test: (v) => v.trim().length >= 2,
    message: "Please enter your first name.",
  },
  {
    input: "lastName",
    error: "lastNameError",
    test: (v) => v.trim().length >= 2,
    message: "Please enter your last name.",
  },
  {
    input: "phone",
    error: "phoneError",
    test: (v) => /^[+]?[\d\s-]{7,16}$/.test(v.trim()),
    message: "Enter a valid phone number.",
  },
  {
    input: "email",
    error: "emailError",
    test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    message: "Enter a valid email address.",
  },
  {
    input: "address",
    error: "addressError",
    test: (v) => v.trim().length >= 5,
    message: "Please enter your address.",
  },
  {
    input: "date",
    error: "dateError",
    test: (v) => {
      if (!v) return false;
      const chosen = new Date(v + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return chosen >= today;
    },
    message: "Choose a date that is today or later.",
  },
  {
    input: "time",
    error: "timeError",
    test: (v) => v !== "",
    message: "Choose a time.",
  },
  {
    input: "procedure",
    error: "procedureError",
    test: (v) => v !== "",
    message: "Select a procedure.",
  },
  {
    input: "doctorType",
    error: "doctorTypeError",
    test: (v) => v !== "",
    message: "Select a doctor type.",
  },
];

// the date input cannot accept a day before today
const todayISO = new Date().toISOString().split("T")[0];
document.getElementById("date").setAttribute("min", todayISO);

// show or clear the error of a single field, and return whether it is valid
function validateField(rule) {
  const input = document.getElementById(rule.input);
  const errorBox = document.getElementById(rule.error);
  const valid = rule.test(input.value);

  if (valid) {
    errorBox.textContent = "";
    input.classList.remove("invalid");
  } else {
    errorBox.textContent = rule.message;
    input.classList.add("invalid");
  }

  return valid;
}

// check a field again as soon as the user fixes it
rules.forEach((rule) => {
  const input = document.getElementById(rule.input);
  const revalidate = () => {
    if (input.classList.contains("invalid")) {
      validateField(rule);
    }
  };
  input.addEventListener("input", revalidate);
  input.addEventListener("change", revalidate);
  input.addEventListener("blur", () => validateField(rule));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.classList.remove("show");

  // validate every field, and keep the first one that fails
  let firstInvalid = null;
  rules.forEach((rule) => {
    const valid = validateField(rule);
    if (!valid && !firstInvalid) {
      firstInvalid = document.getElementById(rule.input);
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  successMessage.textContent =
    "Your appointment request has been sent successfully.";
  successMessage.classList.add("show");
  form.reset();
  document.getElementById("date").setAttribute("min", todayISO);
});
/* =========================================================
   2) Back to top button
   ========================================================= */
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================================
   3) Animated counter
   ========================================================= */
const counters = document.querySelectorAll(".counter__number");

function animateCounter(element) {
  const target = Number(element.dataset.target);
  const duration = 1500;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    element.textContent = Math.floor(progress * target);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

// start counting when the counters section enters the screen
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        counters.forEach(animateCounter);
        observer.disconnect();
      }
    });
  },
  { threshold: 0.4 },
);

observer.observe(document.getElementById("counters"));
