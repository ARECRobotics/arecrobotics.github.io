(() => {
  const STORAGE_KEY = "arec-cookie-choice";

  function readChoice() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function saveChoice(value) {
    try {
      if (value) {
        window.localStorage.setItem(STORAGE_KEY, value);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (error) {
      // If storage is blocked, the notice will show again on the next page.
    }
  }

  function loadClarity() {
    if (window.__arecClarityLoaded) return;
    window.__arecClarityLoaded = true;

    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zrailhvehg");
  }

  function loadAdFrame(frame) {
    const src = frame.getAttribute("data-cookie-src");
    if (!src) return;
    frame.src = src;
    frame.removeAttribute("data-cookie-src");
  }

  function loadAds() {
    if (window.__arecAdsLoaded) return;
    window.__arecAdsLoaded = true;

    const boxes = [...document.querySelectorAll(".ad")].filter((box) =>
      box.querySelector("iframe[data-cookie-src]")
    );

    if (!boxes.length) return;

    if (!("IntersectionObserver" in window)) {
      boxes.forEach((box) => {
        box.querySelectorAll("iframe[data-cookie-src]").forEach(loadAdFrame);
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll("iframe[data-cookie-src]").forEach(loadAdFrame);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "200px" }
    );

    boxes.forEach((box) => observer.observe(box));
  }

  function loadTracking() {
    loadClarity();
    loadAds();
  }

  let notice = null;

  function buildNotice() {
    const aside = document.createElement("aside");
    aside.className = "arec-cookie-note";
    aside.id = "arec-cookie-note";
    aside.hidden = true;
    aside.setAttribute("role", "region");
    aside.setAttribute("aria-labelledby", "arec-cookie-note-title");
    aside.innerHTML = [
      '<p class="arec-cookie-note__title" id="arec-cookie-note-title">Cookies and tracking</p>',
      '<p>Analytics and ads on this site may set cookies. Microsoft Clarity helps us understand how the site is used, and some pages include ads. They load only if you accept. <a href="/privacy.html#cookies">Privacy and cookies</a>.</p>',
      '<div class="arec-cookie-note__actions">',
      '<button type="button" data-cookie-choice="accepted">Accept</button>',
      '<button type="button" data-cookie-choice="declined">Decline</button>',
      "</div>",
    ].join("");

    aside.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest("button[data-cookie-choice]");
      if (!button) return;

      const choice = button.getAttribute("data-cookie-choice");
      if (choice !== "accepted" && choice !== "declined") return;

      saveChoice(choice);
      aside.hidden = true;

      if (choice === "accepted") {
        loadTracking();
      } else if (window.__arecClarityLoaded || window.__arecAdsLoaded) {
        // Reload so any tracking already loaded on this page stops.
        window.location.reload();
      }
    });

    document.body.appendChild(aside);
    return aside;
  }

  function showNotice(focus) {
    if (!document.body) return;
    if (!notice) notice = buildNotice();
    notice.hidden = false;

    if (focus) {
      const firstButton = notice.querySelector("button");
      if (firstButton) firstButton.focus();
    }
  }

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest("[data-cookie-settings]");
    if (!trigger) return;

    event.preventDefault();
    showNotice(true);
  });

  function init() {
    const choice = readChoice();
    if (choice === "accepted") {
      loadTracking();
    } else if (choice !== "declined") {
      showNotice(false);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.arecCookieNotice = { show: showNotice };
})();
