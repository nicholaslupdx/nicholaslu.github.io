(() => {
  const content = window.siteContent ?? {};

  document.querySelectorAll("[data-social]").forEach((link) => {
    const url = content.social?.[link.dataset.social];
    if (url) {
      link.href = url;
    } else {
      link.setAttribute("role", "link");
      link.setAttribute("aria-disabled", "true");
    }
  });

  const portrait = document.querySelector("[data-portrait]");
  if (portrait && content.portrait?.src) {
    portrait.src = content.portrait.src;
    portrait.alt = content.portrait.alt ?? "";
    portrait.style.objectPosition = content.portrait.position ?? "center";
  }

  const cv = document.querySelector("[data-cv]");
  if (cv && content.cv) {
    cv.href = content.cv;
    cv.download = "";
    cv.removeAttribute("aria-disabled");
  } else if (cv) {
    cv.setAttribute("role", "link");
    cv.title = "CV download pending";
  }

  const heading = document.querySelector("[data-typewriter]");
  if (!heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const phrase = heading.textContent.trim();
  const source = document.createElement("span");
  source.className = "typewriter-source";
  source.textContent = phrase;
  const typed = document.createElement("span");
  typed.className = "typed-heading";
  typed.setAttribute("aria-hidden", "true");
  heading.replaceChildren(source, typed);

  let count = 0;
  function typeNextCharacter() {
    count += 1;
    typed.textContent = phrase.slice(0, count);
    if (count < phrase.length) {
      window.setTimeout(typeNextCharacter, 66);
    } else {
      typed.classList.add("is-finished");
    }
  }

  window.setTimeout(typeNextCharacter, 175);
})();
