export function initRecords() {
  const root = document.getElementById("records-app");
  if (!root) return;

  const state = {
    records: [],
    query: "",
    category: "all",
    status: "all",
    sort: "date-desc",
    loading: true,
    error: null,
  };

  const elLoading = document.getElementById("state-loading");
  const elError = document.getElementById("state-error");
  const elEmpty = document.getElementById("state-empty");
  const elData = document.getElementById("state-data");
  const tbody = document.getElementById("records-tbody");
  const template = document.getElementById("row-template");

  const sorters = {
    "date-desc": (a, b) => b.date.localeCompare(a.date),
    "date-asc": (a, b) => a.date.localeCompare(b.date),
    "amount-desc": (a, b) => b.amount - a.amount,
    "amount-asc": (a, b) => a.amount - b.amount,
  };

  const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  });

  function visibleRecords() {
    const q = state.query.trim().toLowerCase();
    return state.records
      .filter((r) => state.category === "all" || r.category === state.category)
      .filter((r) => state.status === "all" || r.status === state.status)
      .filter(
        (r) =>
          !q ||
          r.trader.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q),
      )
      .sort(sorters[state.sort]);
  }

  function render() {
    // 1. Render Loading
    elLoading.classList.toggle("hidden", !state.loading);

    // 2. Render Error
    if (state.error) {
      elError.textContent = state.error;
      elError.classList.remove("hidden");
      elEmpty.classList.add("hidden");
      elData.classList.add("hidden");
      return;
    }
    elError.classList.add("hidden");

    if (state.loading) return;

    const list = visibleRecords();

    // 3. Render Empty
    if (list.length === 0) {
      elEmpty.classList.remove("hidden");
      elData.classList.add("hidden");
      return;
    }

    // 4. Render Data (An toàn với textContent)
    elEmpty.classList.add("hidden");
    elData.classList.remove("hidden");

    const rows = list.map((record) => {
      const row = template.content.firstElementChild.cloneNode(true);
      row.querySelector("[data-cell='id']").textContent = record.id;
      row.querySelector("[data-cell='trader']").textContent = record.trader;
      row.querySelector("[data-cell='category']").textContent = record.category;

      const statusBadge = row.querySelector("[data-cell='status']");
      statusBadge.textContent =
        record.status === "da-chot"
          ? "Đã chốt"
          : record.status === "cho-xu-ly"
            ? "Chờ xử lý"
            : "Đã hủy";

      row.querySelector("[data-cell='amount']").textContent =
        currencyFormatter.format(record.amount);
      row.querySelector("[data-cell='date']").textContent = record.date;

      const deleteBtn = row.querySelector("[data-delete-btn]");
      deleteBtn.addEventListener("click", () => {
        state.records = state.records.filter((r) => r.id !== record.id);
        saveStorage();
        render();
      });

      return row;
    });

    tbody.replaceChildren(...rows);
  }

  function saveStorage() {
    localStorage.setItem("resistay_records", JSON.stringify(state.records));
  }

  function debounce(fn, delay = 300) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn(...args), delay);
    };
  }

  async function loadData() {
    state.loading = true;
    render();
    try {
      const local = localStorage.getItem("resistay_records");
      if (local) {
        state.records = JSON.parse(local);
      } else {
        const res = await fetch("./data/records.json");
        if (!res.ok) throw new Error(`Lỗi nạp dữ liệu: ${res.status}`);
        state.records = await res.json();
        saveStorage();
      }
    } catch (err) {
      state.error = `Không thể tải dữ liệu: ${err.message}`;
    } finally {
      state.loading = false;
      render();
    }
  }

  // Gắn sự kiện Filters & Search
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener(
    "input",
    debounce((e) => {
      state.query = e.target.value;
      render();
    }, 300),
  );

  document.getElementById("category-filter").addEventListener("change", (e) => {
    state.category = e.target.value;
    render();
  });

  document.getElementById("status-filter").addEventListener("change", (e) => {
    state.status = e.target.value;
    render();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  // Thêm bản ghi mới
  const addForm = document.getElementById("add-record-form");
  addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const trader = document.getElementById("new-trader").value.trim();
    const category = document.getElementById("new-category").value;
    const amount = Number(document.getElementById("new-amount").value);
    const date = document.getElementById("new-date").value;

    if (!trader || !amount || !date) return;

    const newRec = {
      id: `RS-${Date.now().toString().slice(-4)}`,
      trader,
      category,
      status: "da-chot",
      weight: 1,
      amount,
      date,
    };

    state.records.unshift(newRec);
    saveStorage();
    addForm.reset();
    render();
  });

  // Nút khôi phục dữ liệu gốc
  document
    .getElementById("reset-data-btn")
    .addEventListener("click", async () => {
      localStorage.removeItem("resistay_records");
      await loadData();
    });

  loadData();
}
