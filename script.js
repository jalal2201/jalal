const loadingScreen = document.getElementById("loadingScreen");
const siteHeader = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const navPanel = document.getElementById("navPanel");
const backToTop = document.getElementById("backToTop");
const scrollProgress = document.getElementById("scrollProgress");
const particleCanvas = document.getElementById("particleCanvas");
const typedRole = document.getElementById("typingRole");
const toast = document.getElementById("toast");
const projectModal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function updateScrollState() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
  backToTop.classList.toggle("is-visible", scrollTop > 420);
  scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

function updateActiveLink() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...navPanel.querySelectorAll("a")];
  const marker = window.innerHeight * 0.35;
  let activeId = "home";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= marker && rect.bottom >= marker) {
      activeId = section.id;
    }
  });

  links.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${activeId}`,
    );
  });
}

function initParticles() {
  const context = particleCanvas.getContext("2d");
  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    particleCanvas.width = width * window.devicePixelRatio;
    particleCanvas.height = height * window.devicePixelRatio;
    particleCanvas.style.width = `${width}px`;
    particleCanvas.style.height = `${height}px`;
    context.setTransform(
      window.devicePixelRatio,
      0,
      0,
      window.devicePixelRatio,
      0,
      0,
    );

    const count = Math.min(
      100,
      Math.max(48, Math.floor((width * height) / 19000)),
    );
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: 0.9 + Math.random() * 1.8,
      alpha: 0.15 + Math.random() * 0.4,
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -20) particle.x = width + 20;
      if (particle.x > width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = height + 20;
      if (particle.y > height + 20) particle.y = -20;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(0, 229, 255, ${particle.alpha})`;
      context.fill();

      for (
        let otherIndex = index + 1;
        otherIndex < particles.length;
        otherIndex += 1
      ) {
        const other = particles[otherIndex];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance < 140) {
          context.beginPath();
          context.strokeStyle = `rgba(59, 130, 246, ${0.12 * (1 - distance / 140)})`;
          context.lineWidth = 1;
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function initTyped() {
  if (!typedRole) return;

  if (reduceMotion || typeof Typed === "undefined") {
    typedRole.textContent =
      "Aspiring Embedded Systems & Semiconductor Engineer";
    return;
  }

  new Typed("#typingRole", {
    strings: [
      "Electronics and Communication Engineering Student",
      "Aspiring Embedded Systems and Semiconductor Engineer",
      "Building for the next generation of hardware",
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 3000,
    loop: true,
  });
}

function initTilt() {
  if (reduceMotion || typeof VanillaTilt === "undefined") return;

  VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 10,
    speed: 500,
    glare: true,
    "max-glare": 0.15,
    scale: 1.01,
  });
}

function initAos() {
  if (typeof AOS === "undefined") return;
  AOS.init({ duration: 700, easing: "ease-out-cubic", once: true, offset: 90 });
}

function initGsap() {
  if (reduceMotion || typeof gsap === "undefined") return;

  gsap.from(".brand, .nav__panel a", {
    opacity: 0,
    y: -12,
    stagger: 0.06,
    duration: 0.8,
    ease: "power2.out",
  });

  gsap.from(".hero__copy > *", {
    opacity: 0,
    y: 26,
    stagger: 0.08,
    duration: 0.9,
    ease: "power3.out",
    delay: 0.15,
  });

  gsap.from(".hero__visual", {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: "power3.out",
    delay: 0.25,
  });
}

function attachRipples() {
  document.addEventListener("click", (event) => {
    const target = event.target.closest(".btn, .nav__toggle, .back-to-top");
    if (!target) return;

    const ripple = document.createElement("span");
    const size = Math.max(target.clientWidth, target.clientHeight);
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.className = "ripple-wave";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    target.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 700);
  });
}

function initNavbar() {
  navToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navPanel.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navPanel.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function initMouseSpotlight() {
  window.addEventListener("mousemove", (event) => {
    document.documentElement.style.setProperty(
      "--mouse-x",
      `${event.clientX}px`,
    );
    document.documentElement.style.setProperty(
      "--mouse-y",
      `${event.clientY}px`,
    );
  });
}

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(
    () => toast.classList.remove("is-visible"),
    2600,
  );
}

function openProjectModal({ title, description, image }) {
  modalTitle.textContent = title;
  modalDescription.textContent = description;
  modalImage.src = image;
  modalImage.alt = `${title} preview`;
  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initProjectModal() {
  document.querySelectorAll(".js-demo").forEach((button) => {
    button.addEventListener("click", () => {
      openProjectModal({
        title: button.dataset.title || "Project Demo",
        description: button.dataset.description || "Project demo preview.",
        image: button.dataset.image || "assets/images/profile.jpeg",
      });
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  projectModal.addEventListener("click", (event) => {
    if (
      event.target === projectModal ||
      event.target.matches("[data-close-modal]")
    ) {
      closeProjectModal();
    }
  });
}

function initProjectExpand() {
  document.querySelectorAll(".project-card").forEach((card) => {
    const toggle = card.querySelector(".js-toggle-details");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const isOpen = card.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "View Less" : "View Details";
    });
  });
}

function initForm() {
  const form = document.getElementById("contactForm");

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(form.action, {
        method: form.method || "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success === false) {
        throw new Error(result?.message || "Failed to send message.");
      }

      form.reset();
      showToast("✅ Thank you! Your message has been sent successfully.");
    } catch (error) {
      showToast("❌ Failed to send message. Please try again.");
    }
  });
}

function initSkillBars() {
  document.querySelectorAll(".skill-bar span[data-level]").forEach((bar) => {
    bar.style.width = `${bar.dataset.level}%`;
  });
}

function initScrollToTop() {
  backToTop.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}

window.addEventListener(
  "scroll",
  () => {
    updateScrollState();
    updateActiveLink();
  },
  { passive: true },
);

window.addEventListener("load", () => {
  initParticles();
  initTyped();
  initTilt();
  initAos();
  initGsap();
  attachRipples();
  initNavbar();
  initMouseSpotlight();
  initProjectModal();
  initProjectExpand();
  initForm();
  initSkillBars();
  initScrollToTop();
  updateScrollState();
  updateActiveLink();

  if (typeof gsap !== "undefined" && !reduceMotion) {
    gsap.to(loadingScreen, {
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      delay: 0.2,
      onComplete: () => {
        loadingScreen.style.display = "none";
      },
    });
  } else {
    loadingScreen.style.display = "none";
  }
});
