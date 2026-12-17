/**
 * 中堅・中小企業向けサステナビリティ経営実践セミナー 2026
 * メインスクリプト（プログレッシブエンハンスメント）
 */
(function () {
  "use strict";

  /* Chrome height for mobile overlay nav */
  var chrome = document.querySelector(".site-chrome");

  function setChromeHeight() {
    if (!chrome) return;
    document.documentElement.style.setProperty("--chrome-height", chrome.offsetHeight + "px");
  }

  setChromeHeight();
  window.addEventListener("resize", setChromeHeight);

  /* Header fades to 50% while scrolling */
  if (chrome) {
    var updateChromeScroll = function () {
      chrome.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", updateChromeScroll, { passive: true });
    updateChromeScroll();
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );

      revealEls.forEach(function (el, index) {
        if (el.classList.contains("is-visible")) return;
        el.style.setProperty("--reveal-delay", Math.min(index % 6, 5) * 0.06 + "s");
        revealObserver.observe(el);
      });
    }
  }

  /* ABOUT: one sequential emphasis per step, triggered when visible. */
  var journeyCards = document.querySelectorAll("#about .journey-step");
  var journeyMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (journeyCards.length && !journeyMotion.matches && "IntersectionObserver" in window) {
    var journeyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("journey-entered");
        journeyObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    journeyCards.forEach(function (card, index) {
      card.style.setProperty("--journey-delay", (window.matchMedia("(max-width: 700px)").matches ? 0 : index * 0.65) + "s");
      card.classList.add("journey-enter-pending");
      journeyObserver.observe(card);
    });

    journeyMotion.addEventListener("change", function (event) {
      if (!event.matches) return;
      journeyObserver.disconnect();
      journeyCards.forEach(function (card) {
        card.classList.add("journey-entered");
      });
    });
  }

  /* Mobile menu: right drawer 80% — page size stays put */
  var menuToggle = document.querySelector(".menu-toggle");
  var siteNav = document.querySelector(".site-nav");
  var navBackdrop = document.querySelector(".nav-backdrop");
  var headerInner = document.querySelector(".site-header__inner");

  function placeNavForViewport() {
    if (!siteNav || !headerInner || !menuToggle) return;
    if (window.innerWidth >= 1024) {
      if (siteNav.parentElement !== headerInner) {
        headerInner.insertBefore(siteNav, menuToggle);
      }
    } else if (navBackdrop && siteNav.previousElementSibling !== navBackdrop) {
      navBackdrop.insertAdjacentElement("afterend", siteNav);
    }
  }

  function closeMobileNav() {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");
    siteNav.classList.remove("is-open");
    if (navBackdrop) {
      navBackdrop.classList.remove("is-open");
      navBackdrop.hidden = true;
    }
  }

  function openMobileNav() {
    if (!menuToggle || !siteNav) return;
    placeNavForViewport();
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "メニューを閉じる");
    if (navBackdrop) {
      navBackdrop.hidden = false;
      navBackdrop.classList.add("is-open");
    }
    siteNav.classList.add("is-open");
  }

  placeNavForViewport();

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", closeMobileNav);
    }

    var navClose = siteNav.querySelector(".nav-close");
    if (navClose) {
      navClose.addEventListener("click", closeMobileNav);
    }

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 1024) {
          closeMobileNav();
        }
      });
    });

    window.addEventListener("resize", function () {
      placeNavForViewport();
      if (window.innerWidth >= 1024) {
        closeMobileNav();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMobileNav();
    });
  }

  /* Active nav on scroll */
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll('.site-nav__link[href^="#"]');

  function updateActiveNav() {
    var scrollY = window.scrollY + 120;
    var current = "";

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollY) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      link.classList.toggle("is-active", href === "#" + current);
    });
  }

  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* Program session ids no longer use sticky sidebar nav */
  var programNavLinks = document.querySelectorAll(".program-nav__link");
  var programSessions = document.querySelectorAll(".program-session[id], .schedule-card[id]");

  function updateProgramNav() {
    if (!programNavLinks.length || !programSessions.length) return;

    var scrollY = window.scrollY + 160;
    var current = programSessions[0].getAttribute("id");

    programSessions.forEach(function (session) {
      if (session.offsetTop <= scrollY) {
        current = session.getAttribute("id");
      }
    });

    programNavLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      link.classList.toggle("is-active", href === "#" + current);
    });
  }

  if (programSessions.length) {
    window.addEventListener("scroll", updateProgramNav, { passive: true });
    updateProgramNav();
  }

  /* Back to top */
  var backToTop = document.querySelector(".back-to-top");

  if (backToTop) {
    window.addEventListener(
      "scroll",
      function () {
        backToTop.classList.toggle("is-visible", window.scrollY > 400);
      },
      { passive: true }
    );

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Mobile sticky CTA */
  var mobileCta = document.querySelector(".mobile-cta");
  var hero = document.querySelector(".hero");

  if (mobileCta && hero) {
    document.body.classList.add("has-mobile-cta");

    window.addEventListener(
      "scroll",
      function () {
        var heroBottom = hero.offsetTop + hero.offsetHeight;
        mobileCta.classList.toggle("is-visible", window.scrollY > heroBottom - 100);
      },
      { passive: true }
    );
  }

  /* Speaker PR: 拡大カード（モーダル） */
  var speakerList = document.querySelector(".speaker-list");

  if (speakerList && typeof HTMLDialogElement === "function") {
    var speakerItems = Array.prototype.slice.call(speakerList.querySelectorAll(".speaker-list__item"));
    var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var modal = document.createElement("dialog");
    var current = 0;
    var closing = false;

    modal.className = "speaker-modal";
    modal.setAttribute("aria-labelledby", "speaker-modal-name");
    modal.innerHTML =
      '<div class="speaker-modal__card">' +
      '<button class="speaker-modal__close" type="button" aria-label="閉じる"></button>' +
      '<div class="speaker-modal__media"><img class="speaker-modal__photo" alt="" width="400" height="400"></div>' +
      '<div class="speaker-modal__body">' +
      '<p class="speaker-modal__count" lang="en"></p>' +
      '<h2 class="speaker-modal__name" id="speaker-modal-name"></h2>' +
      '<p class="speaker-modal__post"></p>' +
      '<blockquote class="speaker-modal__quote"><p class="speaker-modal__text"></p></blockquote>' +
      '<div class="speaker-modal__nav">' +
      '<button class="speaker-modal__step speaker-modal__step--prev" type="button">' +
      '<img class="speaker-modal__step-thumb" alt="" width="80" height="80">' +
      '<span class="speaker-modal__step-label"><span class="speaker-modal__step-dir"></span><span class="speaker-modal__step-name"></span></span>' +
      "</button>" +
      '<button class="speaker-modal__step speaker-modal__step--next" type="button">' +
      '<img class="speaker-modal__step-thumb" alt="" width="80" height="80">' +
      '<span class="speaker-modal__step-label"><span class="speaker-modal__step-dir"></span><span class="speaker-modal__step-name"></span></span>' +
      "</button>" +
      "</div></div></div>";
    document.body.appendChild(modal);

    var card = modal.querySelector(".speaker-modal__card");
    var photo = modal.querySelector(".speaker-modal__photo");
    var countEl = modal.querySelector(".speaker-modal__count");
    var nameEl = modal.querySelector(".speaker-modal__name");
    var postEl = modal.querySelector(".speaker-modal__post");
    var textEl = modal.querySelector(".speaker-modal__text");
    var prevBtn = modal.querySelector(".speaker-modal__step--prev");
    var nextBtn = modal.querySelector(".speaker-modal__step--next");

    var setStep = function (btn, index, label) {
      var wrapped = (index + speakerItems.length) % speakerItems.length;
      var item = speakerItems[wrapped];
      var src = item.querySelector(".speaker-list__photo");
      var thumb = btn.querySelector(".speaker-modal__step-thumb");
      var name = item.querySelector(".speaker-list__name").textContent;
      thumb.src = src.currentSrc || src.src;
      thumb.style.objectPosition = window.getComputedStyle(src).objectPosition;
      btn.querySelector(".speaker-modal__step-dir").textContent = pad(wrapped + 1);
      btn.querySelector(".speaker-modal__step-name").textContent = name;
      btn.setAttribute("aria-label", label + "：" + name);
    };

    var pad = function (n) {
      return n < 10 ? "0" + n : String(n);
    };

    var canAnimate = function () {
      return !motionQuery.matches && typeof photo.animate === "function";
    };

    var flipTransform = function (from, to) {
      return (
        "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) scale(" + from.width / to.width + ")"
      );
    };

    var isInViewport = function (rect) {
      return rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0;
    };

    var render = function (index, dir) {
      current = (index + speakerItems.length) % speakerItems.length;
      var item = speakerItems[current];
      var src = item.querySelector(".speaker-list__photo");
      var text = item.querySelector(".speaker-list__pr-text").textContent.trim();

      photo.src = src.currentSrc || src.src;
      photo.alt = src.alt;
      photo.style.objectPosition = window.getComputedStyle(src).objectPosition;
      countEl.innerHTML = "SPEAKER <strong>" + pad(current + 1) + "</strong> / " + pad(speakerItems.length);
      nameEl.textContent = item.querySelector(".speaker-list__name").textContent;
      postEl.innerHTML = item.querySelector(".speaker-list__post").innerHTML;
      setStep(prevBtn, current - 1, "前のスピーカー");
      setStep(nextBtn, current + 1, "次のスピーカー");

      textEl.textContent = "";
      var sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = text;
      var visual = document.createElement("span");
      visual.setAttribute("aria-hidden", "true");
      var tokens = [];
      Array.from(text).forEach(function (ch) {
        var last = tokens[tokens.length - 1];
        if (last && ("、。，．）」』！？・".indexOf(ch) !== -1 || "（「『".indexOf(last.slice(-1)) !== -1)) {
          tokens[tokens.length - 1] = last + ch;
        } else {
          tokens.push(ch);
        }
      });
      tokens.forEach(function (token, i) {
        var span = document.createElement("span");
        span.className = "speaker-modal__char";
        span.style.setProperty("--i", i);
        span.textContent = token;
        visual.appendChild(span);
      });
      textEl.appendChild(sr);
      textEl.appendChild(visual);

      card.classList.remove("is-animating", "is-sliding");
      card.dataset.dir = dir || "";
      void card.offsetWidth;
      card.classList.add("is-animating");
      if (dir) card.classList.add("is-sliding");
    };

    var openModal = function (index) {
      var scrollbar = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.paddingRight = scrollbar > 0 ? scrollbar + "px" : "";
      document.documentElement.classList.add("is-modal-open");
      render(index);
      modal.showModal();

      if (canAnimate()) {
        var from = speakerItems[current].querySelector(".speaker-list__photo").getBoundingClientRect();
        var to = photo.getBoundingClientRect();
        if (isInViewport(from)) {
          photo.animate([{ transform: flipTransform(from, to) }, { transform: "none" }], {
            duration: 560,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          });
        }
      }
    };

    var finishClose = function () {
      modal.close();
      modal.classList.remove("is-closing");
      document.documentElement.classList.remove("is-modal-open");
      document.documentElement.style.paddingRight = "";
      closing = false;
    };

    var closeModal = function () {
      if (closing || !modal.open) return;
      if (!canAnimate()) {
        finishClose();
        return;
      }
      closing = true;
      modal.classList.add("is-closing");
      var target = speakerItems[current].querySelector(".speaker-list__photo").getBoundingClientRect();
      var from = photo.getBoundingClientRect();
      var frames = isInViewport(target)
        ? [{ transform: "none" }, { transform: flipTransform(target, from) }]
        : [{ opacity: 1 }, { opacity: 0 }];
      var anim = photo.animate(frames, {
        duration: 380,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      });
      anim.onfinish = function () {
        finishClose();
        anim.cancel();
      };
    };

    speakerList.classList.add("is-enhanced");
    speakerItems.forEach(function (item, index) {
      var btn = item.querySelector(".speaker-list__toggle");
      btn.removeAttribute("aria-expanded");
      btn.removeAttribute("aria-controls");
      btn.setAttribute("aria-haspopup", "dialog");
      btn.addEventListener("click", function () {
        openModal(index);
      });
      item.querySelector(".speaker-list__photo").addEventListener("click", function () {
        openModal(index);
      });
    });

    modal.querySelector(".speaker-modal__close").addEventListener("click", closeModal);
    prevBtn.addEventListener("click", function () {
      render(current - 1, "prev");
    });
    nextBtn.addEventListener("click", function () {
      render(current + 1, "next");
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    modal.addEventListener("cancel", function (e) {
      e.preventDefault();
      closeModal();
    });
    modal.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") render(current - 1, "prev");
      if (e.key === "ArrowRight") render(current + 1, "next");
    });

    var touchX = 0;
    var touchY = 0;
    card.addEventListener(
      "touchstart",
      function (e) {
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
      },
      { passive: true }
    );
    card.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - touchX;
      var dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        render(current + (dx < 0 ? 1 : -1), dx < 0 ? "next" : "prev");
      }
    });
  }

  /* News list (data/news.json) */
  var newsList = document.getElementById("news-list");

  if (newsList) {
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    fetch("data/news.json", { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("news fetch failed");
        return res.json();
      })
      .then(function (items) {
        if (!Array.isArray(items) || !items.length) {
          newsList.innerHTML = '<li class="news-item news-item--empty">現在、お知らせはありません。</li>';
          newsList.setAttribute("aria-busy", "false");
          return;
        }

        items.sort(function (a, b) {
          return b.date.localeCompare(a.date);
        });

        newsList.innerHTML = items
          .map(function (item) {
            var dateObj = new Date(item.date + "T00:00:00");
            var dateDisplay =
              item.dateDisplay ||
              dateObj.toLocaleDateString("ja-JP", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });
            var importantBadge = item.important
              ? '<span class="news-item__badge">重要</span>'
              : "";
            var bodyHtml = item.body
              ? '<p class="news-item__text">' + escapeHtml(item.body) + "</p>"
              : "";

            return (
              '<li class="news-item">' +
              '<time class="news-item__date" datetime="' +
              escapeHtml(item.date) +
              '">' +
              escapeHtml(dateDisplay) +
              "</time>" +
              '<div class="news-item__body">' +
              importantBadge +
              '<p class="news-item__title">' +
              escapeHtml(item.title) +
              "</p>" +
              bodyHtml +
              "</div></li>"
            );
          })
          .join("");

        newsList.setAttribute("aria-busy", "false");
      })
      .catch(function () {
        newsList.innerHTML =
          '<li class="news-item news-item--empty">お知らせの読み込みに失敗しました。ページを再読み込みしてください。</li>';
        newsList.setAttribute("aria-busy", "false");
      });
  }

  /* Site search (sitemap page) */
  var searchForm = document.getElementById("site-search-form");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("search-results");
  var sitemapLinks = document.querySelectorAll("[data-searchable]");

  if (searchForm && searchInput && searchResults && sitemapLinks.length) {
    function runSearch(query) {
      var q = query.trim().toLowerCase();
      var matches = [];
      var html = "";

      sitemapLinks.forEach(function (el) {
        var text = el.textContent.toLowerCase();
        var visible = !q || text.indexOf(q) !== -1;
        el.closest("li").hidden = !visible;
        if (visible && q) matches.push(el.textContent.trim());
      });

      if (!q) {
        searchResults.textContent = "";
        return;
      }

      html =
        "検索キーワード：「" +
        query +
        "」　検索結果：" +
        matches.length +
        "件";

      searchResults.textContent = html;
    }

    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      runSearch(searchInput.value);
    });

    searchInput.addEventListener("input", function () {
      runSearch(searchInput.value);
    });

    var params = new URLSearchParams(window.location.search);
    var initialQuery = params.get("q");
    if (initialQuery) {
      searchInput.value = initialQuery;
      runSearch(initialQuery);
    }
  }

  /* Footer curve marquee (reduced-motion: freeze) */
  var curveTextPath = document.querySelector(".site-footer__curve-marquee textPath");
  if (curveTextPath) {
    var curveAnimate = curveTextPath.querySelector("animate");
    var reduceCurve = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceCurve.matches && curveAnimate) {
      curveAnimate.remove();
      curveTextPath.setAttribute("startOffset", "0");
    }
  }
})();
