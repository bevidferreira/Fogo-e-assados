(function () {
  "use strict";

  var WHATSAPP_NUMBER = "244928727218";
  var WHATSAPP_BASE = "https://wa.me/" + WHATSAPP_NUMBER;

  function buildWhatsAppUrl(message) {
    return WHATSAPP_BASE + "?text=" + encodeURIComponent(message);
  }

  function buildProductMessage(productName, sizeLabel, priceLabel) {
    if (sizeLabel) {
      return (
        "Olá, Fogo & Tradição! Gostaria de encomendar " +
        productName +
        ". Tamanho: " +
        sizeLabel +
        ". Preço apresentado: " +
        priceLabel +
        ". Gostaria de confirmar a disponibilidade."
      );
    }
    return (
      "Olá, Fogo & Tradição! Gostaria de encomendar " +
      productName +
      ". Preço apresentado: " +
      priceLabel +
      ". Gostaria de confirmar a disponibilidade."
    );
  }

  function buildCabazMessage(cabazName, priceLabel) {
    return (
      "Olá, Fogo & Tradição! Gostaria de encomendar o " +
      cabazName +
      " (" +
      priceLabel +
      "). Gostaria de confirmar a disponibilidade."
    );
  }

  function initProductSizeSelectors() {
    var productCards = document.querySelectorAll("[data-product-card]");

    productCards.forEach(function (card) {
      var productName = card.getAttribute("data-product-name") || "";
      var orderButton = card.querySelector("[data-order-button]");
      var sizeButtons = card.querySelectorAll("[data-size-option]");

      if (!orderButton) {
        return;
      }

      if (sizeButtons.length === 0) {
        var fixedPrice = card.getAttribute("data-fixed-price") || "";
        var fixedMessage =
          card.getAttribute("data-custom-message") ||
          buildProductMessage(productName, "", fixedPrice);
        orderButton.setAttribute("href", buildWhatsAppUrl(fixedMessage));
        return;
      }

      function selectSize(targetBtn) {
        sizeButtons.forEach(function (btn) {
          var isTarget = btn === targetBtn;
          btn.classList.toggle("is-selected", isTarget);
          btn.setAttribute("aria-checked", isTarget ? "true" : "false");
        });

        var sizeLabel = targetBtn.getAttribute("data-size") || "";
        var priceLabel = targetBtn.getAttribute("data-price") || "";
        var message = buildProductMessage(productName, sizeLabel, priceLabel);

        orderButton.setAttribute("href", buildWhatsAppUrl(message));
        orderButton.setAttribute(
          "aria-label",
          "Encomendar " + productName + " (" + sizeLabel + " - " + priceLabel + ") pelo WhatsApp"
        );
      }

      sizeButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectSize(btn);
        });
      });

      var initialSelected =
        card.querySelector("[data-size-option].is-selected") || sizeButtons[0];
      if (initialSelected) {
        selectSize(initialSelected);
      }
    });
  }

  function initCabazButtons() {
    var cabazButtons = document.querySelectorAll("[data-cabaz-button]");
    cabazButtons.forEach(function (btn) {
      var cabazName = btn.getAttribute("data-cabaz-name") || "";
      var cabazPrice = btn.getAttribute("data-cabaz-price") || "";
      var message = buildCabazMessage(cabazName, cabazPrice);
      btn.setAttribute("href", buildWhatsAppUrl(message));
    });
  }

  function initDirectWhatsAppLinks() {
    var directLinks = document.querySelectorAll("[data-whatsapp-direct]");
    directLinks.forEach(function (link) {
      var customText =
        link.getAttribute("data-whatsapp-text") ||
        "Olá, Fogo & Tradição! Gostaria de fazer uma encomenda. Podem confirmar a disponibilidade?";
      link.setAttribute("href", buildWhatsAppUrl(customText));
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var mobileNav = document.getElementById("mobile-menu");

    if (!toggle || !mobileNav) {
      return;
    }

    function setOpen(isOpen) {
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
      if (isOpen) {
        mobileNav.removeAttribute("hidden");
      } else {
        mobileNav.setAttribute("hidden", "");
      }
    }

    toggle.addEventListener("click", function () {
      var isCurrentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isCurrentlyOpen);
    });

    var mobileLinks = mobileNav.querySelectorAll("a");
    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 860 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  function initImageFallbacks() {
    var images = document.querySelectorAll("img[data-fallback-id]");
    images.forEach(function (img) {
      var fallbackId = img.getAttribute("data-fallback-id");
      var fallbackEl = fallbackId ? document.getElementById(fallbackId) : null;
      if (!fallbackEl) {
        return;
      }
      img.addEventListener("error", function () {
        img.style.display = "none";
        fallbackEl.removeAttribute("hidden");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initProductSizeSelectors();
    initCabazButtons();
    initDirectWhatsAppLinks();
    initMobileMenu();
    initImageFallbacks();
  });
})();
