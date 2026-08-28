export function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  const isDark = document.documentElement.classList.contains("dark");
  themeToggle.setAttribute("aria-checked", String(isDark));

  themeToggle.addEventListener("click", () => {
    const willBeDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", willBeDark);
    localStorage.setItem("theme", willBeDark ? "dark" : "light");
    themeToggle.setAttribute("aria-checked", String(willBeDark));
  });
}
