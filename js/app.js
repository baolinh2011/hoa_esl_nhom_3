(function () {
  "use strict";

  function normalizeText(value) {
    return (value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();
  }

  function pickEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(function (v) { return /^en(-|_)(GB|US)/i.test(v.lang); }) ||
      voices.find(function (v) { return /^en/i.test(v.lang); }) ||
      null
    );
  }

  function initPronunciation() {
    var speakButtons = document.querySelectorAll("[data-speak]");
    if (!speakButtons.length) return;

    speakButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-speak") || "";
        var feedback = btn.parentElement ? btn.parentElement.querySelector(".speak-feedback") : null;

        if (!("speechSynthesis" in window)) {
          if (feedback) {
            feedback.textContent = "Trình duyệt chưa hỗ trợ đọc giọng nói (SpeechSynthesis).";
          }
          return;
        }

        window.speechSynthesis.cancel();
        var utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US";
        utterance.rate = 0.92;
        var voice = pickEnglishVoice();
        if (voice) utterance.voice = voice;

        btn.classList.add("is-speaking");
        if (feedback) feedback.textContent = "Speaking…";

        utterance.onend = function () {
          btn.classList.remove("is-speaking");
          if (feedback) feedback.textContent = "";
        };

        utterance.onerror = function () {
          btn.classList.remove("is-speaking");
          if (feedback) {
            feedback.textContent = "Không thể phát âm thanh trên thiết bị này.";
          }
        };

        window.speechSynthesis.speak(utterance);
      });
    });
  }

  function initHomeFilters() {
    var searchInput = document.getElementById("term-search");
    var clearBtn = document.getElementById("search-clear");
    var cards = Array.prototype.slice.call(document.querySelectorAll(".term-card"));
    var filterPills = Array.prototype.slice.call(document.querySelectorAll("[data-filter-cat]"));
    var countEl = document.getElementById("result-count");
    var emptyEl = document.getElementById("empty-state");
    var resetBtn = document.getElementById("reset-filters");

    if (!searchInput || !cards.length) return;

    var activeCategory = "all";

    function updateCards() {
      var rawQuery = searchInput.value || "";
      var query = normalizeText(rawQuery);
      var visibleCount = 0;

      if (clearBtn) {
        clearBtn.classList.toggle("is-visible", rawQuery.length > 0);
      }

      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category") || "";
        var haystack = normalizeText(card.getAttribute("data-search") || card.textContent);
        var matchesCat = activeCategory === "all" || cat === activeCategory;
        var matchesQuery = !query || haystack.indexOf(query) !== -1;
        var show = matchesCat && matchesQuery;

        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (countEl) {
        countEl.textContent = "Hiển thị " + visibleCount + " / " + cards.length + " thuật ngữ";
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    searchInput.addEventListener("input", updateCards);

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        searchInput.focus();
        updateCards();
      });
    }

    filterPills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        activeCategory = pill.getAttribute("data-filter-cat") || "all";
        filterPills.forEach(function (p) {
          p.classList.toggle("is-active", p === pill);
        });
        updateCards();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeCategory = "all";
        searchInput.value = "";
        filterPills.forEach(function (p) {
          p.classList.toggle("is-active", p.getAttribute("data-filter-cat") === "all");
        });
        updateCards();
      });
    }

    updateCards();
  }

  function initPrintHandbook() {
    var printBtn = document.getElementById("print-handbook-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  function initAboutModal() {
    var openBtn = document.getElementById("about-team-btn");
    var modal = document.getElementById("about-team-modal");
    if (!openBtn || !modal) return;

    var closeButtons = modal.querySelectorAll("[data-modal-close]");

    function openModal() {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      var closeBtn = modal.querySelector(".modal-close-btn");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", openModal);

    closeButtons.forEach(function (btn) {
      btn.addEventListener("click", closeModal);
    });

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPronunciation();
    initHomeFilters();
    initPrintHandbook();
    initAboutModal();
  });
})();
