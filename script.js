const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme === "dark" ? "light" : "dark"} theme`);
  themeToggle.title = `Switch to ${nextTheme === "dark" ? "light" : "dark"} theme`;
  themeColor.content = nextTheme === "dark" ? "#0d1117" : "#f6f8fa";
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector(".filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const technologies = card.dataset.technologies.split(" ");
      const isVisible = filter === "all" || technologies.includes(filter);
      card.hidden = !isVisible;
      visibleCount += Number(isVisible);
    });

    filterStatus.textContent = filter === "all" ? "" : `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} shown`;
  });
});

const copyButton = document.querySelector(".copy-button");
const copyStatus = document.querySelector(".copy-status");
const emailAddress = "andreumollserra@gmail.com";

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailAddress);
    copyStatus.textContent = "Copied!";
    copyButton.setAttribute("aria-label", "Email address copied");
  } catch {
    copyStatus.textContent = "Copy unavailable";
    copyButton.setAttribute("aria-label", "Could not copy email address");
  }

  window.setTimeout(() => {
    copyStatus.textContent = "";
    copyButton.setAttribute("aria-label", "Copy email address");
  }, 2200);
});
