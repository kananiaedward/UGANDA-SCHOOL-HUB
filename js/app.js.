
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector("#menu-button");
  const navigation = document.querySelector("#main-navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      navigation.classList.toggle("active");
    });
  }

  const year = document.querySelector("#current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const searchForm = document.querySelector("#school-search");

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const searchInput = document.querySelector("#search-input");
      const query = searchInput.value.trim();

      if (query) {
        window.location.href =
          "schools.html?search=" + encodeURIComponent(query);
      }
    });
  }
});
