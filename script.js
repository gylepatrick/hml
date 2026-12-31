document.addEventListener("DOMContentLoaded", () => {
  // Reveal animations
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${(index % 4) * 90}ms`;
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Photo lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeButton = document.querySelector(".lightbox-close");

  let previousFocus = null;

  function openLightbox(card) {
    const image = card.querySelector("img");

    if (!image || !image.src) return;

    previousFocus = document.activeElement;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt || "Memory photograph";
    lightboxCaption.textContent = card.dataset.caption || "";

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");

    closeButton.focus();
  }

  function closeLightbox() {
    if (!lightbox.classList.contains("open")) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");

    lightboxImage.removeAttribute("src");

    if (previousFocus) previousFocus.focus();
  }

  document.querySelectorAll(".photo-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  // Floating hearts
  const heartLayer = document.querySelector(".floating-hearts");

  function floatHearts(amount = 18) {
    const symbols = ["♡", "♥", "✧", "ღ"];

    for (let i = 0; i < amount; i++) {
      const heart = document.createElement("span");

      heart.className = "float-heart";
      heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${12 + Math.random() * 22}px`;
      heart.style.setProperty("--duration", `${4 + Math.random() * 4}s`);
      heart.style.animationDelay = `${Math.random() * 0.8}s`;

      heartLayer.appendChild(heart);

      heart.addEventListener("animationend", () => heart.remove());
    }
  }

  // Surprise letter
  const surpriseButton = document.getElementById("surpriseButton");
  const surpriseMessage = document.getElementById("surpriseMessage");

  surpriseButton.addEventListener("click", () => {
    const opened = surpriseMessage.classList.toggle("show");

    surpriseMessage.setAttribute("aria-hidden", String(!opened));
    surpriseButton.setAttribute("aria-expanded", String(opened));

    surpriseButton.innerHTML = opened
      ? "you are so loved <span>♡</span>"
      : "open your surprise <span>♡</span>";

    if (opened) {
      surpriseMessage.querySelectorAll(".reveal").forEach((item) => {
        item.classList.add("visible");
      });

      floatHearts(28);
    }
  });

  // Gentle floating hearts
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      if (document.hidden || heartLayer.children.length > 35) return;
      floatHearts(1);
    }, 1900);
  }
});
