(function () {
  "use strict";

  var QUIZ_QUESTIONS = [
    {
      id: 1,
      questionVi: "Thuật ngữ tiếng Anh nào tương ứng với “nguyên tố hóa học”?",
      questionEn: "Which English term means “nguyên tố hóa học”?",
      options: [
        "Chemical property",
        "Chemical element",
        "Synthetic element",
        "Atomic structure"
      ],
      correctIndex: 1,
      explanationVi: "“Chemical element” là nguyên tố hóa học — chất không thể phân tách thành các chất đơn giản hơn và gồm các nguyên tử có cùng điện tích hạt nhân.",
      explanationEn: "“Chemical element” refers to a substance made of atoms all having the same nuclear charge.",
      termSlug: "chemical-element",
      termLabel: "Chemical element · Nguyên tố hóa học"
    },
    {
      id: 2,
      questionVi: "Carbon có số hiệu nguyên tử (Z) bằng 6. Điều này có nghĩa mỗi nguyên tử Carbon có bao nhiêu proton trong hạt nhân?",
      questionEn: "Carbon has an atomic number of 6. How many protons does every carbon atom have in its nucleus?",
      options: [
        "12 proton",
        "8 proton",
        "6 proton",
        "14 proton"
      ],
      correctIndex: 2,
      explanationVi: "Số hiệu nguyên tử (Atomic number, Z) chính là số proton có trong hạt nhân của nguyên tử nguyên tố đó.",
      explanationEn: "The atomic number equals the number of protons found in the nucleus of an atom.",
      termSlug: "atomic-number",
      termLabel: "Atomic number · Số hiệu nguyên tử"
    },
    {
      id: 3,
      questionVi: "Trong ký hiệu nguyên tử ³⁵₁₇Cl (Nuclide symbol for Chlorine), con số 35 ở phía trên bên trái biểu thị đại lượng nào?",
      questionEn: "In the nuclide symbol ³⁵₁₇Cl, what does the top-left number 35 represent?",
      options: [
        "Số khối (Mass number A)",
        "Số hiệu nguyên tử (Atomic number Z)",
        "Số electron (Number of electrons)",
        "Nhiệt độ nóng chảy (Melting point)"
      ],
      correctIndex: 0,
      explanationVi: "Trong ký hiệu nguyên tử ᴬ_Z X, số A ở phía trên là số khối (tổng số proton và neutron), còn Z = 17 ở dưới là số hiệu nguyên tử.",
      explanationEn: "In nuclide notation, the top number (A = 35) is the mass number, while the bottom number (Z = 17) is the atomic number.",
      termSlug: "nuclide-symbol",
      termLabel: "Nuclide symbol · Ký hiệu nguyên tử"
    },
    {
      id: 4,
      questionVi: "Các đồng vị của Carbon (Carbon-12, Carbon-13, Carbon-14) khác nhau ở đặc điểm nào trong hạt nhân?",
      questionEn: "How do the isotopes of carbon (Carbon-12, Carbon-13, Carbon-14) differ from one another?",
      options: [
        "Khác số proton (Different number of protons)",
        "Khác số neutron (Different number of neutrons)",
        "Khác ký hiệu hóa học (Different chemical symbols)",
        "Khác số hiệu nguyên tử (Different atomic numbers)"
      ],
      correctIndex: 1,
      explanationVi: "Đồng vị (Isotope) là các nguyên tử của cùng một nguyên tố nên có cùng số proton (6p), nhưng khác nhau về số neutron (6n, 7n, 8n).",
      explanationEn: "Isotopes of an element have the same number of protons but different numbers of neutrons in their nuclei.",
      termSlug: "isotope",
      termLabel: "Isotope · Đồng vị"
    },
    {
      id: 5,
      questionVi: "Tritium (³₁H) có hạt nhân kém ổn định và tự phân rã phóng xạ theo thời gian để biến đổi thành hạt nhân khác. Tritium thuộc loại nào?",
      questionEn: "Tritium (³₁H) is unstable and undergoes radioactive conversion into a more stable nucleus. What kind of isotope is it?",
      options: [
        "Stable isotope (Đồng vị bền)",
        "Unstable isotope (Đồng vị không bền)",
        "Synthetic element (Nguyên tố tổng hợp)",
        "Physical property (Tính chất vật lý)"
      ],
      correctIndex: 1,
      explanationVi: "Tritium là đồng vị không bền (Unstable isotope) của hydrogen, khác với Protium và Deuterium là các đồng vị bền.",
      explanationEn: "Tritium is an unstable isotope of hydrogen that undergoes radioactive decay.",
      termSlug: "unstable-isotope",
      termLabel: "Unstable isotope · Đồng vị không bền"
    },
    {
      id: 6,
      questionVi: "Khối lượng nguyên tử của một nguyên tố (ví dụ Carbon ≈ 12,011) thường được biểu thị bằng đơn vị nào?",
      questionEn: "In what unit is the atomic mass of an element (such as carbon ≈ 12.011) usually expressed?",
      options: [
        "Độ C (°C)",
        "Đơn vị khối lượng nguyên tử (amu)",
        "Ampe (A)",
        "Vôn (V)"
      ],
      correctIndex: 1,
      explanationVi: "Nguyên tử khối (Relative atomic mass) thường được biểu thị bằng đơn vị khối lượng nguyên tử — atomic mass units (amu).",
      explanationEn: "Atomic mass is usually expressed in atomic mass units (amu).",
      termSlug: "relative-atomic-mass",
      termLabel: "Relative atomic mass · Nguyên tử khối"
    },
    {
      id: 7,
      questionVi: "Ở điều kiện chuẩn, nhiệt độ sôi (Boiling point) của nước là bao nhiêu?",
      questionEn: "What is the boiling point of water under standard conditions?",
      options: [
        "0°C",
        "50°C",
        "100°C",
        "3422°C"
      ],
      correctIndex: 2,
      explanationVi: "Nước có nhiệt độ sôi là 100°C (còn 3422°C là nhiệt độ nóng chảy của kim loại Tungsten).",
      explanationEn: "Water has a boiling point of 100°C (whereas 3422°C is the melting point of tungsten).",
      termSlug: "boiling-point",
      termLabel: "Boiling point · Nhiệt độ sôi"
    },
    {
      id: 8,
      questionVi: "Phương pháp nào dùng để ion hóa mẫu (như NaCl), phân tách và đo tỉ lệ khối lượng trên điện tích (m/z) của ion?",
      questionEn: "Which method is used to ionize a sample (such as NaCl) and measure the mass-to-charge ratio of its ions?",
      options: [
        "Mass spectrometry (Phương pháp phổ khối lượng)",
        "Boiling point (Nhiệt độ sôi)",
        "Nuclide symbol (Ký hiệu nguyên tử)",
        "Melting point (Nhiệt độ nóng chảy)"
      ],
      correctIndex: 0,
      explanationVi: "Mass spectrometry (phương pháp phổ khối lượng) giúp ion hóa mẫu và đo đạc tỉ lệ m/z để xác định thành phần hoặc nguyên tử khối.",
      explanationEn: "Mass spectrometry ionizes, measures, and compares the mass and electrical charge of ions.",
      termSlug: "mass-spectrometry",
      termLabel: "Mass spectrometry · Phương pháp phổ khối lượng"
    },
    {
      id: 9,
      questionVi: "Phát biểu nào sau đây đúng về nguyên tố tổng hợp (Synthetic element), ví dụ như Nobelium?",
      questionEn: "Which statement is true about synthetic elements, such as Nobelium?",
      options: [
        "Có rất nhiều trong nước biển tự nhiên",
        "Không có sẵn trong tự nhiên, được con người tạo ra qua phản ứng hạt nhân",
        "Là một trạng thái vật lý của nước",
        "Có nhiệt độ sôi luôn bằng 100°C"
      ],
      correctIndex: 1,
      explanationVi: "Nguyên tố tổng hợp (Synthetic element) không có sẵn trong tự nhiên trên Trái Đất mà được tạo ra nhân tạo thông qua các phản ứng hạt nhân.",
      explanationEn: "A synthetic element does not occur naturally on Earth and is produced artificially by manipulating atomic nuclei.",
      termSlug: "synthetic-element",
      termLabel: "Synthetic element · Nguyên tố tổng hợp"
    },
    {
      id: 10,
      questionVi: "Việc nước có thể tồn tại tự nhiên ở ba trạng thái rắn, lỏng, khí mà không làm thay đổi bản chất hóa học là ví dụ cho khái niệm nào?",
      questionEn: "Water existing naturally as solid, liquid, and gas without changing its chemical identity is an example of which concept?",
      options: [
        "Chemical property (Tính chất hóa học)",
        "Physical property (Tính chất vật lý)",
        "Unstable isotope (Đồng vị không bền)",
        "Atomic number (Số hiệu nguyên tử)"
      ],
      correctIndex: 1,
      explanationVi: "Tính chất vật lý (Physical property) có thể quan sát hoặc đo được mà không làm thay đổi bản chất hóa học của chất; còn phản ứng của Na với nước tạo chất mới thuộc về tính chất hóa học.",
      explanationEn: "A physical property can be observed or measured without changing the substance's chemical identity.",
      termSlug: "physical-property",
      termLabel: "Physical property · Tính chất vật lý"
    }
  ];

  var LETTERS = ["A", "B", "C", "D"];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var SUP_MAP = {
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
    "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ᴬ": "A"
  };

  var SUB_MAP = {
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
    "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "Z": "Z"
  };

  function decodeChars(text, map) {
    return text.split("").map(function (ch) { return map[ch] || ch; }).join("");
  }

  function formatText(str) {
    var safe = escapeHtml(str);
    return safe.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹ᴬ]+)(?:_([Z₀₁₂₃₄₅₆₇₈₉]+)|([₀₁₂₃₄₅₆₇₈₉]+))\s*([A-Z][a-z]?)/g, function (_, sup, subUnderscore, subPlain, sym) {
      var mass = decodeChars(sup, SUP_MAP);
      var atomic = decodeChars(subUnderscore || subPlain, SUB_MAP);
      return (
        '<span class="nuclide-txt">' +
          '<span class="nuclide-txt-nums"><span>' + mass + "</span><span>" + atomic + "</span></span>" +
          '<span class="nuclide-txt-sym">' + sym + "</span>" +
        "</span>"
      );
    });
  }

  function shuffleArray(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initQuiz() {
    var root = document.getElementById("quiz-app");
    if (!root) return;

    var state = {
      questions: QUIZ_QUESTIONS.slice(),
      currentIndex: 0,
      score: 0,
      streak: 0,
      answered: false,
      selectedIndex: -1,
      history: []
    };

    function renderQuestion() {
      var q = state.questions[state.currentIndex];
      var total = state.questions.length;
      var pct = Math.round(((state.currentIndex + (state.answered ? 1 : 0)) / total) * 100);

      var optionsHtml = q.options
        .map(function (opt, idx) {
          var cls = "quiz-option-btn";
          if (state.answered) {
            if (idx === q.correctIndex) {
              cls += " is-correct";
            } else if (idx === state.selectedIndex) {
              cls += " is-wrong";
            } else {
              cls += " is-dimmed";
            }
          }
          var disabledAttr = state.answered ? " disabled" : "";
          return (
            '<button type="button" class="' + cls + '" data-option-idx="' + idx + '"' + disabledAttr + ">" +
              '<span class="option-letter">' + LETTERS[idx] + "</span>" +
              '<span class="option-text">' + formatText(opt) + "</span>" +
            "</button>"
          );
        })
        .join("");

      var feedbackHtml = "";
      if (state.answered) {
        var isRight = state.selectedIndex === q.correctIndex;
        var fbCls = isRight ? "quiz-feedback is-correct" : "quiz-feedback is-wrong";
        var fbTitle = isRight ? "✓ Chính xác! · Correct!" : "✕ Chưa đúng! · Not quite!";
        var nextLabel = state.currentIndex < total - 1 ? "Câu tiếp theo →" : "Xem kết quả →";

        feedbackHtml =
          '<div class="' + fbCls + '" role="status" aria-live="polite">' +
            '<div class="quiz-feedback-title">' + fbTitle + "</div>" +
            '<p class="quiz-feedback-text">' + formatText(q.explanationVi) + "</p>" +
            '<p class="quiz-feedback-en">' + formatText(q.explanationEn) + "</p>" +
            '<div class="quiz-feedback-footer">' +
              '<a class="quiz-term-link" href="terms/' + escapeHtml(q.termSlug) + '.html">Xem lại thuật ngữ: ' + escapeHtml(q.termLabel) + " ↗</a>" +
              '<button type="button" class="btn btn-primary" id="quiz-next-btn">' + nextLabel + "</button>" +
            "</div>" +
          "</div>";
      }

      root.innerHTML =
        '<div class="quiz-shell">' +
          '<div class="quiz-topbar">' +
            '<div class="quiz-progress-meta">' +
              '<span class="quiz-step-label">Câu ' + (state.currentIndex + 1) + " / " + total + "</span>" +
              '<div class="quiz-badges">' +
                '<span class="quiz-stat-badge is-score">Điểm: <strong>' + state.score + "</strong></span>" +
                '<span class="quiz-stat-badge is-streak">Chuỗi đúng: <strong>' + state.streak + "</strong></span>" +
              "</div>" +
            "</div>" +
            '<div class="quiz-progress-track" aria-hidden="true">' +
              '<div class="quiz-progress-fill" style="width: ' + pct + '%"></div>' +
            "</div>" +
          "</div>" +
          '<article class="quiz-card">' +
            '<span class="cat-pill" style="margin-bottom: 12px; display: inline-block;">Kiến thức căn bản · Basic Level</span>' +
            '<h2 class="quiz-question-vi">' + formatText(q.questionVi) + "</h2>" +
            '<p class="quiz-question-en">' + formatText(q.questionEn) + "</p>" +
            '<div class="quiz-options">' + optionsHtml + "</div>" +
            feedbackHtml +
          "</article>" +
        "</div>";

      root.querySelectorAll("[data-option-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.answered) return;
          var idx = parseInt(btn.getAttribute("data-option-idx"), 10);
          var isRight = idx === q.correctIndex;
          state.answered = true;
          state.selectedIndex = idx;
          if (isRight) {
            state.score += 1;
            state.streak += 1;
          } else {
            state.streak = 0;
          }
          state.history.push({
            question: q,
            selectedIndex: idx,
            isCorrect: isRight
          });
          renderQuestion();
        });
      });

      var nextBtn = document.getElementById("quiz-next-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          if (state.currentIndex < state.questions.length - 1) {
            state.currentIndex += 1;
            state.answered = false;
            state.selectedIndex = -1;
            renderQuestion();
          } else {
            renderResults();
          }
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }

    function getRankInfo(score, total) {
      var ratio = score / total;
      if (ratio >= 0.9) {
        return { title: "Xuất sắc! · Chemistry Master", desc: "Bạn đã nắm rất vững các thuật ngữ Hóa học song ngữ chương 1!" };
      }
      if (ratio >= 0.7) {
        return { title: "Làm tốt lắm! · Great Job", desc: "Kiến thức căn bản của bạn rất chắc — hãy xem lại một vài câu chưa đúng nhé." };
      }
      if (ratio >= 0.5) {
        return { title: "Khá tốt! · Good Effort", desc: "Bạn đã hiểu được phần lớn khái niệm cơ bản. Thử ôn lại các thẻ thuật ngữ và chơi lại nhé!" };
      }
      return { title: "Cố gắng thêm nhé! · Keep Practicing", desc: "Hãy đọc lại trang chủ từ điển thuật ngữ rồi thử sức lại lần nữa!" };
    }

    function renderResults() {
      var total = state.questions.length;
      var pct = Math.round((state.score / total) * 100);
      var rank = getRankInfo(state.score, total);

      var reviewHtml = state.history
        .map(function (item, idx) {
          var q = item.question;
          var cls = item.isCorrect ? "quiz-review-item is-correct" : "quiz-review-item is-wrong";
          var statusText = item.isCorrect ? "✓ Đúng" : "✕ Sai";
          var yourAnswer = q.options[item.selectedIndex];
          var correctAnswer = q.options[q.correctIndex];

          return (
            '<li class="' + cls + '">' +
              '<div class="quiz-review-head">' +
                '<span class="quiz-review-num">Câu ' + (idx + 1) + "</span>" +
                '<span class="quiz-review-status">' + statusText + "</span>" +
              "</div>" +
              '<div class="quiz-review-q">' + formatText(q.questionVi) + "</div>" +
              '<div class="quiz-review-ans">' +
                (item.isCorrect
                  ? "<span>Đáp án: <strong>" + formatText(correctAnswer) + "</strong></span>"
                  : "<span>Bạn chọn: <strong>" + formatText(yourAnswer) + "</strong> · Đáp án đúng: <strong>" + formatText(correctAnswer) + "</strong></span>") +
              "</div>" +
              '<a class="quiz-term-link" href="terms/' + escapeHtml(q.termSlug) + '.html">Ôn lại: ' + escapeHtml(q.termLabel) + " →</a>" +
            "</li>"
          );
        })
        .join("");

      root.innerHTML =
        '<div class="quiz-shell">' +
          '<section class="quiz-results-card">' +
            '<div class="quiz-score-circle">' +
              '<span class="quiz-score-num">' + state.score + "/" + total + "</span>" +
              '<span class="quiz-score-pct">' + pct + "%</span>" +
            "</div>" +
            '<h2 class="quiz-rank-title">' + escapeHtml(rank.title) + "</h2>" +
            '<p class="quiz-rank-desc">' + escapeHtml(rank.desc) + "</p>" +
            '<div class="quiz-result-actions">' +
              '<button type="button" class="btn btn-primary" id="quiz-replay-btn">Chơi lại (Trộn câu hỏi)</button>' +
              '<a class="btn btn-outline" href="index.html">← Quay về Trang chủ</a>' +
            "</div>" +
          "</section>" +
          '<section class="quiz-review-section">' +
            '<h3>Tổng kết 10 câu hỏi</h3>' +
            '<ul class="quiz-review-list">' + reviewHtml + "</ul>" +
          "</section>" +
        "</div>";

      var replayBtn = document.getElementById("quiz-replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          state.questions = shuffleArray(QUIZ_QUESTIONS);
          state.currentIndex = 0;
          state.score = 0;
          state.streak = 0;
          state.answered = false;
          state.selectedIndex = -1;
          state.history = [];
          renderQuestion();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }

    renderQuestion();
  }

  document.addEventListener("DOMContentLoaded", initQuiz);
})();
