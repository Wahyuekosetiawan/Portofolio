// Portofolio v2 — Wahyu Eko Setiawan
// Interaksi: menu mobile, smooth-scroll, nav aktif, reveal on scroll,
// tab Proyek/Sertifikat, carousel, form kontak (mailto).
(function () {
  "use strict";

  // --- Menu mobile (hamburger di dalam pil) ---
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Tutup menu setelah salah satu tautan diklik
    links.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // --- Smooth-scroll untuk semua tautan jangkar ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      var target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", anchor.getAttribute("href"));
    });
  });

  // --- Tandai tautan nav yang sedang aktif saat scroll ---
  var navAnchors = document.querySelectorAll(".nav-links a");
  var sections = Array.prototype.map.call(navAnchors, function (a) {
    return document.querySelector(a.getAttribute("href"));
  }).filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          navAnchors.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  // --- Reveal on scroll ---
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // --- Tab Proyek / Sertifikat ---
  var tabProyek = document.getElementById("tabProyek");
  var tabSertifikat = document.getElementById("tabSertifikat");
  var panelProyek = document.getElementById("panelProyek");
  var panelSertifikat = document.getElementById("panelSertifikat");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");

  function activePanel() {
    return panelSertifikat.classList.contains("hidden")
      ? panelProyek
      : panelSertifikat;
  }

  function selectTab(which) {
    var proyek = which === "proyek";
    tabProyek.classList.toggle("active", proyek);
    tabProyek.setAttribute("aria-selected", proyek ? "true" : "false");
    tabSertifikat.classList.toggle("active", !proyek);
    tabSertifikat.setAttribute("aria-selected", !proyek ? "true" : "false");
    panelProyek.classList.toggle("hidden", !proyek);
    panelSertifikat.classList.toggle("hidden", proyek);
    // Panel yang ditampilkan harus langsung terlihat (tidak menunggu observer)
    (proyek ? panelProyek : panelSertifikat).classList.add("visible");
    updateArrows();
  }

  if (tabProyek && tabSertifikat) {
    tabProyek.addEventListener("click", function () {
      selectTab("proyek");
    });
    tabSertifikat.addEventListener("click", function () {
      selectTab("sertifikat");
    });
  }

  // --- Carousel: panah geser satu kartu ---
  function cardStep(panel) {
    var card = panel.querySelector(".card");
    if (!card) return 300;
    return card.offsetWidth + 24; // lebar kartu + gap
  }

  function updateArrows() {
    var panel = activePanel();
    if (!panel || !prevBtn || !nextBtn) return;
    var maxScroll = panel.scrollWidth - panel.clientWidth;
    prevBtn.disabled = panel.scrollLeft <= 4;
    nextBtn.disabled = panel.scrollLeft >= maxScroll - 4;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", function () {
      var panel = activePanel();
      panel.scrollBy({ left: -cardStep(panel), behavior: "smooth" });
    });
    nextBtn.addEventListener("click", function () {
      var panel = activePanel();
      panel.scrollBy({ left: cardStep(panel), behavior: "smooth" });
    });
    [panelProyek, panelSertifikat].forEach(function (panel) {
      if (panel) panel.addEventListener("scroll", updateArrows, { passive: true });
    });
    window.addEventListener("resize", updateArrows);
    updateArrows();
  }

  // --- Form kontak: kirim lewat mailto (situs statis, tanpa backend) ---
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nama = document.getElementById("nama").value.trim();
      var email = document.getElementById("email").value.trim();
      var pesan = document.getElementById("pesan").value.trim();
      var subject = encodeURIComponent("Pesan dari " + nama + " — Portofolio");
      var body = encodeURIComponent(
        "Nama: " + nama + "\nEmail: " + email + "\n\n" + pesan
      );
      window.location.href =
        "mailto:Wahyuekosetiawan18@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();