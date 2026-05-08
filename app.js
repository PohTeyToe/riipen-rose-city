// Rose City Distribution Group - Receiving & Intake Exception
// Concept demo. Vanilla JS, no framework. No build step.

(function () {
  "use strict";

  // ---------- Helpers ----------
  function el(id) { return document.getElementById(id); }

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function formatTimestamp(d) {
    var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var hh = d.getHours();
    var mm = d.getMinutes();
    var ampm = hh >= 12 ? "PM" : "AM";
    var hh12 = hh % 12 || 12;
    return months[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear() +
      " at " + hh12 + ":" + pad(mm) + " " + ampm;
  }

  function pickClerk(clerks) {
    if (!clerks || !clerks.length) return "Receiving Clerk";
    return clerks[Math.floor(Math.random() * clerks.length)];
  }

  // ---------- Page initializers ----------
  document.addEventListener("DOMContentLoaded", function () {
    initAutocomplete();
    initCharCounter();
    initPhotoPreview();
    initSeverityHint();
    initFormSubmit();
  });

  // ---------- Autocomplete on shipment ID ----------
  function initAutocomplete() {
    var input = el("shipment-id");
    var list = el("shipment-list");
    var hidden = el("shipment-data");
    if (!input || !list) return;

    var SHIPMENTS = [];
    var CLERKS = [];

    fetch("data/shipments.json", { cache: "no-cache" })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        SHIPMENTS = data.shipments || [];
        CLERKS = data.clerks || [];
        if (hidden) hidden.value = JSON.stringify({ shipments: SHIPMENTS, clerks: CLERKS });
      })
      .catch(function () { /* offline-safe: leave empty */ });

    var activeIndex = -1;
    var matches = [];

    function render(query) {
      list.innerHTML = "";
      activeIndex = -1;
      var q = (query || "").trim().toLowerCase();
      if (!q) {
        list.hidden = true;
        return;
      }
      matches = SHIPMENTS.filter(function (s) {
        return s.id.toLowerCase().indexOf(q) >= 0 ||
               s.po.toLowerCase().indexOf(q) >= 0 ||
               s.supplier.toLowerCase().indexOf(q) >= 0;
      }).slice(0, 6);

      if (!matches.length) {
        list.hidden = true;
        return;
      }

      matches.forEach(function (s, i) {
        var item = document.createElement("div");
        item.className = "autocomplete-list__item";
        item.setAttribute("role", "option");
        item.setAttribute("data-id", s.id);
        item.innerHTML = "<strong>" + s.id + "</strong> &middot; " + s.po +
          "<small>" + s.supplier + " &middot; " + s.carrier + " (" + s.carrier_type +
          ") &middot; " + s.expected_pallets + " pallets / " + s.expected_units + " units</small>";
        item.addEventListener("mousedown", function (ev) {
          ev.preventDefault();
          select(i);
        });
        list.appendChild(item);
      });
      list.hidden = false;
    }

    function select(i) {
      if (i < 0 || i >= matches.length) return;
      input.value = matches[i].id;
      input.dataset.po = matches[i].po;
      input.dataset.supplier = matches[i].supplier;
      input.dataset.carrier = matches[i].carrier;
      list.hidden = true;
    }

    function setActive(i) {
      var items = list.querySelectorAll(".autocomplete-list__item");
      items.forEach(function (it, idx) {
        it.classList.toggle("is-active", idx === i);
      });
      activeIndex = i;
    }

    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("focus", function () { if (input.value) render(input.value); });
    input.addEventListener("blur", function () {
      // delay so click on item registers first
      setTimeout(function () { list.hidden = true; }, 120);
    });
    input.addEventListener("keydown", function (ev) {
      if (list.hidden) return;
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        setActive(Math.min(activeIndex + 1, matches.length - 1));
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        setActive(Math.max(activeIndex - 1, 0));
      } else if (ev.key === "Enter") {
        if (activeIndex >= 0) {
          ev.preventDefault();
          select(activeIndex);
        }
      } else if (ev.key === "Escape") {
        list.hidden = true;
      }
    });
  }

  // ---------- Character counter on note ----------
  function initCharCounter() {
    var note = el("note");
    var counter = el("note-counter");
    if (!note || !counter) return;
    var max = parseInt(note.getAttribute("maxlength"), 10) || 500;

    function update() {
      var n = note.value.length;
      counter.textContent = n + " / " + max + " characters";
      counter.classList.toggle("is-warn", n > max - 50);
    }
    note.addEventListener("input", update);
    update();
  }

  // ---------- Photo upload preview (mock; no real upload) ----------
  function initPhotoPreview() {
    var drop = el("photo-drop");
    var input = el("photo-input");
    var preview = el("photo-preview");
    if (!drop || !input || !preview) return;

    function readFiles(files) {
      preview.innerHTML = "";
      Array.prototype.forEach.call(files || [], function (f) {
        if (!f.type || f.type.indexOf("image") !== 0) return;
        var img = document.createElement("img");
        img.alt = "Exception photo preview";
        var reader = new FileReader();
        reader.onload = function (e) { img.src = e.target.result; };
        reader.readAsDataURL(f);
        preview.appendChild(img);
      });
    }

    drop.addEventListener("click", function () { input.click(); });
    drop.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); input.click(); }
    });
    input.addEventListener("change", function () { readFiles(input.files); });

    drop.addEventListener("dragover", function (ev) {
      ev.preventDefault();
      drop.classList.add("is-active");
    });
    drop.addEventListener("dragleave", function () { drop.classList.remove("is-active"); });
    drop.addEventListener("drop", function (ev) {
      ev.preventDefault();
      drop.classList.remove("is-active");
      readFiles(ev.dataTransfer.files);
    });
  }

  // ---------- Severity hint label (low/med/high copy) ----------
  function initSeverityHint() {
    var radios = document.querySelectorAll('input[name="severity"]');
    var hint = el("severity-hint");
    if (!radios.length || !hint) return;
    var copy = {
      low: "Low: log it, keep it visible at end of shift.",
      medium: "Medium: tell your shift lead before the truck leaves.",
      high: "High: stop the put-away, page the supervisor on radio."
    };
    radios.forEach(function (r) {
      r.addEventListener("change", function () {
        if (r.checked) hint.textContent = copy[r.value] || "";
      });
    });
  }

  // ---------- Form submit -> success card ----------
  function initFormSubmit() {
    var form = el("exception-form");
    var success = el("success-card");
    if (!form || !success) return;

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var fd = new FormData(form);
      var shipmentId = (fd.get("shipment_id") || "").toString().trim();
      var type = (fd.get("type") || "").toString();
      var severity = (fd.get("severity") || "").toString();
      var note = (fd.get("note") || "").toString();

      if (!shipmentId || !type || !severity) {
        // visual nudge, no native popup
        if (!shipmentId) el("shipment-id").focus();
        else if (!type) el("type").focus();
        else el("severity-low").focus();
        return;
      }

      // Pull clerk from data file if loaded
      var clerks = [];
      try {
        var meta = el("shipment-data");
        if (meta && meta.value) clerks = JSON.parse(meta.value).clerks || [];
      } catch (e) { /* ignore */ }
      var clerk = pickClerk(clerks);

      var stamp = formatTimestamp(new Date());
      var ref = "EX-" + Math.floor(Math.random() * 9000 + 1000);

      el("success-stamp").textContent = stamp;
      el("success-clerk").textContent = clerk;
      el("success-ref").textContent = ref;
      el("success-shipment").textContent = shipmentId;
      el("success-type").textContent = labelForType(type);
      el("success-severity").textContent = severity.charAt(0).toUpperCase() + severity.slice(1);
      el("success-note").textContent = note ? note : "(none provided)";

      // Scroll the success card into view, then hide the form
      form.style.display = "none";
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    var resetBtn = el("log-another");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        // clear preview & counter
        var preview = el("photo-preview");
        if (preview) preview.innerHTML = "";
        var counter = el("note-counter");
        if (counter) {
          var note = el("note");
          var max = note ? parseInt(note.getAttribute("maxlength"), 10) || 500 : 500;
          counter.textContent = "0 / " + max + " characters";
          counter.classList.remove("is-warn");
        }
        var hint = el("severity-hint");
        if (hint) hint.textContent = "Pick the severity that matches what the supervisor needs to see today.";
        success.hidden = true;
        form.style.display = "";
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function labelForType(t) {
    return ({
      "short": "Short shipment",
      "damaged": "Damaged goods",
      "mislabeled": "Mislabeled",
      "returned-to-carrier": "Returned to carrier",
      "qty-mismatch": "Quantity mismatch"
    })[t] || t;
  }
})();
