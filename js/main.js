// Saravana Painting Service — site script
// WhatsApp number used by the enquiry form (country code + number, no spaces or +)
var WHATSAPP_NUMBER = "919962802596";

document.addEventListener("DOMContentLoaded", function () {
  // ----- Mobile menu -----
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ----- Reveal on scroll -----
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // ----- Click tracking (works once Google Analytics is switched on) -----
  function track(name, label) {
    if (typeof window.gtag === "function") window.gtag("event", name, { event_label: label || "" });
  }
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener("click", function () { track("click_call", location.pathname); });
  });
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
    a.addEventListener("click", function () { track("click_whatsapp", location.pathname); });
  });

  // ----- Gallery lightbox -----
  var gallery = document.querySelectorAll(".gallery button[data-full]");
  var lb = document.querySelector(".lightbox");
  if (gallery.length && lb) {
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("p");
    var idx = 0;
    var show = function (i) {
      idx = (i + gallery.length) % gallery.length;
      var b = gallery[idx];
      lbImg.src = b.getAttribute("data-full");
      lbImg.alt = b.querySelector("img").alt;
      lbCap.textContent = b.getAttribute("data-caption") || "";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    };
    var hide = function () { lb.classList.remove("open"); document.body.style.overflow = ""; };
    gallery.forEach(function (b, i) { b.addEventListener("click", function () { show(i); }); });
    lb.querySelector(".lb-close").addEventListener("click", hide);
    lb.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) hide(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") hide();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  // ----- WhatsApp enquiry form -----
  var form = document.getElementById("enquiry-form");
  if (form) {
    var err = form.querySelector(".form-error");
    var preview = document.querySelector(".form-preview");
    var pre = preview ? preview.querySelector("pre") : null;
    var send = preview ? preview.querySelector("a") : null;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { var el = form.querySelector("#" + id); return el ? el.value.trim() : ""; };
      var name = v("f-name"), phone = v("f-phone"), area = v("f-area"), need = v("f-need"), msg = v("f-msg");
      if (!name || !/^[0-9+\s-]{10,15}$/.test(phone) || !need) {
        err.textContent = "Please enter your name, a valid phone number and the work you need.";
        return;
      }
      err.textContent = "";
      var text = "Hello Saravana Painting Service, I would like a quote.\n" +
        "Name: " + name + "\nPhone: " + phone +
        (area ? "\nArea: " + area : "") + "\nWork needed: " + need +
        (msg ? "\nDetails: " + msg : "");
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
      if (pre) pre.textContent = text;
      if (send) send.href = url;
      if (preview) { preview.classList.add("show"); preview.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
      track("generate_lead", need);
    });
  }

  // ----- Footer year -----
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
