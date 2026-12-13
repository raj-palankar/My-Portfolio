/* =========================
   EMAILJS CONTACT FORM
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector("#contact-form");
  const submitButton = document.querySelector("#contact-submit");
  const toast = document.querySelector("#contact-toast");
  const toastTitle = document.querySelector(".toast-title");
  const toastMessage = document.querySelector(".toast-message");
  const toastCloseButton = document.querySelector(".toast-close");

  const EMAILJS_SERVICE_ID = "Dikshraj_121";
  const EMAILJS_TEMPLATE_ID = "template_n6itlcc";
  const EMAILJS_PUBLIC_KEY = "oHVWt677wzM6uih_y";

  let isSubmitting = false;
  let toastTimeout;

  if (!contactForm || !submitButton) {
    return;
  }

  /* Initialize EmailJS with the provided public key. */
  if (typeof emailjs !== "undefined") {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY
    });
  }

  /**
   * Shows a temporary success or error notification.
   */
  function showToast(type, title, message) {
    if (!toast || !toastTitle || !toastMessage) {
      return;
    }

    clearTimeout(toastTimeout);

    toast.classList.remove("success", "error", "show");
    toast.classList.add(type);

    toastTitle.textContent = title;
    toastMessage.textContent = message;

    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 6000);
  }

  /**
   * Removes all validation messages and error states.
   */
  function clearErrors() {
    contactForm.querySelectorAll(".field-error").forEach((error) => {
      error.textContent = "";
    });

    contactForm.querySelectorAll("input, textarea").forEach((field) => {
      field.classList.remove("input-error");
    });
  }

  /**
   * Displays an error directly below a form field.
   */
  function showFieldError(fieldName, message) {
    const field = contactForm.elements[fieldName];
    const errorElement = document.querySelector(`#${fieldName}-error`);

    if (field) {
      field.classList.add("input-error");
    }

    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  /**
   * Validates required form fields before EmailJS is called.
   */
  function validateForm() {
    clearErrors();

    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    if (!name) {
      showFieldError("name", "Please enter your name.");
      isValid = false;
    } else if (name.length < 2) {
      showFieldError("name", "Your name must contain at least 2 characters.");
      isValid = false;
    }

    if (!email) {
      showFieldError("email", "Please enter your email address.");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      showFieldError("email", "Please enter a valid email address.");
      isValid = false;
    }

    if (!subject) {
      showFieldError("subject", "Please enter a subject.");
      isValid = false;
    }

    if (!message) {
      showFieldError("message", "Please write your message.");
      isValid = false;
    } else if (message.length < 10) {
      showFieldError("message", "Your message must contain at least 10 characters.");
      isValid = false;
    }

    return isValid;
  }

  /**
   * Changes the submit button while the email is being sent.
   */
  function setSubmittingState(isLoading) {
    isSubmitting = isLoading;
    submitButton.classList.toggle("is-loading", isLoading);
    submitButton.disabled = isLoading;
  }

  /**
   * Removes the error state once the visitor corrects a field.
   */
  contactForm.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("input-error");

      const errorElement = document.querySelector(`#${field.name}-error`);

      if (errorElement) {
        errorElement.textContent = "";
      }
    });
  });

  /**
   * Sends the email through EmailJS.
   *
   * In your EmailJS template, use these variables:
   * {{from_name}}, {{from_email}}, {{reply_to}},
   * {{subject}}, {{message}}, {{to_name}}, {{to_email}}
   */
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (!validateForm()) {
      showToast(
        "error",
        "Please check the form",
        "Complete all required fields before sending your message."
      );
      return;
    }

    if (typeof emailjs === "undefined") {
      showToast(
        "error",
        "Email service unavailable",
        "EmailJS could not load. Please check your internet connection and try again."
      );
      return;
    }

    const formValues = {
      from_name: contactForm.elements.name.value.trim(),
      from_email: contactForm.elements.email.value.trim(),
      reply_to: contactForm.elements.email.value.trim(),
      subject: contactForm.elements.subject.value.trim(),
      message: contactForm.elements.message.value.trim(),
      to_name: "Raj",
      to_email: "rajpalankar7@gmail.com"
    };

    setSubmittingState(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formValues
      );

      contactForm.reset();
      clearErrors();

      showToast(
        "success",
        "Message sent successfully!",
        "Thank you for contacting me. I will get back to you soon."
      );
    } catch (error) {
      console.error("EmailJS error:", error);

      showToast(
        "error",
        "Message could not be sent",
        "Please try again in a moment or email me directly."
      );
    } finally {
      setSubmittingState(false);
    }
  });

  if (toastCloseButton) {
    toastCloseButton.addEventListener("click", () => {
      clearTimeout(toastTimeout);
      toast?.classList.remove("show");
    });
  }
});
