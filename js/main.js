/* =========================================================
   微暖菓子室 WarmCrumb Patisserie — 共用腳本
   1. 手機版漢堡選單
   2. 產品頁分類篩選
   3. WhatsApp 落單事件追蹤 (dataLayer -> GA4: whatsapp_click)
   ========================================================= */

(function () {
  "use strict";

  // 確保 window.dataLayer 已初始化
  window.dataLayer = window.dataLayer || [];

  // 1. 手機版導覽列切換
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var navLinks = document.querySelector("[data-nav-links]");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open");
    });
  }

  // 2. 產品頁分類篩選
  var filterButtons = document.querySelectorAll("[data-filter]");
  var productCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        productCards.forEach(function (card) {
          var category = card.getAttribute("data-category");
          if (target === "all" || category === target) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // 3. WhatsApp 點擊追蹤：推送 whatsapp_click 至 dataLayer (供 GTM 觸發 GA4 事件)
  var whatsappLinks = document.querySelectorAll("[data-whatsapp]");

  whatsappLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var cakeName = link.getAttribute("data-cake") || "一般查詢";
      var buttonLocation = link.getAttribute("data-location") || "unknown";

      window.dataLayer.push({
        event: "whatsapp_click",
        cake_name: cakeName,
        button_location: buttonLocation,
        page_path: window.location.pathname,
        page_title: document.title
      });
    });
  });
})();
