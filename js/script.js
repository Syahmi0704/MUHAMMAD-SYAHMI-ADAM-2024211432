function updateClock() {
  const now = new Date();

  const dateElement = document.getElementById("date");
  const timeElement = document.getElementById("time");

  if (dateElement) {
    dateElement.textContent = now.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  if (timeElement) {
    timeElement.textContent = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
  }
}

updateClock();
setInterval(updateClock, 1000);


// =================================
// CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formMessage = document.getElementById("formMessage");

    if (formMessage) {
      formMessage.textContent =
        "Thank you. The form is complete, but this demonstration does not send messages.";
    }

    contactForm.reset();
  });
}


// =================================
// SITE MAP SEARCH
// =================================

const pageSearch = document.getElementById("pageSearch");

if (pageSearch) {
  pageSearch.addEventListener("input", function () {
    const query = pageSearch.value.toLowerCase();

    document.querySelectorAll("#searchResults li").forEach(function (item) {
      item.hidden = !item.textContent.toLowerCase().includes(query);
    });
  });
}

// =================================
// MOBILE NAVIGATION MENU
// =================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}
