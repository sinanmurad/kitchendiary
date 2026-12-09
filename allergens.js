// Customer allergen page. Reads ?t=<token> and shows the business's list.
// Everything is inserted with textContent (never innerHTML), so text from
// the server can't run as code.
(function () {
  var NAMES = {
    celery: "Celery", gluten: "Cereals containing gluten",
    crustaceans: "Crustaceans", eggs: "Eggs", fish: "Fish", lupin: "Lupin",
    milk: "Milk", molluscs: "Molluscs", mustard: "Mustard",
    nuts: "Tree nuts", peanuts: "Peanuts", sesame: "Sesame", soya: "Soya",
    sulphites: "Sulphur dioxide / sulphites"
  };
  var API = "https://vaasayabtisqzvtqkqpn.supabase.co/functions/v1/allergens";
  var list = document.getElementById("list");
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function names(a) {
    return a.filter(function (k) { return NAMES[k]; })
      .map(function (k) { return NAMES[k]; }).join(", ");
  }
  function fail(msg) { list.textContent = msg; }

  var t = new URLSearchParams(location.search).get("t") || "";
  if (!/^[0-9a-f]{32}$/.test(t)) return fail("This link is not valid. Please ask a member of staff.");
  fetch(API + "?t=" + t, { credentials: "omit", referrerPolicy: "no-referrer" })
    .then(function (r) {
      if (r.status === 404) throw new Error("gone");
      if (!r.ok) throw new Error("err");
      return r.json();
    })
    .then(function (d) {
      document.getElementById("biz").textContent = d.name || "";
      if (d.name) document.title = "Allergen information - " + d.name;
      document.getElementById("upd").textContent = d.updated ? "Updated " + d.updated : "";
      list.textContent = "";
      (d.dishes || []).forEach(function (x) {
        var row = el("div", "dish");
        row.appendChild(el("div", "n", x.n));
        var a = names(x.a || []);
        row.appendChild(a ? el("div", "c", "Contains: " + a)
                          : el("div", "none", "None of the 14 allergens"));
        var m = names(x.m || []);
        if (m) row.appendChild(el("div", "m", "May contain: " + m));
        list.appendChild(row);
      });
      if (!(d.dishes || []).length) fail("No dishes listed yet. Please ask a member of staff.");
    })
    .catch(function (e) {
      fail(e.message === "gone"
        ? "This allergen list is no longer available. Please ask a member of staff."
        : "Could not load the list. Please ask a member of staff.");
    });
})();
