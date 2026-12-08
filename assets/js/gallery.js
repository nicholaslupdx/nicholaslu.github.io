(() => {
  const gallery = document.querySelector("[data-gallery]");
  if (!gallery) return;

  const galleryPhotos = window.siteContent?.gallery;
  const photos = Array.isArray(galleryPhotos) ? galleryPhotos.filter((photo) => photo?.src) : [];
  if (photos.length === 0) {
    gallery.hidden = true;
    return;
  }

  function createElement(tag, className) {
    const element = document.createElement(tag);
    element.className = className;
    return element;
  }

  const frame = createElement("div", "photo-gallery__frame");
  const track = createElement("div", "photo-gallery__track");
  const caption = createElement("div", "photo-gallery__caption");
  const description = createElement("p", "photo-gallery__description");
  const location = createElement("p", "photo-gallery__location");
  caption.append(description, location);
  frame.append(track);
  gallery.append(frame, caption);

  const slides = photos.map((photo, index) => {
    const slide = createElement("div", "photo-gallery__slide");
    const image = createElement("img", "photo-gallery__image");
    image.src = photo.src;
    image.alt = photo.alt ?? "";
    image.loading = index === 0 ? "eager" : "lazy";
    image.decoding = "async";
    if (photo.position) image.style.objectPosition = photo.position;

    slide.append(image);
    track.append(slide);
    return slide;
  });

  function setCaption(index) {
    const photo = photos[index];
    description.textContent = photo.alt ?? "";
    location.textContent = photo.location ?? "";
    description.hidden = !description.textContent.trim();
    location.hidden = !location.textContent.trim();
    caption.hidden = description.hidden && location.hidden;
  }

  setCaption(0);
  if (photos.length === 1) return;

  gallery.setAttribute("aria-roledescription", "carousel");
  track.setAttribute("role", "group");
  track.setAttribute("aria-label", "Photos");
  track.tabIndex = 0;
  caption.setAttribute("aria-live", "polite");
  caption.setAttribute("aria-atomic", "true");

  let currentIndex = 0;
  let scrollTimeout;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateCurrent(index) {
    currentIndex = index;
    setCaption(index);
    slides.forEach((slide, slideIndex) => {
      slide.setAttribute("aria-hidden", String(slideIndex !== index));
      dots[slideIndex].setAttribute("aria-current", String(slideIndex === index));
    });
  }

  function goTo(index) {
    const nextIndex = (index + photos.length) % photos.length;
    if (nextIndex === currentIndex) return;

    clearTimeout(scrollTimeout);
    const animate = !reducedMotion.matches && Math.abs(nextIndex - currentIndex) === 1;
    updateCurrent(nextIndex);
    track.scrollTo({ left: slides[nextIndex].offsetLeft, behavior: animate ? "smooth" : "auto" });
  }

  const arrows = [
    { direction: "previous", label: "Previous photo", step: -1 },
    { direction: "next", label: "Next photo", step: 1 },
  ];

  for (const { direction, label, step } of arrows) {
    const button = createElement("button", `photo-gallery__arrow photo-gallery__arrow--${direction}`);
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.addEventListener("click", () => goTo(currentIndex + step));
    frame.append(button);
  }

  const pagination = createElement("div", "photo-gallery__pagination");
  pagination.setAttribute("role", "group");
  pagination.setAttribute("aria-label", "Choose a photo");
  caption.before(pagination);

  const dots = slides.map((slide, index) => {
    const label = `${index + 1} of ${photos.length}`;
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", label);

    const button = createElement("button", "photo-gallery__dot");
    button.type = "button";
    button.setAttribute("aria-label", `Show photo ${label}`);
    button.addEventListener("click", () => goTo(index));
    pagination.append(button);
    return button;
  });

  updateCurrent(0);

  gallery.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(currentIndex + (event.key === "ArrowRight" ? 1 : -1));
  });

  // Sync the caption and dots after a swipe or trackpad scroll settles.
  track.addEventListener("scroll", () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      if (!track.clientWidth) return;
      const index = Math.round(track.scrollLeft / track.clientWidth);
      if (index >= 0 && index < photos.length && index !== currentIndex) updateCurrent(index);
    }, 100);
  }, { passive: true });
})();
