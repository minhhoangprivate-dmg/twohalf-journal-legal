// Nguồn: DrawJournal/Docs/Legal/lang.js — chỉnh cho Two-Half Journal.
// Chọn ngôn ngữ: ?lang=vi | lựa chọn đã lưu | ngôn ngữ của trình duyệt (mặc định tiếng Anh).
(function () {
  var param = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("twohalf-lang"); } catch (e) {}
  var lang = param || saved || ((navigator.language || "").toLowerCase().indexOf("vi") === 0 ? "vi" : "en");
  if (lang !== "vi") lang = "en";
  function apply(next) {
    document.documentElement.lang = next;
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set") === next ? "true" : "false");
    }
    var title = document.querySelector("title");
    if (title && title.getAttribute("data-" + next)) title.textContent = title.getAttribute("data-" + next);
    try { localStorage.setItem("twohalf-lang", next); } catch (e) {}
  }
  document.documentElement.lang = lang;
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () { apply(this.getAttribute("data-set")); });
    }
  });
})();
