(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector(".site-header");

  // ---- Header background on scroll ----
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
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
      { threshold: 0.1 }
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
  var enLabel = document.querySelector(".lang-toggle .en-label");
  var faLabel = document.querySelector(".lang-toggle .fa-label");

  function setLang(lang) {
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");
    document.querySelectorAll("[data-lang-block]").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-lang-block") === lang);
    });
    if (enLabel && faLabel) {
      enLabel.classList.toggle("active-lang", lang === "en");
      faLabel.classList.toggle("active-lang", lang === "fa");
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

  // ---- Theme toggle (dark / light) ----
  var themeToggle = document.querySelector(".theme-toggle");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("dorsa-theme", theme);
    } catch (e) {}
  }

  var savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("dorsa-theme") || "dark";
  } catch (e) {}
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      setTheme(current === "light" ? "dark" : "light");
    });
  }

  // ---- Background music (default on; user can mute) ----
  var music = document.getElementById("bg-music");
  var musicToggle = document.querySelector(".music-toggle");

  if (music && musicToggle) {
    var wantsMusic = true;
    try {
      var saved = localStorage.getItem("dorsa-music");
      wantsMusic = saved === null ? true : saved === "on";
    } catch (e) {}

    function reflectMusicButton() {
      musicToggle.classList.toggle("is-muted", music.paused || music.muted);
    }

    function tryPlay() {
      if (!wantsMusic) {
        reflectMusicButton();
        return;
      }
      var p = music.play();
      if (p && p.catch) {
        p.catch(function () {
          // Autoplay blocked by the browser — start on the first user interaction instead.
          var startOnce = function () {
            if (wantsMusic) {
              music.play().catch(function () {});
            }
            reflectMusicButton();
            document.removeEventListener("click", startOnce);
            document.removeEventListener("keydown", startOnce);
            document.removeEventListener("touchstart", startOnce);
          };
          document.addEventListener("click", startOnce, { once: true });
          document.addEventListener("keydown", startOnce, { once: true });
          document.addEventListener("touchstart", startOnce, { once: true });
          reflectMusicButton();
        });
      }
      reflectMusicButton();
    }

    tryPlay();

    musicToggle.addEventListener("click", function () {
      if (music.paused) {
        wantsMusic = true;
        music.play().catch(function () {});
      } else {
        wantsMusic = false;
        music.pause();
      }
      try {
        localStorage.setItem("dorsa-music", wantsMusic ? "on" : "off");
      } catch (e) {}
      reflectMusicButton();
    });
  }
})();
