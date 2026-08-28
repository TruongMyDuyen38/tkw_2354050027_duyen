export function initPricing() {
  const toggle = document.getElementById("pricing-toggle");
  if (!toggle) return;

  const prices = document.querySelectorAll("[data-price]");
  const periods = document.querySelectorAll("[data-period]");
  const formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  });

  function updatePrices(isYearly) {
    toggle.setAttribute("aria-checked", String(isYearly));
    prices.forEach((el) => {
      const val = isYearly ? el.dataset.yearly : el.dataset.monthly;
      if (val) el.textContent = formatter.format(Number(val));
    });
    periods.forEach((el) => {
      el.textContent = isYearly ? "/năm" : "/tháng";
    });
  }

  toggle.addEventListener("click", () => {
    const isYearly = toggle.getAttribute("aria-checked") !== "true";
    updatePrices(isYearly);
  });
}
