
document.querySelectorAll("[data-year]").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});



document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (!toggle || !nav) {
    return;
  }

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Odpri meni");
  }

  toggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("is-open");

    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.setAttribute("aria-label", isOpen ? "Zapri meni" : "Odpri meni");
  });

  
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });


  document.addEventListener("click", function (event) {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 960) {
      closeMenu();
    }
  });
});


/* Hero 3D model: closer default framing on wide screens only, so the
   wings never get clipped on phones where the model already fills the box. */
(function () {
  var model = document.querySelector(".hero__model");
  if (!model) {
    return;
  }

  var wide = window.matchMedia("(min-width: 961px)");

  function applyOrbit() {
    model.setAttribute(
      "camera-orbit",
      wide.matches ? "-90deg 73deg 82%" : "-90deg 73deg 86%"
    );
  }

  applyOrbit();

  if (wide.addEventListener) {
    wide.addEventListener("change", applyOrbit);
  } else {
    wide.addListener(applyOrbit);
  }
})();
