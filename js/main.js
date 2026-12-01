document.addEventListener("DOMContentLoaded", () => {
  // Cache the page elements used by the controls below.
  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailText = document.getElementById("copyEmailText");
  const currentYear = document.getElementById("currentYear");

  const projectModal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalVisual = document.getElementById("modalVisual");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalTags = document.getElementById("modalTags");
  const modalLink = document.getElementById("modalProjectLink");

  // Set the footer year and restore the saved color theme.
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("mtk-blueprint-theme") || "dark";
  } catch {
    savedTheme = "dark";
  }

  function applyTheme(theme) {
    const selectedTheme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = selectedTheme;
    try {
      localStorage.setItem("mtk-blueprint-theme", selectedTheme);
    } catch {}

    if (themeLabel) {
      themeLabel.textContent = selectedTheme === "dark" ? "DARK BLUEPRINT" : "LIGHT BLUEPRINT";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", `Switch to ${selectedTheme === "dark" ? "light" : "dark"} theme`);
    }
  }

  applyTheme(savedTheme || document.documentElement.dataset.theme);

  themeToggle?.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });

  // Build project cards from the records in projects-data.js.
  function renderProjects(category = "all") {
    if (!projectsGrid || typeof PROJECTS_DATA === "undefined") return;

    const projects = category === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === category);

    projectsGrid.innerHTML = projects.map((project) => `
      <article class="project-card" data-project-id="${project.id}" tabindex="0" role="button" aria-label="View ${project.title} details">
        <div class="project-thumb">
          <span class="project-badge">${project.badge}</span>
          <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" decoding="async" />
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.shortDesc}</p>
          <div class="project-tags">${project.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("")}</div>
        </div>
      </article>
    `).join("");
  }

  renderProjects();

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      renderProjects(button.dataset.filter);
    });
  });

  // Open project details and return keyboard focus to the selected card.
  let modalOpener = null;
  let previousBodyOverflow = "";

  function openProjectModal(projectId, opener) {
    const project = PROJECTS_DATA.find((item) => item.id === projectId);
    if (!project || !projectModal) return;

    modalOpener = opener;
    previousBodyOverflow = document.body.style.overflow;
    modalCategory.textContent = project.badge;
    modalVisual.innerHTML = `<img src="${project.image}" alt="${project.imageAlt}" />`;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.fullDesc;
    modalDeliverables.innerHTML = project.deliverables.map((item) => `<li>${item}</li>`).join("");
    modalTags.innerHTML = project.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("");
    modalLink.hidden = !project.link;

    if (project.link) {
      modalLink.href = project.link;
      modalLink.textContent = project.linkLabel;
      if (project.downloadName) {
        modalLink.setAttribute("download", project.downloadName);
      } else {
        modalLink.removeAttribute("download");
      }
    }

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousBodyOverflow;
    modalOpener?.focus();
  }

  projectsGrid?.addEventListener("click", (event) => {
    const card = event.target.closest(".project-card");
    if (card) openProjectModal(card.dataset.projectId, card);
  });

  projectsGrid?.addEventListener("keydown", (event) => {
    const card = event.target.closest(".project-card");
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openProjectModal(card.dataset.projectId, card);
    }
  });

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  // Keep the mobile menu button and navigation state in sync.
  function setMobileMenu(open) {
    navLinks?.classList.toggle("open", open);
    mobileMenuBtn?.setAttribute("aria-expanded", String(open));
    mobileMenuBtn?.setAttribute("aria-label", `${open ? "Close" : "Open"} navigation menu`);
  }

  // Support Escape to close overlays and keep Tab inside the open dialog.
  document.addEventListener("keydown", (event) => {
    if (projectModal?.classList.contains("open")) {
      if (event.key === "Escape") {
        closeProjectModal();
      } else if (event.key === "Tab") {
        const focusable = [...projectModal.querySelectorAll('a[href]:not([hidden]), button:not([hidden])')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    } else if (event.key === "Escape" && navLinks?.classList.contains("open")) {
      setMobileMenu(false);
      mobileMenuBtn?.focus();
    }
  });

  if (mobileMenuBtn && navLinks) mobileMenuBtn.addEventListener("click", () => {
    setMobileMenu(!navLinks.classList.contains("open"));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  // Highlight the navigation link for the section currently in view.
  function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 140;
    document.querySelectorAll("section[id], footer[id]").forEach((section) => {
      const isActive = scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight;
      if (isActive) {
        navItems.forEach((item) => {
          const active = item.getAttribute("href") === `#${section.id}`;
          item.classList.toggle("active", active);
          if (active) {
            item.setAttribute("aria-current", "location");
          } else {
            item.removeAttribute("aria-current");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavigation, { passive: true });
  updateActiveNavigation();

  // Copy the contact email when clipboard access is available.
  copyEmailBtn?.addEventListener("click", async () => {
    const email = "mxtalhak@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailText.textContent = "Copied";
    } catch {
      copyEmailText.textContent = email;
    }
    window.setTimeout(() => {
      copyEmailText.textContent = "Copy Email";
    }, 2200);
  });
});
