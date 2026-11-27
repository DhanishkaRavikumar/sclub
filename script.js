document.addEventListener("DOMContentLoaded", function () {

  // PAGE NAVIGATION
  function showPage(pageId) {
    const pages = document.querySelectorAll(".page");
    const buttons = document.querySelectorAll("nav button[data-page]");

    const targetPage = document.getElementById(pageId);

    if (!targetPage || !targetPage.classList.contains("page")) {
      return;
    }

    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    targetPage.classList.add("active");

    buttons.forEach(function (button) {
      button.classList.toggle(
        "active",
        button.getAttribute("data-page") === pageId
      );
    });

    history.replaceState(null, "", "#" + pageId);
    window.scrollTo(0, 0);
  }

  // NAVIGATION BUTTONS
  document.querySelectorAll("nav button[data-page]").forEach(function (button) {
    button.addEventListener("click", function () {
      showPage(button.getAttribute("data-page"));
    });
  });

  // OTHER BUTTONS
  document.querySelectorAll("[data-go]").forEach(function (button) {
    button.addEventListener("click", function () {
      showPage(button.getAttribute("data-go"));
    });
  });

  // OPEN PAGE FROM URL
  function loadPageFromHash() {
    const pageId = window.location.hash.substring(1);

    if (pageId) {
      showPage(pageId);
    } else {
      showPage("home");
    }
  }

  window.addEventListener("hashchange", loadPageFromHash);
  loadPageFromHash();

  // JOIN FORM
  const joinForm = document.getElementById("joinForm");

  if (joinForm) {
    joinForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name");
      const regno = document.getElementById("regno");
      const email = document.getElementById("email");
      const sport = document.getElementById("sport");
      const reason = document.getElementById("reason");
      const message = document.getElementById("message");

      if (!name || !regno || !email || !sport || !reason || !message) {
        alert("Form fields are missing. Please check your HTML.");
        return;
      }

      if (
        !name.value.trim() ||
        !regno.value.trim() ||
        !email.value.trim() ||
        !sport.value.trim() ||
        !reason.value.trim()
      ) {
        alert("Please fill in all the fields.");
        return;
      }

      message.textContent =
        "Thank you, " + name.value.trim() +
        "! Your registration has been submitted successfully.";

      joinForm.reset();
    });
  }

});