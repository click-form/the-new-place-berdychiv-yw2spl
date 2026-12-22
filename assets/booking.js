/* Booking form sender. Works only after ENDPOINT is set (see backend/README.md). */
(function () {
  var ENDPOINT = "";
  if (!ENDPOINT) return;
  function init() {
    var f = document.getElementById("demo-reservation");
    if (!f) return;
    var hp = document.createElement("input");
    hp.type = "text"; hp.name = "website"; hp.tabIndex = -1; hp.autocomplete = "off";
    hp.setAttribute("aria-hidden", "true");
    hp.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
    f.appendChild(hp);
    var busy = false;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (busy) return;
      busy = true;
      var s = document.getElementById("reserve-status");
      var uk = (document.documentElement.lang || "uk").slice(0, 2) === "uk";
      function show(ok) {
        if (!s) return;
        s.hidden = false;
        s.textContent = ok
          ? (uk ? "Дякуємо! Бронювання надіслано, ми зателефонуємо для підтвердження." : "Thank you! Your booking was sent, we will call to confirm.")
          : (uk ? "Не вдалося надіслати. Спробуйте ще раз або зателефонуйте нам." : "Could not send. Please try again or call us.");
      }
      var body = {
        name: f.elements.name.value, phone: f.elements.phone.value,
        date: f.elements.date.value, time: f.elements.time.value,
        guests: f.elements.guests ? f.elements.guests.value : "", comment: f.elements.comment ? f.elements.comment.value : "", website: hp.value
      };
      fetch(ENDPOINT, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { show(r.ok && j.ok); if (r.ok && j.ok) f.reset(); }); })
        .catch(function () { show(false); })
        .then(function () { busy = false; });
    }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
