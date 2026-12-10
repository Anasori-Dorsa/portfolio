(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var hero = document.querySelector(".hero");

  // ---- Header background + logo color swap on scroll ----
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    var heroHeight = hero ? hero.offsetHeight : 600;
    if (y > heroHeight * 0.65) {
      header.classList.add("logo-gold");
    } else {
      header.classList.remove("logo-gold");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Scroll reveal ----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // ---- Mobile nav ----
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav ul");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open-mobile");
    });
    mainNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mainNav.classList.remove("open-mobile");
      });
    });
  }

  // ---- Language toggle (EN / FA) ----
  var langToggle = document.querySelector(".lang-toggle");
  var root = document.documentElement;

  function setLang(lang) {
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");
    document
      .querySelectorAll("[data-lang-block]")
      .forEach(function (el) {
        el.classList.toggle("is-active", el.getAttribute("data-lang-block") === lang);
      });
    if (langToggle) {
      langToggle.textContent = lang === "fa" ? "EN" : "فارسی";
    }
    try {
      localStorage.setItem("dorsa-lang", lang);
    } catch (e) {}
  }

  var savedLang = "en";
  try {
    savedLang = localStorage.getItem("dorsa-lang") || "en";
  } catch (e) {}
  setLang(savedLang);

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var current = root.getAttribute("lang") === "fa" ? "fa" : "en";
      setLang(current === "fa" ? "en" : "fa");
    });
  }
})();
