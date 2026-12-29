
document.addEventListener("DOMContentLoaded", function () {

  // Search functionality
  const searchInput = document.getElementById("siteSearch");
  const searchButton = document.getElementById("searchButton");
  const searchMessage = document.getElementById("searchMessage");
  const noResults = document.getElementById("noResults");

  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const cards = document.querySelectorAll(".searchable");
    let count = 0;

    cards.forEach(function (card) {
      const text = (
        (card.dataset.keywords || "") + " " +
        (card.textContent || "")
      ).toLowerCase();

      const match = query === "" || text.includes(query);

      card.hidden = !match;

      if (match) count++;
    });

    if (searchMessage) {
      searchMessage.textContent = query === ""
        ? ""
        : count + " result(s) found.";
    }

    if (noResults) {
      noResults.hidden = query === "" || count > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", performSearch);

    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") performSearch();

      if (event.key === "Escape") {
        searchInput.value = "";
        performSearch();
      }
    });
  }

  if (searchButton) {
    searchButton.addEventListener("click", performSearch);
  }

  // Mobile menu
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("show");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("show");
      });
    });
  }

  console.log("NEXORA website is ready!");
});
