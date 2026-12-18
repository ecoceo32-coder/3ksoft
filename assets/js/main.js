/* 3K소프트 AutoXML Security — 3ksoft.kr
   헤더 스크롤 상태, 모바일 메뉴, 스크롤 등장, 도입 상담 폼(공용 Apps Script 접수) */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 모바일 메뉴 ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    var setNav = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    };
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setNav(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setNav(false);
    });
  }

  /* ---------- 스크롤 등장 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if ("IntersectionObserver" in window && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
    } else {
      Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-in"); });
    }
  }

  /* ---------- 도입 상담 폼 (공용 Apps Script 웹앱) ---------- */
  var form = document.getElementById("consultForm");
  if (form) {
    var status = document.getElementById("formStatus");
    var submitBtn = document.getElementById("consultSubmit");
    var btnLabel = submitBtn ? submitBtn.textContent : "";
    var sending = false;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (!window.Intake) {
        setStatus("err", "전송 기능을 불러오지 못했습니다. ecoceo32@gmail.com 으로 메일을 보내 주세요.");
        return;
      }
      sending = true;
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "접수 중입니다"; }
      setStatus("", "접수 중입니다.");

      var formName = form.getAttribute("data-kind") || "도입 상담 신청";
      window.Intake.sendForm("3ksoft", formName, form)
        .then(function (ok) {
          if (ok) {
            setStatus("ok", form.getAttribute("data-success") || "상담 신청이 접수되었습니다. 영업일 기준 1~2일 안에 담당자가 연락드립니다.");
            form.reset();
            return true;
          }
          throw new Error("failed");
        })
        .catch(function () {
          setStatus("err", "전송이 완료되지 않았습니다. ecoceo32@gmail.com 으로 메일을 보내 주세요.");
          return false;
        })
        .then(function () {
          sending = false;
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = btnLabel; }
        });
    });

    function setStatus(kind, text) {
      if (!status) return;
      status.textContent = text;
      status.className = "form-status" + (kind ? " " + kind : "");
    }
  }

  /* ---------- FAQ: 한 번에 하나만 열기 ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  Array.prototype.forEach.call(faqItems, function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      Array.prototype.forEach.call(faqItems, function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });
})();
