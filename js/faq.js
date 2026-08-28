export function initFaq() {
  const root = document.getElementById("faq");
  if (!root) return;

  const triggers = root.querySelectorAll("[data-faq-trigger]");

  function setOpen(trigger, open) {
    const content = trigger.parentElement.querySelector("[data-faq-content]");
    const icon = trigger.querySelector("[data-faq-icon]");
    trigger.setAttribute("aria-expanded", String(open));
    if (content) content.classList.toggle("hidden", !open);
    if (icon) icon.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
  }

  root.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger) return;

    const willOpen = trigger.getAttribute("aria-expanded") !== "true";
    triggers.forEach((t) => setOpen(t, false)); // Đóng toàn bộ
    if (willOpen) setOpen(trigger, true); // Mở mục được click
  });
}
