/* ==========================================================================
   T.STUDIO BARBERSHOP — behaviour
   Small, dependency-free: header state, reveal, parallax, live hours.
   ========================================================================== */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var header = document.getElementById("js-header");

  /* ---------------------------------------------------------------------
     Header: solid once the hero starts leaving
     --------------------------------------------------------------------- */
  var lastY = -1;
  function onHeaderScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y === lastY) return;
    lastY = y;
    header.classList.toggle("is-stuck", y > 72);
  }

  /* ---------------------------------------------------------------------
     Reveal on entry — one observer, unobserved once shown
     --------------------------------------------------------------------- */
  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var revealer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add("is-in");
            revealer.unobserve(entries[i].target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 }
    );
    for (var r = 0; r < revealables.length; r++) revealer.observe(revealables[r]);
  } else {
    for (var f = 0; f < revealables.length; f++) revealables[f].classList.add("is-in");
  }

  /* ---------------------------------------------------------------------
     Parallax — three depths, transform only, rAF-throttled,
     and skipped entirely when motion is reduced or the hero is offscreen.
     --------------------------------------------------------------------- */
  var depths = Array.prototype.slice.call(document.querySelectorAll(".hero__depth"));
  var hero = document.querySelector(".hero");
  var heroVisible = true;
  var scrollY = window.scrollY || window.pageYOffset;
  var queued = false;

  function paint() {
    queued = false;
    for (var i = 0; i < depths.length; i++) {
      var factor = parseFloat(depths[i].getAttribute("data-depth")) || 0.2;
      depths[i].style.transform =
        "translate3d(0," + (scrollY * factor).toFixed(2) + "px,0)";
    }
  }

  function requestPaint() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(paint);
    }
  }

  function onScroll() {
    scrollY = window.scrollY || window.pageYOffset;
    onHeaderScroll();
    if (heroVisible && !reduceMotion.matches) requestPaint();
  }

  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible && !reduceMotion.matches) requestPaint();
      },
      { rootMargin: "120px 0px" }
    ).observe(hero);
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  // Clear any inline transform if the user turns motion off mid-session.
  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", function (e) {
      if (e.matches) {
        for (var i = 0; i < depths.length; i++) depths[i].style.transform = "";
      } else {
        requestPaint();
      }
    });
  }

  if (!reduceMotion.matches) requestPaint();
  onHeaderScroll();

  /* ---------------------------------------------------------------------
     Dust motes in the hero light — decorative, generated once
     --------------------------------------------------------------------- */
  var motes = document.getElementById("motes");
  if (motes && !reduceMotion.matches) {
    var frag = document.createDocumentFragment();
    for (var m = 0; m < 22; m++) {
      var mote = document.createElement("span");
      var size = (0.7 + Math.random() * 1.6).toFixed(2);
      mote.className = "mote";
      mote.style.left = (4 + Math.random() * 92).toFixed(2) + "%";
      mote.style.top = (12 + Math.random() * 76).toFixed(2) + "%";
      mote.style.width = size + "px";
      mote.style.height = size + "px";
      mote.style.animationDuration = (22 + Math.random() * 26).toFixed(1) + "s";
      mote.style.animationDelay = (-Math.random() * 40).toFixed(1) + "s";
      mote.style.opacity = (0.18 + Math.random() * 0.4).toFixed(2);
      frag.appendChild(mote);
    }
    motes.appendChild(frag);
  }

  /* ---------------------------------------------------------------------
     Shop hours in Cape Coral (America/New_York)
     Sun 09:00–16:00 · Mon–Sat 08:00–19:00
     --------------------------------------------------------------------- */
  var OPEN = { 0: [9, 16], 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19], 6: [8, 19] };
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  var clockEl = document.getElementById("local-clock");
  var abbrEl = document.getElementById("clock-abbr");
  var statusEl = document.getElementById("open-status");
  var statusText = document.getElementById("status-text");
  var hourRows = document.querySelectorAll("#hours-body tr");

  function shopNow() {
    // Resolve the current wall-clock time in Cape Coral, whatever the visitor's zone.
    var parts;
    try {
      parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        hour12: false,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit"
      }).formatToParts(new Date());
    } catch (err) {
      return null;
    }
    var map = {};
    for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;

    var dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday);
    var hour = parseInt(map.hour, 10) % 24;
    var minute = parseInt(map.minute, 10);

    // Whether New York is on daylight time right now (southern-hemisphere safe).
    var nyOffset = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      timeZoneName: "shortOffset"
    }).formatToParts(new Date()).filter(function (p) { return p.type === "timeZoneName"; })[0].value;

    return {
      day: dayIndex < 0 ? new Date().getDay() : dayIndex,
      hour: hour,
      minute: minute,
      daylight: nyOffset.indexOf("-04") > -1 || nyOffset.indexOf("GMT-4") > -1
    };
  }

  function render(now) {
    if (!now) return;
    var h12 = now.hour % 12 || 12;
    var mins = now.minute < 10 ? "0" + now.minute : String(now.minute);
    var meridiem = now.hour < 12 ? "am" : "pm";

    if (clockEl) {
      clockEl.textContent = h12 + ":" + mins + " " + meridiem;
      clockEl.setAttribute(
        "datetime",
        "T" + (now.hour < 10 ? "0" : "") + now.hour + ":" + mins
      );
    }
    if (abbrEl) abbrEl.textContent = now.daylight ? "EDT" : "EST";

    for (var i = 0; i < hourRows.length; i++) {
      hourRows[i].classList.toggle(
        "is-today",
        Number(hourRows[i].getAttribute("data-day")) === now.day
      );
    }

    var window_ = OPEN[now.day];
    var minutesNow = now.hour * 60 + now.minute;
    var open = minutesNow >= window_[0] * 60 && minutesNow < window_[1] * 60;

    if (statusText && statusEl) {
      if (open) {
        statusEl.setAttribute("data-open", "true");
        statusText.textContent = "Open now · until " + (window_[1] > 12 ? window_[1] - 12 : window_[1]) + "pm";
      } else {
        statusEl.setAttribute("data-open", "false");
        var tomorrow = DAY_NAMES[(now.day + 1) % 7].slice(0, 3);
        var nextOpen = minutesNow < window_[0] * 60 ? "today" : tomorrow;
        statusText.textContent = "Closed · opens " + nextOpen + " at " +
          (OPEN[now.day][0] > 12 ? OPEN[now.day][0] - 12 : OPEN[now.day][0]) + "am";
        if (minutesNow >= window_[0] * 60) {
          var nd = OPEN[(now.day + 1) % 7][0];
          statusText.textContent = "Closed · opens " + tomorrow + " at " + (nd > 12 ? nd - 12 : nd) + "am";
        }
      }
    }
  }

  render(shopNow());
  // Re-check each minute so the badge and the highlighted row stay honest.
  window.setInterval(function () { render(shopNow()); }, 60000);

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
