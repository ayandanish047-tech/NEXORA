document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("siteSearch");
  const searchButton = document.getElementById("searchButton");
  const searchMessage = document.getElementById("searchMessage");
  const noResults = document.getElementById("noResults");
  const searchableCards = Array.from(document.querySelectorAll(".searchable"));

  function performSearch() {
    if (!searchInput) return;
    const query = searchInput.value.trim().toLowerCase();
    let count = 0;

    searchableCards.forEach((card) => {
      const content = ((card.dataset.keywords || "") + " " + (card.textContent || "")).toLowerCase();
      const matches = !query || content.includes(query);
      card.hidden = !matches;
      if (matches) count++;
    });

    if (searchMessage) {
      searchMessage.textContent = query ? `${count} matching resource${count === 1 ? "" : "s"} found.` : "";
    }
    if (noResults) noResults.hidden = !query || count > 0;

    if (query && count > 0) {
      const firstVisible = searchableCards.find((card) => !card.hidden);
      if (firstVisible && searchButton && document.activeElement === searchButton) {
        firstVisible.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", performSearch);
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") performSearch();
      if (event.key === "Escape") {
        searchInput.value = "";
        performSearch();
        searchInput.blur();
      }
    });
  }
  if (searchButton) searchButton.addEventListener("click", performSearch);

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
    document.addEventListener("click", (event) => {
      if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        mainNav.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  console.log("NEXORA is ready.");
});
